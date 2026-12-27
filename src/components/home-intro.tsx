"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { AgentCursor } from "./agent-cursor";

const DURATION = 4100;
const PHOTO_TIMEOUT = 1500;
const BLOCKS = 144;
const finishingEvents = ["pointerdown", "click", "wheel", "touchmove", "scroll", "keydown"] as const;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Scattered but repeatable, from 0 to 1. */
const scatter = (index: number) => {
  const value = Math.sin((index + 1) * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

/** Agent cursors build the hero once per session. The timeline itself is in hero.css. */
export function HomeIntro() {
  // Zero until the intro plays, so repeat visitors never render the blocks.
  const [columns, setColumns] = useState(0);
  const playing = columns > 0;

  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.intro) return;

    const controller = new AbortController();
    const { signal } = controller;
    const finish = () => {
      controller.abort();
      delete root.dataset.intro;
      setColumns(0);
    };
    for (const event of finishingEvents) {
      window.addEventListener(event, finish, { signal, passive: true });
    }

    const photo = document.querySelector<HTMLImageElement>(".hero-photo img");
    const photoReady = photo?.decode().catch(() => undefined);
    Promise.race([photoReady, wait(PHOTO_TIMEOUT)]).then(() => {
      if (signal.aborted || root.dataset.intro !== "wait") return;
      setColumns(window.matchMedia("(width >= 48rem)").matches ? 16 : 9);
      const timer = setTimeout(finish, DURATION);
      signal.addEventListener("abort", () => clearTimeout(timer));
    });

    return () => controller.abort();
  }, []);

  // The blocks must be in place before the waiting cover goes away.
  useLayoutEffect(() => {
    if (playing) document.documentElement.dataset.intro = "play";
  }, [playing]);

  if (!playing) return null;

  const rows = BLOCKS / columns;
  return (
    <>
      <div aria-hidden="true">
        <div className="intro-grey absolute inset-0" />
        <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {Array.from({ length: BLOCKS }, (_, index) => {
            const distance = ((index % columns) / columns + Math.floor(index / columns) / rows) / 2;
            const delay = 0.1 + distance * 0.45 + scatter(index) * 0.12;
            return (
              <span
                key={index}
                className={scatter(index) < 0.3 ? "intro-block intro-block-lit" : "intro-block"}
                style={{ animationDelay: `${delay.toFixed(3)}s` }}
              />
            );
          })}
        </div>
        <div className="intro-frame absolute top-0 left-0 border-3 border-kombi">
          <AgentCursor label="layout" tone="kombi" className="top-full left-full max-md:hidden" />
        </div>
        <div className="intro-edge absolute inset-y-0 w-[3px] bg-kecak">
          <AgentCursor label="color" tone="kecak" className="top-[63%] left-1 max-md:hidden" />
        </div>
      </div>
      <button
        type="button"
        className="absolute top-1 right-3 bg-night px-3 py-2 text-small font-semibold text-bone hover:bg-bone hover:text-night md:top-6 md:right-12 md:px-4 md:text-label"
      >
        Skip intro
      </button>
    </>
  );
}
