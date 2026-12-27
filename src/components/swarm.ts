/**
 * The opening: every screen of the site lies side by side on a canvas, its parts scattered,
 * and a swarm of cursors carries each part to its place. Then the camera moves into Home.
 *
 * Home and the navbar are the real ones, scaled down. The other screens are copies of the real
 * sections, so they always match the site and the real ones keep their own entrances.
 */

export const roles = ["layout", "type", "color", "photo"] as const;
type Role = (typeof roles)[number];

/** Milliseconds from the first scattered part to the last one in place, a beat to look at it, and the way in. */
const BUILD = 3300;
const REST = 200;
const DIVE = 1000;

/** A part is carried by a cursor with its role. "wide" and "phone" limit it to those screens. */
type Part = [selector: string, role: Role, only?: "wide" | "phone"];

const homeParts: Part[] = [
  [".hero-photo", "photo"],
  ["header > a", "layout"],
  ["header nav[aria-label] > ul > li", "layout", "wide"],
  ["header button[aria-haspopup]", "layout", "phone"],
  [".hero-agastya", "type"],
  [".hero-tristan", "type"],
  [".hero-foot > p", "type"],
  [".hero-foot a", "color"],
  [".marquee", "layout"],
];

const screens: { section: string; parts: Part[] }[] = [
  {
    section: ".about",
    parts: [
      [".about-photo", "photo"],
      [".about-title", "type"],
      [".about-text > p", "type"],
      [".about-text > div", "color", "wide"],
      [".dock-tile", "color", "wide"],
      [".dock", "color", "phone"],
    ],
  },
  {
    section: ".history",
    parts: [
      ["h3", "type"],
      [".history-folder", "color"],
      [".history-row", "type"],
      [".history-photography", "photo", "phone"],
    ],
  },
  {
    section: "#project",
    parts: [
      ["h2", "type"],
      ["[role=group] button", "layout", "wide"],
      ["[role=group]", "layout", "phone"],
      [".rack-slot", "photo"],
      [".shelf-title", "type"],
      [".shelf-title ~ *", "layout"],
    ],
  },
  {
    section: "#gallery",
    parts: [
      [".gallery-heading", "type"],
      [".folder", "photo"],
    ],
  },
  {
    section: "#contact",
    parts: [
      [".postcard-title", "type"],
      [".postcard-title ~ p", "type"],
      [".postcard-button", "color"],
      [".postmark", "layout"],
      [".stamp", "photo"],
      [".address-line", "layout"],
      [".postcard-signature", "type", "wide"],
    ],
  },
];

export type Layers = { sheets: HTMLElement; copies: HTMLElement; cursors: HTMLElement };
type Point = { x: number; y: number };

const all = <T extends HTMLElement>(root: ParentNode, selector: string) => [...root.querySelectorAll<T>(selector)];
const isWide = () => window.matchMedia("(width >= 48rem)").matches;

