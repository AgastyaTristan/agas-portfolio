"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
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

/** A row of tapes that scrolls sideways. One tape is always open: the last one hovered, tapped or focused. */
function Rack({ list }: { list: Project[] }) {
  const still = useReducedMotion();
  const rack = useRef<HTMLUListElement>(null);
  const hover = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touched = useRef(false);
  const [open, setOpen] = useState(0);
  const project = list[open];

  useEffect(() => () => clearTimeout(hover.current), []);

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
    for (const slot of rack.current?.children ?? []) observer.observe(slot);
    return () => observer.disconnect();
  }, []);

  /** Opens a tape and scrolls it to the middle, counting with the widths the shelf will have once it is open. */
  const bringToMiddle = (index: number) => {
    setOpen(index);
    if (!rack.current) return;
    const style = getComputedStyle(rack.current);
    const pixels = (name: string) => parseFloat(style.getPropertyValue(name));
    const middle = pixels("padding-left") + index * pixels("--pitch") + pixels("--open") / 2;
    rack.current.scrollTo({ left: middle - rack.current.clientWidth / 2, behavior: still ? "instant" : "smooth" });
  };
  const neighbour = (by: number) => (open + by + list.length) % list.length;

  return (
    <>
      <ul
        ref={rack}
        aria-label="Projects"
        className="rack"
        onPointerLeave={() => clearTimeout(hover.current)}
        onKeyDown={(event) => {
          const by = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
          if (!by || list.length === 1) return;
          event.preventDefault();
          const index = neighbour(by);
          bringToMiddle(index);
          rack.current?.querySelectorAll("a")[index]?.focus({ preventScroll: true });
        }}
      >
        {list.map((item, index) => (
          <li
            key={item.slug}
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
