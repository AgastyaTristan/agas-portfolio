"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { startSwarm } from "./swarm";

const READY_TIMEOUT = 1500;
const finishingEvents = ["pointerdown", "click", "wheel", "touchmove", "keydown", "resize"] as const;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const never = () => () => {};
const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
const isWanted = () => document.documentElement.dataset.intro !== undefined;

/** A swarm of cursors draws Home each time the site loads. The choreography is in swarm.ts. */
export function SwarmIntro() {
  const wanted = useSyncExternalStore(never, isWanted, () => false);
  const [done, setDone] = useState(false);
  const active = wanted && !done;
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || !canvas.current) return;
    const root = document.documentElement;
    const controller = new AbortController();
    const { signal } = controller;

    const finish = () => {
      if (signal.aborted) return;
      clear();
      delete root.dataset.intro;
      history.scrollRestoration = "auto";
      setDone(true);
    };
    toTop();
    root.dataset.intro = "play";
    const swarm = startSwarm(canvas.current, finish);
    const clear = () => {
      controller.abort();
      swarm.stop();
    };

    for (const event of finishingEvents) {
      window.addEventListener(event, finish, { signal, passive: true });
    }
    // After a reload the browser scrolls back to the old place while the page loads. Later scrolls are the visitor's.
    const onScroll = () => {
      if (window.scrollY === 0) return;
      if (document.readyState === "complete") finish();
      else toTop();
    };
    window.addEventListener("scroll", onScroll, { signal, passive: true });

    const photo = document.querySelector<HTMLImageElement>(".hero-photo img");
    const ready = Promise.all([photo?.decode().catch(() => undefined), document.fonts.ready]);
    Promise.race([ready, wait(READY_TIMEOUT)]).then(swarm.release);

    return clear;
  }, [active]);

  return active ? <canvas ref={canvas} aria-hidden="true" className="swarm" /> : null;
}
