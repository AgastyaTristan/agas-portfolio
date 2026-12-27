import Image from "next/image";
import type { Project } from "@/data/projects";
import { tapeFor } from "@/data/tapes";
import { PixelIcon } from "./pixel-icons";
import { TapeArt } from "./tape-art";
import { tapeFonts } from "./tape-fonts";

/** A VHS box with two printed sides: the spine and the front cover. Decoration only, the link names it. */
export function Tape({ project }: { project: Project }) {
  const tape = tapeFor(project);
  const font = tapeFonts[tape.font];
  const colors = { "--paper": tape.paper, "--ink": tape.ink, "--band": tape.band } as React.CSSProperties;

  return (
    <span aria-hidden="true" className="block h-full" style={colors}>
      <Cassette />
      <span className="tape-box">
      <span className="tape-spine">
        <span className="tape-thumb">
          {project.cover ? (
            <Image src={project.cover.src} alt="" fill sizes="96px" className="object-cover" />
          ) : project.kind === "Video" ? (
            <span className="tape-play">
              <PixelIcon name="play" className="w-4/5" />
            </span>
          ) : (
            <PixelIcon name="chart" className="size-full" />
          )}
        </span>
        <span className={`tape-title ${font}`} style={{ fontSize: `calc(${tape.spineSize} * var(--px))` }}>
          {project.shortTitle}
        </span>
        <span className="tape-meta">
          {project.kind}
          <br />
          {project.year}
        </span>
        <span className="wear" />
      </span>

      <span className="tape-cover">
        <span
          className={`tape-cover-title ${font}`}
          style={{ fontSize: `calc(${tape.coverSize} * var(--px))` }}
        >
          {project.shortTitle}
        </span>
        <span className="tape-cover-image">
          {project.cover ? (
            <Image src={project.cover.src} alt="" fill sizes="20rem" className="object-cover" />
          ) : (
            <TapeArt project={project} iconOnly />
          )}
        </span>
        <span className="tape-cover-meta">
          {project.kind} {project.year}
          <br />
          {project.role}
        </span>
        <span className="wear" />
      </span>
      </span>
    </span>
  );
}

/** Slides out from behind the cover once the box has turned. */
function Cassette() {
  return (
    <svg viewBox="0 0 265 439" className="cassette">
      <path fill="#3d3654" stroke="#736694" strokeWidth="2" d="M1 1h263v437H1z" />
      <path fill="#0e0b14" d="M31 41h204v357H31z" />
      <path className="fill-kecak" d="M47 153h171v133H47z" />
      <g className="fill-bone">
        <circle cx="132.5" cy="103.5" r="32.5" />
        <circle cx="132.5" cy="344.5" r="32.5" />
        <path d="M57 180h151v4H57zM57 210h151v4H57zM57 241h102v4H57z" />
      </g>
      <g fill="#0e0b14">
        <circle cx="132.5" cy="103.5" r="13.5" />
        <circle cx="132.5" cy="344.5" r="13.5" />
      </g>
    </svg>
  );
}
