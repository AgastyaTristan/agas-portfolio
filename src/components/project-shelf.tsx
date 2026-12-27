"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";
import { projectKinds, projects, type Project } from "@/data/projects";
import { DetailLink } from "./detail-link";
import { PixelIcon } from "./pixel-icons";
import { Tape } from "./tape";

const filters = ["All", ...projectKinds] as const;
type Filter = (typeof filters)[number];

const filtered = (filter: Filter) =>
  filter === "All" ? projects : projects.filter((project) => project.kind === filter);

/** Pixels of dragging that move the shelf by one tape. */
const dragStep = 110;

/** The shelf is a loop, so a tape can be reached from both sides. Zero is the middle. */
function loop(value: number, count: number) {
  const first = -Math.floor((count - 1) / 2) - 0.5;
  return ((((value - first) % count) + count) % count) + first;
}

/** Tapes roll past while the shelf comes in and leaves, and stand still while it is in view. */
function scrollSteps(progress: number) {
  if (progress < 0.32) return -Math.ceil((0.32 - progress) / 0.08);
  if (progress > 0.7) return Math.ceil((progress - 0.7) / 0.08);
  return 0;
}

export function ProjectShelf({ heading }: { heading: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>("All");
  const list = filtered(filter);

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
      <Rack key={filter} list={list} />
    </>
  );
}

function Rack({ list }: { list: Project[] }) {
  const count = list.length;
  const still = useReducedMotion();
  const rack = useRef<HTMLUListElement>(null);
  const position = useMotionValue(0);
  const target = useRef(0);
  const steps = useRef(0);
  const dragged = useRef(false);
  const [middle, setMiddle] = useState(0);
  const project = list[middle];

  useMotionValueEvent(position, "change", (value) => {
    setMiddle(((Math.round(value) % count) + count) % count);
  });

  const moveTo = (next: number) => {
    target.current = next;
    if (still) position.set(next);
    else animate(position, next, { type: "spring", duration: 0.7, bounce: 0.12 });
  };
  const step = (by: number) => moveTo(target.current + by);
  const bringToMiddle = (index: number) => step(Math.round(loop(index - target.current, count)));

  const { scrollYProgress } = useScroll({ target: rack, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (still || count === 1) return;
    const next = scrollSteps(progress);
    if (next === steps.current) return;
    step(next - steps.current);
    steps.current = next;
  });

  return (
    <>
      <motion.ul
        ref={rack}
        aria-label="Projects"
        className="rack"
        onPanStart={() => {
          dragged.current = true;
          position.stop();
        }}
        onPan={(_, { delta }) => {
          if (count > 1) position.set(position.get() - delta.x / dragStep);
        }}
        onPanEnd={(_, { velocity }) => {
          if (count > 1) moveTo(Math.round(position.get() - (velocity.x * 0.12) / dragStep));
          // The click that ends a drag arrives right after this.
          setTimeout(() => {
            dragged.current = false;
          });
        }}
        onClickCapture={(event) => {
          if (dragged.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onKeyDown={(event) => {
          const by = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
          if (!by || count === 1) return;
          event.preventDefault();
          step(by);
          const index = ((target.current % count) + count) % count;
          rack.current?.querySelectorAll("a")[index]?.focus({ preventScroll: true });
        }}
      >
        {list.map((item, index) => (
          <Slot key={item.slug} index={index} count={count} position={position}>
            <DetailLink
              slug={item.slug}
              draggable={false}
              aria-label={`${item.title}, ${item.kind}, ${item.year}`}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) bringToMiddle(index);
              }}
              className="tape"
            >
              <Tape project={item} />
            </DetailLink>
          </Slot>
        ))}
      </motion.ul>
      <div className="rack-board" />

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 px-5 pt-6 md:px-15 md:pt-8.5">
        <StepButton direction="previous" hidden={count === 1} onClick={() => step(-1)} />
        <div className="order-last col-span-3 text-center md:order-none md:col-span-1">
          <h3 className="shelf-title" style={{ "--length": project.title.length } as React.CSSProperties}>
            {project.title}
          </h3>
          <p className="mt-1.5 text-dusk md:text-lead">
            {project.role}, {project.year}
          </p>
          <DetailLink
            slug={project.slug}
            className="mt-3.5 inline-block border-2 border-mango bg-mango px-5 py-3 text-label font-semibold text-night transition-colors duration-150 hover:border-bone hover:bg-bone"
          >
            Open details
          </DetailLink>
        </div>
        <StepButton direction="next" hidden={count === 1} onClick={() => step(1)} />
      </div>
    </>
  );
}

type SlotProps = {
  index: number;
  count: number;
  position: MotionValue<number>;
  children: React.ReactNode;
};

/** Hands the distance from the middle to shelf.css, which turns it into place and rotation. */
function Slot({ index, count, position, children }: SlotProps) {
  const distance = useTransform(position, (value) => loop(index - value, count));
  // A tape fades out where the loop ends, then comes back on the other side.
  const opacity = useTransform(distance, (value) => {
    const first = -Math.floor((count - 1) / 2) - 0.5;
    return count === 1 ? 1 : Math.min(1, 2 * Math.min(value - first, first + count - value));
  });
  const zIndex = useTransform(distance, (value) => 50 - Math.round(Math.abs(value) * 4));

  return (
    <motion.li className="rack-slot" style={{ "--distance": distance, opacity, zIndex } as never}>
      {children}
    </motion.li>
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
