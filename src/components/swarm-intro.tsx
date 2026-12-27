"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AgentCursor } from "./agent-cursor";

/** What each cursor brings in, in this order. Parts that are not on this screen are skipped. */
const parts = [
  { selector: ".hero-photo", label: "photo", tone: "bone" },
  { selector: ".hero-agastya", label: "type", tone: "kecak" },
  { selector: ".hero-tristan", label: "type", tone: "mango" },
  { selector: "header > a", label: "layout", tone: "kombi" },
  { selector: ".hero-foot > p", label: "type", tone: "kecak" },
  { selector: "header nav li:nth-child(5)", label: "layout", tone: "kombi" },
  { selector: ".hero-foot a:first-child", label: "color", tone: "mango" },
  { selector: "header nav li:nth-child(4)", label: "layout", tone: "bone" },
  { selector: ".marquee", label: "layout", tone: "kombi" },
  { selector: "header nav li:nth-child(3)", label: "layout", tone: "kecak" },
  { selector: ".hero-foot a:last-child", label: "color", tone: "kecak" },
  { selector: "header nav li:nth-child(2)", label: "layout", tone: "mango" },
  { selector: "header button[aria-haspopup]", label: "layout", tone: "kombi" },
  { selector: "header nav li:nth-child(1)", label: "layout", tone: "kombi" },
] as const;

/** These two cursors stay, on the spot of the ones that live on Home. */
const residents: Record<string, string> = {
  ".hero-photo": ".hero-photo-cursor",
  ".hero-tristan": ".hero-type-cursor",
};

/** Milliseconds. The photo opens first, the rest follows one shortly after the other. */
const PHOTO = 600;
const FIRST = 200;
const STAGGER = 70;
const CARRY = 600;
const LEAVE = 450;

const PHOTO_TIMEOUT = 1500;
const finishingEvents = ["pointerdown", "click", "wheel", "touchmove", "keydown", "resize"] as const;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const never = () => () => {};
const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
const isWanted = () => document.documentElement.dataset.intro !== undefined;
const at = (x: number, y: number) => `translate(${x}px, ${y}px)`;

/** Scattered but repeatable, from 0 to 1. */
const scatter = (seed: number) => {
  const value = Math.sin((seed + 1) * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

/** Cancelling the returned animations leaves the finished page. */
function play(cursors: HTMLElement) {
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const animations: Animation[] = [];
  let turn = 0;

  parts.forEach(({ selector }, index) => {
    const part = document.querySelector(selector);
    const box = part?.getBoundingClientRect();
    if (!part || !box?.width) return;

    const cursor = cursors.children[index];
    const isPhoto = selector === ".hero-photo";
    const delay = isPhoto ? 0 : FIRST + STAGGER * turn++;
    const duration = isPhoto ? PHOTO : CARRY;
    const center = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    let grip = center;
    let start: { x: number; y: number };

    if (isPhoto) {
      // Pulled open by its corner, from a small card in the middle.
      const small = 0.25;
      const corner = { x: box.width * 0.46, y: Math.min(box.height * 0.46, height - 90 - center.y) };
      grip = { x: center.x + corner.x, y: center.y + corner.y };
      start = { x: center.x + corner.x * small, y: center.y + corner.y * small };
      animations.push(
        part.animate({ scale: [String(small), "1"] }, { duration, easing: "ease-in-out", fill: "backwards" }),
      );
    } else {
      // Carried in from just outside the screen, from all directions.
      const angle = scatter(index) * Math.PI * 2;
      const [across, down] = [Math.cos(angle), Math.sin(angle)];
      const distance =
        80 + Math.min((width + box.width) / 2 / Math.abs(across), (height + box.height) / 2 / Math.abs(down));
      start = { x: width / 2 + across * distance, y: height / 2 + down * distance };
      animations.push(
        part.animate(
          {
            translate: [`${start.x - center.x}px ${start.y - center.y}px`, "0px 0px"],
            rotate: [`${(scatter(index + 50) - 0.5) * 40}deg`, "0deg"],
          },
          { duration, delay, easing: "ease-out", fill: "backwards" },
        ),
      );
    }

    const home = residents[selector] && document.querySelector(residents[selector])?.getBoundingClientRect();
    const away = home ? at(home.left, home.top) : at(grip.x + (grip.x - width / 2) * 0.3, height + 80);
    const total = duration + LEAVE;
    animations.push(
      cursor.animate(
        [
          { transform: at(start.x, start.y), opacity: 1, easing: isPhoto ? "ease-in-out" : "ease-out" },
          { offset: duration / total, transform: at(grip.x, grip.y), opacity: 1, easing: "ease-in-out" },
          { transform: away, opacity: home ? 1 : 0 },
        ],
        { duration: total, delay, fill: "both" },
      ),
    );
  });
  return animations;
}

/** A swarm of cursors quickly puts Home together each time the site loads. */
export function SwarmIntro() {
  const wanted = useSyncExternalStore(never, isWanted, () => false);
  const [done, setDone] = useState(false);
  const active = wanted && !done;
  const cursors = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = cursors.current;
    if (!active || !layer) return;
    const root = document.documentElement;
    const controller = new AbortController();
    const { signal } = controller;
    let animations: Animation[] = [];

    const clear = () => {
      controller.abort();
      for (const animation of animations) animation.cancel();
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

    const photo = document.querySelector<HTMLImageElement>(".hero-photo img");
    Promise.race([photo?.decode().catch(() => undefined), wait(PHOTO_TIMEOUT)]).then(() => {
      if (signal.aborted) return;
      if (root.dataset.intro !== "wait") return finish();
      toTop();
      animations = play(layer);
      root.dataset.intro = "play";
      Promise.all(animations.map((animation) => animation.finished)).then(finish, () => undefined);
    });

    return clear;
  }, [active]);

  if (!active) return null;

  return (
    <div ref={cursors} aria-hidden="true" className="swarm">
      {parts.map(({ selector, label, tone }) => (
        <span key={selector} className="swarm-cursor">
          <AgentCursor label={label} tone={tone} />
        </span>
      ))}
    </div>
  );
}
