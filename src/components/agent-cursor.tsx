import { pointer } from "./pixel-paths";

const tones = {
  mango: { arrow: "text-mango", label: "bg-mango" },
  bone: { arrow: "text-bone", label: "bg-bone" },
  kombi: { arrow: "text-kombi", label: "bg-kombi" },
  kecak: { arrow: "text-kecak", label: "bg-kecak" },
} as const;

type AgentCursorProps = {
  label: string;
  tone: keyof typeof tones;
  className?: string;
};

/** A labelled pixel cursor. The tip of the arrow sits at the top left corner. */
export function AgentCursor({ label, tone, className = "" }: AgentCursorProps) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute block select-none ${className}`}>
      <svg
        viewBox={`0 0 ${pointer.width} ${pointer.height}`}
        shapeRendering="crispEdges"
        className={`w-[19px] md:w-6 ${tones[tone].arrow}`}
      >
        <path d={pointer.fill} fill="currentColor" fillRule="evenodd" />
        <path d={pointer.outline} fillRule="evenodd" className="fill-night" />
      </svg>
      <span
        className={`absolute top-[27px] left-[17px] px-2 py-1 font-body text-[0.8rem] leading-[1.3] font-semibold whitespace-nowrap text-night md:top-[34px] md:left-[22px] md:px-2.5 md:py-1.25 md:text-label ${tones[tone].label}`}
      >
        {label}
      </span>
    </span>
  );
}
