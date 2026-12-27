import { projects } from "@/data/projects";

const items = ["Now showing", ...projects.map((project) => project.title)];

/** Repeats the project titles listed further down, so it stays hidden from screen readers. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="marquee flex overflow-hidden bg-hill py-3.25">
      {[0, 1].map((copy) => (
        <ul key={copy} className="marquee-track flex shrink-0 items-center">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center font-display text-line-small whitespace-nowrap after:mx-7 after:size-2.5 after:bg-mango"
            >
              {item}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
