"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AgentCursor } from "./agent-cursor";
import { layOut, play, roles } from "./swarm";

const PICTURE_TIMEOUT = 1500;
const CURSORS = 24;
const tones = { layout: "kombi", type: "mango", color: "kecak", photo: "bone" } as const;
const finishingEvents = ["pointerdown", "click", "wheel", "touchmove", "keydown", "resize"] as const;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const never = () => () => {};
const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
const isWanted = () => document.documentElement.dataset.intro !== undefined;

/** A swarm of cursors builds the whole site each time it loads. The choreography is in swarm.ts. */
export function SwarmIntro() {
  const wanted = useSyncExternalStore(never, isWanted, () => false);
  const [done, setDone] = useState(false);
  const active = wanted && !done;
  const sheets = useRef<HTMLDivElement>(null);
  const copies = useRef<HTMLDivElement>(null);
  const cursors = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || !sheets.current || !copies.current || !cursors.current) return;
    const root = document.documentElement;
    const layers = { sheets: sheets.current, copies: copies.current, cursors: cursors.current };
    const controller = new AbortController();
    const { signal } = controller;
    let animations: Animation[] = [];

    const clear = () => {
      controller.abort();
      for (const animation of animations) animation.cancel();
      document.getElementById("home")?.style.removeProperty("transform-origin");
      layers.sheets.replaceChildren();
      layers.copies.replaceChildren();
    };
    const finish = () => {
      if (signal.aborted) return;
      clear();
      delete root.dataset.intro;
      history.scrollRestoration = "auto";
      setDone(true);
    };
    for (const event of finishingEvents) {
      window.addEventListener(event, finish, { signal, passive: true });
    }
    // After a reload the browser scrolls back to the old place while the page loads. Later scrolls are the visitor's.
    const onScroll = () => {
      if (window.scrollY === 0) return;
      if (document.readyState === "complete" && root.dataset.intro === "play") finish();
      else toTop();
    };
    window.addEventListener("scroll", onScroll, { signal, passive: true });

    const camera = layOut(layers);
    Promise.race([camera.ready, wait(PICTURE_TIMEOUT)]).then(() => {
      if (signal.aborted) return;
      if (root.dataset.intro !== "wait") return finish();
      toTop();
      const show = play(layers, camera);
      animations = show.animations;
      root.dataset.intro = "play";
      show.finished.then(finish, () => undefined);
    });

    return clear;
  }, [active]);

  if (!active) return null;

  return (
    <>
      <div aria-hidden="true" inert className="swarm-canvas">
        <div ref={sheets} className="swarm-world" />
      </div>
      <div aria-hidden="true" inert className="swarm-front">
        <div ref={copies} className="swarm-world" />
        <div ref={cursors}>
          {Array.from({ length: CURSORS }, (_, index) => {
            const role = roles[index % roles.length];
            return (
              <span key={index} data-role={role} className="swarm-cursor">
                <AgentCursor label={role} tone={tones[role]} />
              </span>
            );
          })}
        </div>
      </div>
      <button type="button" className="swarm-skip">
        Skip intro
      </button>
    </>
  );
}
