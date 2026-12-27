"use client";

import { useInView } from "motion/react";
import { useRef } from "react";

/** Text with a selection box that is dragged across it the first time it is seen. */
export function SelectedText({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: "all" });

  return (
    <span ref={ref} data-seen={seen || undefined} className="selected">
      <span aria-hidden="true" className="selected-box" />
      <span className="relative">{children}</span>
    </span>
  );
}
