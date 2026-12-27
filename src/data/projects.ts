import type { ImageAsset } from "./image";

export const projectKinds = ["Web", "Game", "Data", "Video"] as const;
export type ProjectKind = (typeof projectKinds)[number];

export type Project = {
  slug: string;
  title: string;
  /** Fits on the spine of a tape. */
  shortTitle: string;
  kind: ProjectKind;
  year: number;
  /** What Agastya did, not what the team did. */
  role: string;
  summary: string;
  details?: string;
  builtWith?: string[];
  link: { label: string; href: string };
  /** Video projects have no still yet, so their cover is type only. */
  cover?: ImageAsset;
};

const screenshot = { width: 1440, height: 900 };

export const projects: Project[] = [
  {
    slug: "cerberus",
    title: "Cerberus Racing Team ITB",
    shortTitle: "Cerberus Racing",
    kind: "Web",
    year: 2026,
    role: "Lead developer",
    summary: "The official site for ITB's student Formula SAE team.",
    details:
      "Designed in Figma, then rebuilt in Next.js. It has a 3D viewer for the CRT-02 car, an event gallery and a contact form.",
    builtWith: ["Next.js", "TypeScript", "Tailwind", "Three.js"],
    link: { label: "Visit cerberusracingitb.com", href: "https://cerberusracingitb.com/" },
    cover: {
      ...screenshot,
      src: "/images/project-cerberus.webp",
      alt: "Cerberus Racing Team home page with the headline Endless Innovation over a photo of the race car.",
    },
  },
  {
    slug: "tedxitb",
    title: "TEDxITB 9.0",
    shortTitle: "TEDxITB 9.0",
    kind: "Web",
    year: 2026,
    role: "Front end, About page and other sections",
    summary: "The site for the ninth TEDxITB, an independently organized TEDx event at ITB.",
    details: "I was one of the front end developers. I built the About page and several other sections.",
    builtWith: ["React", "TypeScript", "Tailwind"],
    link: { label: "Visit tedxitb.id", href: "https://www.tedxitb.id" },
    cover: {
      ...screenshot,
      src: "/images/project-tedx.webp",
      alt: "TEDxITB 9.0 home page with the theme Happiness Through Colors on an orange and purple background.",
    },
  },
  {
    slug: "parade-wisuda",
    title: "Parade Wisuda April 2026",
    shortTitle: "Parade Wisuda",
    kind: "Web",
    year: 2026,
    role: "Front end",
    summary: "The portal for ITB's April 2026 graduation parade.",
    builtWith: ["React", "TypeScript", "CSS"],
    link: { label: "Visit wispril2026.wisudaitb.id", href: "https://wispril2026.wisudaitb.id" },
    cover: {
      ...screenshot,
      src: "/images/project-wispril.webp",
      alt: "Parade Wisuda April 2026 home page with its bird logo between green ribbons.",
    },
  },
  {
    slug: "nangor-blast",
    title: "Nangor Blast",
    shortTitle: "Nangor Blast",
    kind: "Game",
    year: 2026,
    role: "Developer, team of four",
    summary: "A Bomberman-style game in Java, made for the object-oriented programming class.",
    details:
      "You cross the Black Fortress, blow up what blocks the way, beat five enemies and two bosses, and reach the exit within 300 seconds.",
    builtWith: ["Java", "Swing"],
    link: { label: "View the code", href: "https://github.com/nathanaellouis/TUBES-OOP-K1-Q" },
    cover: {
      src: "/images/project-nangor.webp",
      width: 640,
      height: 896,
      alt: "Nangor Blast map seen from above, with the three-headed boss, crates and a lit bomb.",
    },
  },
  {
    slug: "kotak-nusantara",
    title: "Kotak Nusantara",
    shortTitle: "Kotak Nusantara",
    kind: "Game",
    year: 2026,
    role: "Programmer",
    summary: "A story game about Indonesian culture, made for the civics class.",
    builtWith: ["Python", "Ren'Py"],
    link: { label: "Visit the game page", href: "https://fayzasy.github.io/KotakNusantara/" },
    cover: {
      ...screenshot,
      src: "/images/project-kotak.webp",
      alt: "Kotak Nusantara landing page with its bird mascot on a dark purple background.",
    },
  },
  {
    slug: "dsc-logika-ui",
    title: "DSC Logika UI 2026",
    shortTitle: "DSC Logika UI",
    kind: "Data",
    year: 2026,
    role: "Experiments and model training",
    summary: "Our team's entry for a data science competition run by Universitas Indonesia.",
    builtWith: ["Python"],
    link: { label: "View the code", href: "https://github.com/adyuta447/dsc-logika-ui-2026" },
  },
  {
    slug: "luck-or-logic",
    title: "Luck or Logic",
    shortTitle: "Luck or Logic",
    kind: "Web",
    year: 2025,
    role: "Front end, KSEP intern team",
    summary: "An event site made by the interns of KSEP ITB.",
    builtWith: ["HTML", "CSS", "JavaScript"],
    link: { label: "Visit the site", href: "https://luck-or-logic-deploy.vercel.app" },
    cover: {
      ...screenshot,
      src: "/images/project-luck.webp",
      alt: "Luck or Logic home page with a dice illustration on a teal background.",
    },
  },
  {
    slug: "impact",
    title: "IMPACT 6.0 teaser",
    shortTitle: "IMPACT 6.0",
    kind: "Video",
    year: 2026,
    role: "Concept, video and editing",
    summary: "The teaser for IMPACT 6.0. I made it from concept through editing.",
    link: { label: "Watch on Instagram", href: "https://www.instagram.com/reel/DZjwlJCpHXb/" },
  },
  {
    slug: "ogg-fitb",
    title: "OGG FITB 2026 teaser",
    shortTitle: "OGG FITB",
    kind: "Video",
    year: 2026,
    role: "Concept",
    summary: "The teaser for OGG FITB ITB 2026. I worked on the concept.",
    link: { label: "Watch on Instagram", href: "https://www.instagram.com/reel/DW0M2o0E1ue" },
  },
  {
    slug: "aku-masuk-itb",
    title: "Aku Masuk ITB 2026 teaser",
    shortTitle: "Aku Masuk ITB",
    kind: "Video",
    year: 2026,
    role: "Videographer and set decoration",
    summary: "The teaser for Aku Masuk ITB 2026. I was one of the videographers and helped plan the decoration.",
    link: { label: "Watch on Instagram", href: "https://www.instagram.com/reel/DSm6hFqEXYi" },
  },
  {
    slug: "wisuda-oktober",
    title: "Parade Wisuda Oktober 2025 teaser",
    shortTitle: "Wisuda Oktober",
    kind: "Video",
    year: 2025,
    role: "Ideas and videographer",
    summary: "The teaser for ITB's October 2025 graduation parade. I helped with the idea and filmed it.",
    link: { label: "Watch on Instagram", href: "https://www.instagram.com/reel/DQI7Py_ETEJ" },
  },
];
