import { wordmarks } from "./pixel-paths";

type WordmarkName = keyof typeof wordmarks;

const names = Object.keys(wordmarks) as WordmarkName[];

/** Holds the artwork once, so every Wordmark on the page can reference it. */
export function WordmarkSprite() {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      {names.map((name) => (
        <symbol key={name} id={`wordmark-${name}`} viewBox={`0 0 ${wordmarks[name].width} ${wordmarks[name].height}`}>
          <path d={wordmarks[name].path} fill="currentColor" fillRule="evenodd" shapeRendering="crispEdges" />
        </symbol>
      ))}
    </svg>
  );
}

/** Decorative. Put the readable name next to it as text or an aria-label. */
export function Wordmark({ name, className }: { name: WordmarkName; className?: string }) {
  const { width, height } = wordmarks[name];
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} className={className}>
      <use href={`#wordmark-${name}`} />
    </svg>
  );
}
