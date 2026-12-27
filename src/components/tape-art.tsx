import type { Project } from "@/data/projects";
import { tapeFor } from "@/data/tapes";
import { PixelIcon } from "./pixel-icons";
import { tapeFonts } from "./tape-fonts";

/** Stands in for a screenshot when a project has no still image. */
export function TapeArt({ project, iconOnly = false }: { project: Project; iconOnly?: boolean }) {
  const tape = tapeFor(project);
  const colors = iconOnly
    ? { background: tape.band, color: tape.paper }
    : { background: tape.paper, color: tape.ink };

  return (
    <span className="tape-art absolute inset-0 flex flex-col items-center justify-center" style={colors}>
      <PixelIcon name={project.kind === "Video" ? "play" : "chart"} className={iconOnly ? "w-[32cqw]" : "w-[20cqw]"} />
      {!iconOnly && (
        <>
          <span
            className={`mt-[4cqw] text-center leading-none ${tapeFonts[tape.font]}`}
            style={{ fontSize: `${tape.coverSize / 5.4}cqw` }}
          >
            {project.shortTitle}
          </span>
          <span className="wear" />
        </>
      )}
    </span>
  );
}
