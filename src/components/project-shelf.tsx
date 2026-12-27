"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { projectKinds, projects, type Project } from "@/data/projects";
import { DetailLink } from "./detail-link";
import { PixelIcon } from "./pixel-icons";
import { Tape } from "./tape";

const filters = ["All", ...projectKinds] as const;
type Filter = (typeof filters)[number];

const filtered = (filter: Filter) =>
  filter === "All" ? projects : projects.filter((project) => project.kind === filter);

/** Milliseconds the mouse rests on a tape before it opens, so crossing the shelf stays calm. */
const hoverDelay = 60;

export function ProjectShelf({ heading }: { heading: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>("All");

  return (
    <>
      <div className="relative z-10 flex flex-col gap-7 px-5 md:flex-row md:flex-wrap md:items-center md:justify-between md:px-15">
        {heading}
        <div
          role="group"
          aria-label="Filter projects"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:gap-2.5 md:px-0"
        >
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className="border-2 border-dusk px-5 py-3 text-label font-semibold whitespace-nowrap transition-colors duration-150 hover:border-bone aria-pressed:border-bone aria-pressed:bg-bone aria-pressed:text-night"
            >
              {name} {filtered(name).length}
            </button>
          ))}
        </div>
      </div>
      <Rack key={filter} list={filtered(filter)} />
    </>
  );
}

/** Where the row starts on the long, mostly empty track, and the running number of its first slot. */
type Row = { start: number; head: number };

const modulo = (value: number, by: number) => ((value % by) + by) % by;

/** Slot widths in pixels, as they are once every animation has ended. */
function slotWidths(rack: HTMLElement) {
  const style = getComputedStyle(rack);
  const pixels = (name: string) => parseFloat(style.getPropertyValue(name));
  return { pitch: pixels("--pitch"), open: pixels("--open") };
}

/** The scroll position that has an open slot in the middle. */
function middleOf(rack: HTMLElement, row: Row, index: number) {
  const { pitch, open } = slotWidths(rack);
  const before = modulo(index - row.head, rack.children.length);
  return row.start + before * pitch + open / 2 - rack.clientWidth / 2;
}

/** Lays the row out around one slot, halfway along the track. */
function layOut(rack: HTMLElement, row: Row, index: number) {
  const slots = rack.children as HTMLCollectionOf<HTMLElement>;
  row.head = index - Math.floor(slots.length / 2);
  row.start = rack.scrollWidth / 2;
  for (let number = row.head; number < row.head + slots.length; number++) {
    slots[modulo(number, slots.length)].style.order = String(number);
  }
  rack.style.setProperty("--start", `${row.start}px`);
  rack.scrollLeft = middleOf(rack, row, index);
}

/**
 * Keeps the row centred on what is in view by moving slots from one end to the other, out of sight.
 * The scroll position itself is never touched, so a swipe keeps its momentum.
 */
function keepAround(rack: HTMLElement, row: Row) {
  const slots = rack.children as HTMLCollectionOf<HTMLElement>;
  const { pitch, open } = slotWidths(rack);
  const spare = (slots.length - 1) * pitch + open - rack.clientWidth;
  const slot = (number: number) => slots[modulo(number, slots.length)];
  const width = (number: number) => slot(number).getBoundingClientRect().width;

  for (;;) {
    const lean = 2 * (rack.scrollLeft - row.start) - spare;
    const first = width(row.head);
    const last = width(row.head - 1);
    if (lean > 2 * first) {
      slot(row.head).style.order = String(row.head + slots.length);
      row.start += first;
      row.head += 1;
    } else if (-lean > 2 * last) {
      row.head -= 1;
      slot(row.head).style.order = String(row.head);
      row.start -= last;
    } else break;
  }
  rack.style.setProperty("--start", `${row.start}px`);
}

/**
 * A row of tapes that scrolls sideways without an end, or stands still when it fits the screen.
 * One tape is always open: the last one hovered, tapped or focused.
 */
