"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { startSwarm } from "./swarm";

const READY_TIMEOUT = 1500;
const scrollKeys = [" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];
const skipKeys = ["Escape", "Enter", "Tab"];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const never = () => () => {};
const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
const isWanted = () => document.documentElement.dataset.intro !== undefined;

/**
 * A swarm of cursors draws Home each time the site loads. The choreography is in swarm.ts.
 * The page holds still until it is done. A click, Escape, Enter or Tab skips to the end.
 */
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

    window.addEventListener("click", finish, { signal });
    window.addEventListener("resize", finish, { signal });

    const hold = (event: Event) => {
      if (event.cancelable) event.preventDefault();
    };
    window.addEventListener("wheel", hold, { signal, passive: false });
    window.addEventListener("touchmove", hold, { signal, passive: false });
    const onKey = (event: KeyboardEvent) => {
      if (scrollKeys.includes(event.key)) hold(event);
      else if (skipKeys.includes(event.key)) finish();
    };
    window.addEventListener("keydown", onKey, { signal });
    // For what cannot be held: the scrollbar, and the browser going back to the old place after a reload.
    const onScroll = () => {
      if (window.scrollY !== 0) toTop();
    };
    window.addEventListener("scroll", onScroll, { signal, passive: true });

    const photo = document.querySelector<HTMLImageElement>(".hero-photo img");
    const ready = Promise.all([photo?.decode().catch(() => undefined), document.fonts.ready]);
    Promise.race([ready, wait(READY_TIMEOUT)]).then(swarm.release);

    return clear;
  }, [active]);

  return active ? <canvas ref={canvas} aria-hidden="true" className="swarm" /> : null;
}
