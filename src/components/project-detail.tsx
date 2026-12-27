import Image from "next/image";
import type { Project } from "@/data/projects";
import { skills } from "@/data/skills";
import { ButtonLink } from "./button-link";
import { CloseButton, DetailSteps, type StepHandlers } from "./detail-steps";
import { TapeArt } from "./tape-art";

type ProjectDetailProps = StepHandlers & { project: Project; previous: Project; next: Project };

export function ProjectDetail({ project, previous, next, onClose, onPrevious, onNext }: ProjectDetailProps) {
  const facts = [
    ["Role", project.role],
    ["Year", project.year],
    ["Type", project.kind],
  ];

  return (
    <>
      <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between gap-4 bg-bone px-5 text-night md:h-13 md:pr-2">
        <h2 className="truncate text-line-small">{project.title}</h2>
        <CloseButton onClose={onClose} />
      </header>

      <div data-scroller className="grow md:min-h-0 md:overflow-y-auto">
        <div className="grid gap-x-8 md:px-7.5 md:pt-7.5 lg:grid-cols-[640fr_404fr]">
          <div className="relative aspect-16/10 overflow-hidden bg-night">
            {project.cover ? (
              <Image
                key={project.slug}
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                sizes="(width < 48rem) 100vw, 40rem"
                className="object-cover"
              />
            ) : (
              <TapeArt project={project} />
            )}
          </div>

          <div className="px-5 pt-7 md:px-0 lg:pt-0">
            <p className="font-display text-line text-balance">{project.summary}</p>
            {project.details && <p className="mt-4.5 md:mt-7">{project.details}</p>}
            <dl className="mt-10 grid grid-cols-[5rem_1fr] gap-y-3 text-label font-semibold md:mt-12">
              {facts.map(([name, value]) => (
                <div key={name} className="contents">
                  <dt className="text-dusk">{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={`px-5 pt-8.5 md:px-0 ${project.builtWith ? "" : "hidden lg:block"}`}>
            {project.builtWith && (
              <>
                <h3 className="font-body text-label font-semibold text-dusk">Built with</h3>
                <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-4 md:gap-x-9">
                  {project.builtWith.map((name) => (
                    <TechItem key={name} name={name} />
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="px-5 pt-8.5 md:px-0">
            <ButtonLink href={project.link.href} external>
              {project.link.label}
            </ButtonLink>
          </div>
        </div>
      </div>

      <footer className="px-5 pt-8 pb-5 md:mx-7.5 md:mt-7.5 md:border-t md:border-dusk/40 md:px-0 md:py-5">
        <DetailSteps
          previous={previous.shortTitle}
          next={next.shortTitle}
          plainOnPhone
          onPrevious={onPrevious}
          onNext={onNext}
        />
      </footer>
    </>
  );
}

function TechItem({ name }: { name: string }) {
  const skill = skills.find((item) => item.name === name);

  return (
    <li className="flex flex-col gap-2 text-small font-medium">
      {skill ? (
        <span className="flex size-13 items-center justify-center rounded-lg bg-bone">
          {/* eslint-disable-next-line @next/next/no-img-element -- a small local SVG needs no optimizer */}
          <img src={skill.icon} alt="" width={32} height={32} />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="flex h-13 items-center justify-center rounded-lg bg-bone px-3 font-display text-line-small text-night"
        >
          {name}
        </span>
      )}
      <span className={skill ? "" : "sr-only"}>{name}</span>
    </li>
  );
}