function Rack({ list }: { list: Project[] }) {
  const still = useReducedMotion();
  const rack = useRef<HTMLUListElement>(null);
  const hover = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touched = useRef(false);
  const row = useRef<Row>({ start: 0, head: 0 });
  // The endless row repeats the list until it reaches well past both sides of the screen.
  const [fit, setFit] = useState({ copies: 1 });
  const [opened, setOpen] = useState(0);
  const { copies } = fit;
  const loops = copies > 1;
  const slots = Array.from({ length: copies }, () => list).flat();
  const open = opened % slots.length;
  const project = slots[open];

  useEffect(() => () => clearTimeout(hover.current), []);

  useEffect(() => {
    const element = rack.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      const { pitch, open } = slotWidths(element);
      // Standing still takes a slot of air on both sides.
      const fits = (list.length + 1) * pitch + open <= element.clientWidth;
      const needed = Math.ceil((element.clientWidth + 3 * open) / (list.length * pitch));
      setFit({ copies: fits || list.length === 1 ? 1 : Math.max(2, needed) });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [list]);

  // Every resize changes the slot widths, so the row is laid out again around the open tape.
  useLayoutEffect(() => {
    const element = rack.current;
    if (!element || !loops) return;
    layOut(element, row.current, [...element.children].findIndex((slot) => slot.hasAttribute("data-open")));
  }, [fit, loops]);

  // Tapes that come into view together rise one after the other.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, order) => {
            (target as HTMLElement).style.setProperty("--order", String(order));
            target.setAttribute("data-shown", "");
            observer.unobserve(target);
          });
      },
      { threshold: 0.15 },
    );
    for (const slot of rack.current?.querySelectorAll(".rack-slot:not([data-shown])") ?? []) observer.observe(slot);
    return () => observer.disconnect();
  }, [copies]);

  /** Opens a tape and scrolls it to the middle. */
  const bringToMiddle = (index: number) => {
    setOpen(index);
    if (!rack.current || !loops) return;
    rack.current.scrollTo({
      left: middleOf(rack.current, row.current, index),
      behavior: still ? "instant" : "smooth",
    });
  };
  const neighbour = (by: number) => modulo(open + by, slots.length);
  // Screen readers and the Tab key meet each project once: in the copy with the open tape.
  const isRepeat = (index: number) => Math.floor(index / list.length) !== Math.floor(open / list.length);

  return (
    <>
      <div className="rack-room">
        <ul
          ref={rack}
          aria-label="Projects"
          className="rack"
          data-loop={loops || undefined}
          onScroll={() => {
            if (rack.current && loops) keepAround(rack.current, row.current);
          }}
          onPointerLeave={() => clearTimeout(hover.current)}
          onKeyDown={(event) => {
            const by = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
            if (!by || list.length === 1) return;
            event.preventDefault();
            const index = neighbour(by);
            flushSync(() => bringToMiddle(index));
            rack.current?.querySelectorAll("a")[index]?.focus({ preventScroll: true });
          }}
        >
          {slots.map((item, index) => (
            <li
              key={index}
              aria-hidden={isRepeat(index) || undefined}
              data-open={index === open || undefined}
              className="rack-slot"
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                clearTimeout(hover.current);
                hover.current = setTimeout(() => setOpen(index), hoverDelay);
              }}
            >
              <DetailLink
                slug={item.slug}
                draggable={false}
                tabIndex={isRepeat(index) ? -1 : undefined}
                aria-label={`${item.title}, ${item.kind}, ${item.year}`}
                onPointerDown={(event) => {
                  touched.current = event.pointerType !== "mouse";
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible") && index !== open) bringToMiddle(index);
                }}
                onClick={(event) => {
                  // Touch has no hover: the first tap opens the tape, the next one its details.
                  if (!touched.current) return;
                  touched.current = false;
                  if (index === open) return;
                  event.preventDefault();
                  bringToMiddle(index);
                }}
                className="tape"
              >
                <Tape project={item} />
              </DetailLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="rack-board" />

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 px-5 pt-6 md:px-15 md:pt-5">
        <StepButton direction="previous" hidden={list.length === 1} onClick={() => bringToMiddle(neighbour(-1))} />
        <div className="order-last col-span-3 text-center md:order-none md:col-span-1">
          <h3 className="shelf-title" style={{ "--length": project.title.length } as React.CSSProperties}>
            {project.title}
          </h3>
          <p className="mt-1.5 text-dusk md:mt-1">
            {project.role}, {project.year}
          </p>
          <DetailLink
            slug={project.slug}
            className="mt-3.5 inline-block border-2 border-mango bg-mango px-5 py-3 text-label font-semibold text-night transition-colors duration-150 hover:border-bone hover:bg-bone"
          >
            Open details
          </DetailLink>
        </div>
        <StepButton direction="next" hidden={list.length === 1} onClick={() => bringToMiddle(neighbour(1))} />
      </div>
    </>
  );
}

type StepButtonProps = { direction: "previous" | "next"; hidden: boolean; onClick: () => void };

function StepButton({ direction, hidden, onClick }: StepButtonProps) {
  return (
    <button
      type="button"
      aria-label={direction === "previous" ? "Previous project" : "Next project"}
      onClick={onClick}
      className={`hidden size-14 items-center justify-center hover:text-kombi md:flex ${direction === "next" ? "justify-self-end" : ""} ${hidden ? "invisible" : ""}`}
    >
      <PixelIcon name={direction} className="w-10" />
    </button>
  );
}
