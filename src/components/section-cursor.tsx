"use client";

import { MotionConfig, motion } from "motion/react";
import { AgentCursor } from "./agent-cursor";

/** One cursor drops in beside a section heading the first time it is seen. */
export function SectionCursor(props: Pick<React.ComponentProps<typeof AgentCursor>, "label" | "tone">) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.span
        initial={{ opacity: 0, x: 60, y: 40 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: "all" }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="section-cursor absolute top-3/4 left-full"
      >
        <AgentCursor {...props} />
      </motion.span>
    </MotionConfig>
  );
}