/** Scattered but repeatable, from 0 to 1. */
const scatter = (seed: number) => {
  const value = Math.sin((seed + 1) * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

/** Copies a section as it looks once its entrance has played, without the parts nobody sees at this size. */
function copyOf(section: HTMLElement) {
  const copy = section.cloneNode(true) as HTMLElement;
  for (const element of [copy, ...all(copy, "[id]")]) element.removeAttribute("id");

  const rack = section.querySelector(".rack");
  if (rack) {
    const inView = [...rack.children]
      .map((slot, index) => ({ index, box: slot.getBoundingClientRect() }))
      .filter(({ box }) => box.right > 0 && box.left < window.innerWidth)
      .sort((a, b) => a.box.left - b.box.left);
    const slots = all(copy, ".rack-slot");
    const copiedRack = copy.querySelector(".rack");
    copiedRack?.removeAttribute("data-loop");
    copiedRack?.replaceChildren(...inView.map(({ index }) => slots[index]));
  }
  for (const element of all(copy, ".folder")) {
    element.style.transform = "none";
    element.style.opacity = "1";
  }
  for (const element of all(copy, ".selected")) element.dataset.seen = "";
  for (const element of all(copy, ".rack-slot:not([data-open]) .tape-cover, .folder-photo, .section-cursor")) {
    element.remove();
  }
  for (const image of all<HTMLImageElement>(copy, "img")) image.loading = "eager";
  return copy;
}

/** Lays all screens out on the canvas and works out how far the camera stands back to see them. */
export function layOut({ sheets, copies }: Layers) {
  const header = document.querySelector("header")!;
  const home = document.getElementById("home")!;
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const gap = width * 0.1;
  const names = ["Home", "About", "History", "Project", "Gallery", "Contact"];
  const originals = screens.map(({ section }) => document.querySelector<HTMLElement>(section)!);
  const sections = originals.map(copyOf);
  const heights = [header.offsetHeight + home.offsetHeight, ...originals.map((section) => section.offsetHeight)];
  const rowHeight = Math.max(...heights.slice(0, 3));
  const wholeWidth = width * 3 + gap * 2;
  const wholeHeight = rowHeight + gap + Math.max(...heights.slice(3));
  const scale = Math.min((width * 0.86) / wholeWidth, (height * 0.76) / wholeHeight);

  heights.forEach((sheetHeight, index) => {
    const left = (index % 3) * (width + gap);
    const top = index < 3 ? 0 : rowHeight + gap;
    const sheet = document.createElement("div");
    sheet.className = "swarm-sheet";
    sheet.dataset.name = names[index];
    sheet.style.cssText = `left:${left}px;top:${top}px;width:${width}px;height:${sheetHeight}px`;
    sheets.append(sheet);
    if (index === 0) return;

    const section = sections[index - 1];
    sheet.style.background = getComputedStyle(originals[index - 1]).backgroundColor;
    section.classList.add("swarm-copy");
    section.style.cssText += `left:${left}px;top:${top}px;width:${width}px;min-height:${sheetHeight}px`;
    copies.append(section);
  });

  return {
    sections,
    scale,
    x: (width - wholeWidth * scale) / 2,
    y: (height - wholeHeight * scale) / 2,
    /** Resolves when the pictures and letters on the canvas can be shown. */
    ready: Promise.all([
      document.fonts.ready,
      ...[...all<HTMLImageElement>(copies, "img"), ...all<HTMLImageElement>(home, "img")].map((image) =>
        image.decode().catch(() => undefined),
      ),
    ]),
  };
}

/** Plays the whole opening. Cancelling the returned animations leaves the finished page. */
export function play({ sheets, copies, cursors }: Layers, camera: ReturnType<typeof layOut>) {
  const animations: Animation[] = [];
  const wide = isWide();
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const total = BUILD + REST + DIVE;
  const { scale } = camera;

  const animate = (element: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
    const animation = element.animate(frames, { fill: "both", ...options });
    animations.push(animation);
    return animation;
  };
  const onScreen = (point: Point): Point => ({ x: point.x * scale + camera.x, y: point.y * scale + camera.y });

  // Every part, where it belongs on the canvas and where it lies before a cursor picks it up.
  const collect = (root: ParentNode, parts: Part[]) =>
    parts
      .filter(([, , only]) => !only || (only === "wide") === wide)
      .flatMap(([selector, role]) => all(root, selector).map((element) => ({ element, role })));
  const parts = [
    ...collect(document, homeParts),
    ...camera.sections.flatMap((section, index) => collect(section, screens[index].parts)),
  ]
    .map(({ element, role }, index) => {
      const box = element.getBoundingClientRect();
      const longest = Math.max(box.width, box.height) * scale;
      return {
        element,
        role,
        turnToMove: scatter(index + 1300),
        visible: box.width > 0 && box.height > 0,
        home: onScreen({ x: box.left + box.width / 2, y: box.top + box.height / 2 }),
        away: { x: width * (0.05 + 0.9 * scatter(index)), y: height * (0.07 + 0.84 * scatter(index + 500)) },
        size: Math.min(1, (wide ? 165 : 70) / longest),
        turn: (scatter(index + 900) - 0.5) * 50,
      };
    })
    .filter((part) => part.visible)
    // Mixed, so every screen fills up at the same time.
    .sort((a, b) => a.turnToMove - b.turnToMove);

  // Hand the parts out. Within a role, whoever is free first takes the next one.
  type Leg = { part: (typeof parts)[number]; reach: number; grab: number; drop: number };
  const crew = all(cursors, "[data-role]")
    .filter((_, index) => wide || index < 12)
    .map((element, index) => {
      const from = entrance(scatter(index + 77));
      const start = scatter(index + 40) * 450;
      return { element, role: element.dataset.role, from, start, at: from, free: start, legs: [] as Leg[] };
    });
  function entrance(turn: number): Point {
    const angle = turn * Math.PI * 2;
    return { x: width * (0.5 + 0.72 * Math.cos(angle)), y: height * (0.5 + 0.72 * Math.sin(angle)) };
  }
  for (const part of parts) {
    const cursor = crew.filter(({ role }) => role === part.role).sort((a, b) => a.free - b.free)[0];
    const distance = (from: Point, to: Point) => Math.hypot(from.x - to.x, from.y - to.y) / Math.hypot(width, height);
    const reach = cursor.free + 160 + 500 * distance(cursor.at, part.away);
    const grab = reach + 50;
    const drop = grab + 240 + 620 * distance(part.away, part.home);
    cursor.legs.push({ part, reach, grab, drop });
    cursor.free = drop + 50;
    cursor.at = part.home;
  }
  // The slowest cursor sets the pace, so the build always takes the same time.
  const pace = BUILD / Math.max(...crew.map(({ free }) => free));
  const moment = (time: number) => Math.min(1, (time * pace) / total);

  crew.forEach(({ element, from, start, legs, role }, index) => {
    const at = ({ x, y }: Point) => `translate(${x}px, ${y}px)`;
    const last = legs.at(-1)?.part.home ?? from;
    const frames: Keyframe[] = [
      { offset: 0, transform: at(from), opacity: 1 },
      { offset: moment(start), transform: at(from), easing: "ease-out" },
    ];
    for (const { part, reach, grab, drop } of legs) {
      frames.push({ offset: moment(reach), transform: at(part.away) });
      frames.push({ offset: moment(grab), transform: at(part.away), easing: "ease-in-out" });
      frames.push({ offset: moment(drop), transform: at(part.home), easing: "ease-in-out" });

      const lift = `${(part.away.x - part.home.x) / scale}px ${(part.away.y - part.home.y) / scale}px`;
      const lying = { translate: lift, rotate: `${part.turn}deg`, scale: String(part.size) };
      const placed = { translate: "0px 0px", rotate: "0deg", scale: "1" };
      animate(
        part.element,
        [
          { offset: 0, ...lying },
          { offset: moment(grab), ...lying, easing: "ease-in-out" },
          { offset: moment(drop), ...placed },
          { offset: 1, ...placed },
        ],
        { duration: total },
      );
    }

    // Two cursors stay on Home, on the very spot of the ones that live there. The rest scatter.
    const isFirst = crew.findIndex((other) => other.role === role) === index;
    const resident = isFirst && (role === "type" || role === "photo") && document.querySelector(`.hero-${role}-cursor`);
    const angle = Math.atan2(last.y - height / 2, last.x - width / 2);
    const out = { x: width * (0.5 + 0.85 * Math.cos(angle)), y: height * (0.5 + 0.85 * Math.sin(angle)) };
    frames.push({ offset: (BUILD + REST * 0.5) / total, transform: at(last), easing: "ease-in-out" });
    if (resident) {
      const box = resident.getBoundingClientRect();
      frames.push({ offset: 1, transform: at({ x: box.left, y: box.top }), opacity: 1 });
    } else {
      frames.push({ offset: (BUILD + REST + DIVE * 0.7) / total, transform: at(out) });
      frames.push({ offset: 1, transform: at(out), opacity: 1 });
    }
    animate(element, frames, { duration: total });
  });

  // One camera for the real Home and the copies: each turns around the top left corner of the screen.
  const lens = [
    { transform: `translate(${camera.x}px, ${camera.y}px) scale(${scale})` },
    { transform: "translate(0px, 0px) scale(1)" },
  ];
  const header = document.querySelector<HTMLElement>("header")!;
  const home = document.getElementById("home")!;
  home.style.transformOrigin = `0 ${-header.offsetHeight}px`;
  const dives = [header, home, sheets, copies].map((element) =>
    animate(element, lens, { duration: DIVE, delay: BUILD + REST, easing: "cubic-bezier(0.7, 0, 0.2, 1)" }),
  );
  sheets.style.setProperty("--scale", String(scale));

  return { animations, finished: dives[0].finished };
}
