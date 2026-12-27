import { pointer, wordmarks } from "./pixel-paths";

/**
 * The opening, in the manner of a design tool. A flock of cursors circles the logo while the photo loads,
 * then every cursor draws one part of Home in its place: a frame first, then what belongs in it.
 *
 * Frames, guides and cursors are drawn on one canvas, so they all follow the same clock.
 * The parts themselves never move, except for the name, which is typed small and pulled up to size.
 */

type Point = { x: number; y: number };
type Tone = "bone" | "mango" | "kombi" | "kecak";

type Job = {
  selector: string;
  tone: Tone;
  /** box: a grey block that turns into the part. text: typed. name: typed small, then pulled to size. */
  kind: "box" | "text" | "name";
  /** Milliseconds after the flock breaks up. */
  start: number;
  draw: number;
};

/** The photo is done before anything is typed on top of it. Parts that are not on this screen are skipped. */
const jobs: Job[] = [
  { selector: ".hero-photo", tone: "bone", kind: "box", start: 300, draw: 480 },
  { selector: "header > a", tone: "kombi", kind: "box", start: 380, draw: 300 },
  { selector: ".marquee", tone: "kecak", kind: "box", start: 430, draw: 480 },
  { selector: "header nav li:nth-child(1)", tone: "mango", kind: "box", start: 480, draw: 260 },
  { selector: "header nav li:nth-child(2)", tone: "kombi", kind: "text", start: 560, draw: 240 },
  { selector: "header button[aria-haspopup]", tone: "mango", kind: "box", start: 560, draw: 260 },
  { selector: "header nav li:nth-child(3)", tone: "bone", kind: "text", start: 640, draw: 240 },
  { selector: "header nav li:nth-child(4)", tone: "kecak", kind: "text", start: 720, draw: 240 },
  { selector: "header nav li:nth-child(5)", tone: "kombi", kind: "text", start: 800, draw: 240 },
  { selector: ".hero-agastya", tone: "kecak", kind: "name", start: 700, draw: 320 },
  { selector: ".hero-tristan", tone: "mango", kind: "name", start: 820, draw: 320 },
  { selector: ".hero-foot > p", tone: "kombi", kind: "text", start: 900, draw: 340 },
  { selector: ".hero-foot a:first-child", tone: "bone", kind: "box", start: 1000, draw: 300 },
  { selector: ".hero-foot a:last-child", tone: "kecak", kind: "box", start: 1100, draw: 300 },
];

/** These two cursors end on the spot of the ones that live on Home. */
const residents: Record<string, string> = {
  ".hero-photo": ".hero-photo-cursor",
  ".hero-tristan": ".hero-type-cursor",
};

/** Where each letter of the drawn names ends, from 0 to 1. */
const letters: Record<string, number[]> = {
  ".hero-agastya": [0.24, 0.38, 0.53, 0.63, 0.72, 0.86, 1],
  ".hero-tristan": [0.26, 0.39, 0.47, 0.59, 0.68, 0.85, 1],
};

const GATHER = 700;
const FADE = 320;
const NAME_TYPE = 380;
const NAME_PULL = 520;
const NAME_SMALL = 0.36;
const CHARACTER = 11;
const LEAVE = 650;
const END = 2500;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const between = (time: number, from: number, length: number) => clamp((time - from) / length);
const smooth = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const settle = (t: number) => 1 - (1 - t) ** 3;
const mix = (from: number, to: number, t: number) => from + (to - from) * t;

