import type { tapeFonts } from "@/components/tape-fonts";
import type { ProjectKind } from "./projects";

/** How the tape of a project looks. Sizes are pixels on a tape 442 pixels tall. */
export type Tape = {
  paper: string;
  ink: string;
  band: string;
  font: keyof typeof tapeFonts;
  spineSize: number;
  coverSize: number;
};

const tapes: Record<string, Tape> = {
  cerberus: { paper: "#1f2a4a", ink: "#e3c65b", band: "#c8705f", font: "anton", spineSize: 39, coverSize: 61 },
  tedxitb: { paper: "#ebe3d5", ink: "#9e4436", band: "#e0a56b", font: "rubikMono", spineSize: 30, coverSize: 46 },
  "parade-wisuda": { paper: "#2f625c", ink: "#ebe3d5", band: "#abcbb5", font: "abril", spineSize: 40, coverSize: 58 },
  "nangor-blast": { paper: "#221b2a", ink: "#e09a5e", band: "#e6daae", font: "jersey", spineSize: 61, coverSize: 72 },
  "kotak-nusantara": { paper: "#4a3a6b", ink: "#e3bc74", band: "#b597cc", font: "lobster", spineSize: 41, coverSize: 58 },
  "dsc-logika-ui": { paper: "#ddb36c", ink: "#1a1720", band: "#c8705f", font: "silkscreen", spineSize: 28, coverSize: 42 },
  "luck-or-logic": { paper: "#1e444c", ink: "#7cc4a9", band: "#8db4c6", font: "bowlby", spineSize: 34, coverSize: 50 },
  impact: { paper: "#c8705f", ink: "#1a1720", band: "#5c2a2a", font: "anton", spineSize: 39, coverSize: 66 },
  "ogg-fitb": { paper: "#476b54", ink: "#ebe3d5", band: "#ddb36c", font: "rye", spineSize: 47, coverSize: 68 },
  "aku-masuk-itb": { paper: "#8db4c6", ink: "#1a1720", band: "#ebe3d5", font: "yellowtail", spineSize: 42, coverSize: 66 },
  "wisuda-oktober": { paper: "#6b3445", ink: "#e6c9aa", band: "#ddb36c", font: "unifraktur", spineSize: 44, coverSize: 64 },
};

/** A project without its own entry still gets a readable tape. */
const plainTapes: Record<ProjectKind, Tape> = {
  Web: { paper: "#1f2a4a", ink: "#ebe3d5", band: "#8db4c6", font: "jersey", spineSize: 48, coverSize: 72 },
  Game: { paper: "#4a3a6b", ink: "#ebe3d5", band: "#b597cc", font: "jersey", spineSize: 48, coverSize: 72 },
  Data: { paper: "#ddb36c", ink: "#1a1720", band: "#c8705f", font: "jersey", spineSize: 48, coverSize: 72 },
  Video: { paper: "#6b3445", ink: "#ebe3d5", band: "#ddb36c", font: "jersey", spineSize: 48, coverSize: 72 },
};

export const tapeFor = (project: { slug: string; kind: ProjectKind }) =>
  tapes[project.slug] ?? plainTapes[project.kind];