/** Scattered but repeatable, from 0 to 1. */
const scatter = (seed: number) => {
  const value = Math.sin((seed + 1) * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

/** From one point to the other along a gentle arc. */
function arc(from: Point, to: Point, t: number, bend: number): Point {
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  const lift = Math.sin(t * Math.PI) * bend;
  return { x: from.x + dx * t - dy * lift, y: from.y + dy * t + dx * lift };
}

/** The place of every character, measured from the part it is in. */
function charactersOf(part: Element, box: DOMRect) {
  const walker = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const places: { right: number; top: number; bottom: number }[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (let index = 0; index < (node.nodeValue?.length ?? 0); index++) {
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const place = range.getBoundingClientRect();
      if (place.width) {
        places.push({ right: place.right - box.left, top: place.top - box.top, bottom: place.bottom - box.top });
      }
    }
  }
  return places;
}

export function startSwarm(canvas: HTMLCanvasElement, onEnd: () => void) {
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const wide = width >= 768;
  const density = Math.min(window.devicePixelRatio, 2);
  canvas.width = width * density;
  canvas.height = height * density;
  const pen = canvas.getContext("2d")!;
  const theme = getComputedStyle(document.documentElement);
  const color = (name: string) => theme.getPropertyValue(`--color-${name}`).trim();
  const colors = {
    bone: color("bone"),
    mango: color("mango"),
    kombi: color("kombi"),
    kecak: color("kecak"),
    night: color("night"),
    dusk: color("dusk"),
  };
  const labelFont = `600 11px ${getComputedStyle(document.body).fontFamily}`;
  const arrowSize = (document.querySelector(".hero-photo-cursor svg")?.getBoundingClientRect().width ?? 24) / pointer.width;
  const shapes = {
    fill: new Path2D(pointer.fill),
    outline: new Path2D(pointer.outline),
    mark: new Path2D(wordmarks.mark.path),
  };
  const middle = { x: width / 2, y: height / 2 };

  const measure = (job: Job, element: HTMLElement) => {
    const box = element.getBoundingClientRect();
    const characters = job.kind === "text" ? charactersOf(element, box) : [];
    const drawn = job.start + job.draw;
    const typing = job.kind === "name" ? NAME_TYPE : Math.min(620, characters.length * CHARACTER + 60);
    const done = job.kind === "box" ? drawn + FADE : drawn + typing + (job.kind === "name" ? NAME_PULL + 60 : 40);
    const home = residents[job.selector] && document.querySelector(residents[job.selector])?.getBoundingClientRect();
    return { box, characters, drawn, typing, done, home };
  };
  const parts = jobs.flatMap((job) => {
    const element = document.querySelector<HTMLElement>(job.selector);
    if (!element?.getBoundingClientRect().width) return [];
    return [{ ...job, element, ...measure(job, element), pull: undefined as Animation | undefined }];
  });
  type Part = (typeof parts)[number];

  // One cursor for each part, and a few that only come along.
  const crew = Array.from({ length: parts.length + (wide ? 5 : 2) }, (_, index) => ({
    part: parts[index] as Part | undefined,
    tone: parts[index]?.tone ?? (["mango", "kombi", "bone", "kecak"] as const)[index % 4],
    /** Two groups, half a turn apart. */
    angle: (index % 2) * Math.PI + scatter(index) * 1.5,
    radius: (wide ? 92 : 74) + scatter(index + 30) * 34,
    departs: scatter(index + 60) * 120,
    rest: { x: width * (0.12 + 0.76 * scatter(index + 90)), y: height * (0.2 + 0.6 * scatter(index + 120)) },
    bend: (scatter(index + 150) - 0.5) * 0.5,
  }));
  type Cursor = (typeof crew)[number];

  const began = performance.now();
  let released = Infinity;
  let request = 0;

  const show = (element: HTMLElement) => {
    if (element.dataset.shown === undefined) element.dataset.shown = "";
  };

  /** The size of the frame right now, as a share of the finished part. */
  const reach = (part: Part, time: number) => {
    const drawing = smooth(between(time, part.start, part.draw));
    if (part.kind !== "name") return drawing;
    const pulled = Number(part.pull?.effect?.getComputedTiming().progress ?? 0);
    return drawing * mix(NAME_SMALL, 1, pulled);
  };

  /** Shows as much of a part as its cursor has finished. */
  function build(part: Part, time: number) {
    const { element, kind, drawn, typing } = part;
    if (time < drawn) return;
    show(element);
    if (kind === "box") return;

    const typed = between(time, drawn, typing);
    if (kind === "name") {
      const stops = letters[part.selector];
      const end = stops[Math.floor(typed * stops.length) - 1] ?? 0;
      element.style.clipPath = typed < 1 ? `inset(-10% ${100 - end * 100}% -10% -5%)` : "";
      if (!part.pull) {
        part.pull = element.animate(
          { transform: [`scale(${NAME_SMALL})`, "none"] },
          { duration: NAME_PULL, delay: typing + 60, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" },
        );
      }
      return;
    }
    const last = part.characters[Math.floor(typed * part.characters.length) - 1];
    element.style.clipPath =
      typed === 1
        ? ""
        : last
          ? `polygon(0 0, 100% 0, 100% ${last.top}px, ${last.right}px ${last.top}px, ${last.right}px ${last.bottom}px, 0 ${last.bottom}px)`
          : "inset(100%)";
  }

  function drawFrame(part: Part, time: number) {
    const { box, kind, start, drawn, typing, done } = part;
    if (time < start || time > done + 220) return;
    const share = reach(part, time);
    const [w, h] = [box.width * share, box.height * share];
    const { left: x, top: y } = box;
    const leaving = 1 - between(time, done, 220);

    if (kind === "box") {
      pen.globalAlpha = 1 - smooth(between(time, drawn, FADE));
      pen.fillStyle = "#4b4658";
      pen.fillRect(x, y, w, h);
    }

    // Guides run from the corner being pulled to the edges of the screen.
    const guides = 1 - between(time, drawn, 260);
    if (guides > 0) {
      pen.globalAlpha = guides * 0.4;
      pen.fillStyle = colors.kombi;
      for (const across of [x, x + w]) pen.fillRect(Math.round(across), 0, 1, y);
      for (const down of [y, y + h]) pen.fillRect(0, Math.round(down), x, 1);
    }

    pen.globalAlpha = leaving;
    pen.strokeStyle = colors.kombi;
    pen.lineWidth = 1.5;
    pen.strokeRect(x, y, w, h);

    const typed = kind === "box" ? 1 : between(time, drawn, typing);
    if (time >= drawn && typed < 1) {
      pen.fillStyle = colors.mango;
      if (kind === "name") {
        const end = letters[part.selector][Math.floor(typed * 7) - 1] ?? 0;
        pen.fillRect(x + w * end, y, 2, h);
      } else {
        const last = part.characters[Math.floor(typed * part.characters.length) - 1] ?? { right: 0, top: 0, bottom: h };
        pen.fillRect(x + last.right + 1, y + last.top, 2, last.bottom - last.top);
      }
      return;
    }

    for (const across of [x, x + w]) {
      for (const down of [y, y + h]) {
        pen.fillStyle = colors.kombi;
        pen.fillRect(across - 4, down - 4, 8, 8);
        pen.fillStyle = colors.bone;
        pen.fillRect(across - 2.5, down - 2.5, 5, 5);
      }
    }
    if (w < 16) return;
    const label = `${Math.round(w)} × ${Math.round(h)}`;
    pen.font = labelFont;
    const labelWidth = pen.measureText(label).width + 12;
    const labelTop = Math.min(y + h + 7, height - 24);
    pen.fillStyle = colors.kombi;
    pen.fillRect(x + w / 2 - labelWidth / 2, labelTop, labelWidth, 17);
    pen.fillStyle = colors.night;
    pen.fillText(label, x + w / 2 - labelWidth / 2 + 6, labelTop + 12.5);
  }

  /** Rulers along the top and the left, as long as frames are being drawn. */
  function drawRulers(time: number) {
    const alpha = between(time, 0, 250) * (1 - between(time, 1500, 400));
    if (!wide || alpha === 0) return;
    pen.globalAlpha = alpha;
    pen.fillStyle = colors.night;
    pen.fillRect(0, 0, width, 14);
    pen.fillRect(0, 0, 14, height);
    pen.globalAlpha = alpha * 0.6;
    pen.fillStyle = colors.dusk;
    for (let x = 20; x < width; x += 10) pen.fillRect(x, 0, 1, x % 100 ? 4 : 10);
    for (let y = 20; y < height; y += 10) pen.fillRect(0, y, y % 100 ? 4 : 10, 1);
  }

  /** Lines up the left edges of the logo, the name and the line below, once they stand. */
  function drawAlignment(time: number) {
    const line = parts.find(({ selector }) => selector === ".hero-foot > p");
    const alpha = Math.sin(between(time, 1720, 480) * Math.PI);
    if (!wide || !line || alpha <= 0) return;
    pen.globalAlpha = alpha;
    pen.fillStyle = colors.kecak;
    pen.fillRect(Math.round(line.box.left) - 1, 0, 2, height * smooth(between(time, 1720, 260)));
  }

  const circling = (cursor: Cursor, elapsed: number) => {
    const arrived = settle(between(elapsed, 0, 620));
    const angle = cursor.angle + elapsed * 0.0042;
    const radius = mix(Math.max(width, height) * 0.62, cursor.radius, arrived);
    return { x: middle.x + Math.cos(angle) * radius, y: middle.y + Math.sin(angle) * radius * 0.86, angle };
  };

  function drawCursor(cursor: Cursor, elapsed: number, time: number) {
    const { part, departs, bend } = cursor;
    let spot: Point;
    let turn = 0;
    let shape: "arrow" | "cross" | "beam" = "arrow";
    let alpha = 1;

    const free = Math.max(0, Math.min(time - departs, 1e6));
    const orbit = circling(cursor, elapsed - free);
    // Along the circle, the tip of the arrow leads. It points to the top left when it is not turned.
    const heading = orbit.angle + Math.PI / 2 + (Math.PI * 3) / 4;

    if (time <= departs) {
      spot = orbit;
      turn = heading;
    } else if (!part) {
      const t = between(time, departs, 1300);
      spot = arc(orbit, cursor.rest, settle(t), bend);
      turn = heading * (1 - smooth(between(time, departs, 260)));
      alpha = 1 - between(time, 1500 + departs * 4, 350);
    } else {
      const { box, start, drawn, done, kind } = part;
      const corner = () => {
        const share = reach(part, time);
        return { x: box.left + box.width * share, y: Math.min(box.top + box.height * share, height - 8) };
      };
      if (time < start) {
        spot = arc(orbit, { x: box.left, y: box.top }, smooth(between(time, departs, start - departs)), bend);
        shape = time - departs > 90 ? "cross" : "arrow";
        turn = shape === "arrow" ? heading : 0;
      } else if (time < done) {
        spot = corner();
        const pulling = kind === "name" && part.pull && time > drawn + NAME_TYPE;
        shape = kind === "box" ? (time < drawn ? "cross" : "arrow") : pulling ? "arrow" : time < drawn ? "cross" : "beam";
      } else {
        const from = corner();
        const t = between(time, done, part.home ? Math.min(LEAVE, END - done) : LEAVE);
        const away = part.home
          ? { x: part.home.left, y: part.home.top }
          : { x: mix(from.x, cursor.rest.x, 0.35), y: mix(from.y, cursor.rest.y, 0.35) };
        spot = arc(from, away, smooth(t), bend);
        if (!part.home) alpha = 1 - between(t, 0.55, 0.45);
      }
    }
    if (alpha <= 0) return;

    pen.save();
    pen.globalAlpha = alpha;
    pen.translate(spot.x, spot.y);
    pen.fillStyle = colors[cursor.tone];
    if (shape === "arrow") {
      pen.rotate(turn % (Math.PI * 2));
      pen.scale(arrowSize, arrowSize);
      pen.fill(shapes.fill, "evenodd");
      pen.fillStyle = colors.night;
      pen.fill(shapes.outline, "evenodd");
    } else if (shape === "cross") {
      pen.fillRect(-9, -1, 18, 2);
      pen.fillRect(-1, -9, 2, 18);
    } else {
      pen.fillRect(9, 6, 2, 18);
      pen.fillRect(6, 4, 8, 2);
      pen.fillRect(6, 24, 8, 2);
    }
    pen.restore();
  }

  /** The time comes from the screen itself, so the steps between frames stay even. */
  function frame(now: number) {
    const elapsed = now - began;
    const time = now - released;
    if (time >= END) return onEnd();

    pen.setTransform(density, 0, 0, density, 0, 0);
    pen.clearRect(0, 0, width, height);
    const mark = between(elapsed, 0, 250) * (1 - between(time, 0, 250));
    if (mark > 0) {
      const size = (wide ? 84 : 66) / wordmarks.mark.width;
      pen.save();
      pen.globalAlpha = mark;
      pen.fillStyle = colors.bone;
      pen.translate(middle.x - (wordmarks.mark.width * size) / 2, middle.y - (wordmarks.mark.height * size) / 2);
      pen.scale(size, size);
      pen.fill(shapes.mark, "evenodd");
      pen.restore();
    }
    for (const part of parts) build(part, time);
    for (const part of parts) drawFrame(part, time);
    drawRulers(time);
    drawAlignment(time);
    for (const cursor of crew) drawCursor(cursor, elapsed, time);
    pen.globalAlpha = 1;
    request = requestAnimationFrame(frame);
  }
  request = requestAnimationFrame(frame);

  return {
    /** The photo and the fonts are ready: the flock breaks up, but not before it has gathered. */
    release() {
      for (const part of parts) Object.assign(part, measure(part, part.element));
      released = Math.max(performance.now(), began + GATHER);
    },
    /** Leaves the finished page, at any moment. */
    stop() {
      cancelAnimationFrame(request);
      for (const { element, pull } of parts) {
        pull?.cancel();
        element.style.removeProperty("clip-path");
        delete element.dataset.shown;
      }
    },
  };
}
