"use client";

import Image from "next/image";
import { useState } from "react";
import { photography, studies, teams } from "@/data/history";
import { ButtonLink } from "./button-link";

const folders = [
  { name: "Student teams", items: teams, color: "var(--color-mango)" },
  { name: "Study", items: studies, color: "var(--color-kombi)" },
  { name: "Photography", items: photography.items, color: "var(--color-kecak)" },
];

/** Rows a phone shows before "See all". */
const firstRows = 3;

export function History() {
  const [active, setActive] = useState(folders[0]);
  const [showAll, setShowAll] = useState(false);
  const isPhotography = active.items === photography.items;

  return (
    <div className="history">
      <h3 className="text-line md:text-heading-small">Where I&apos;ve been</h3>

      <div className="history-body">
        <div role="group" aria-label="Folders" className="history-folders">
          {folders.map((folder) => (
            <button
              key={folder.name}
              type="button"
              aria-pressed={folder === active}
              onClick={() => {
                setActive(folder);
                setShowAll(false);
              }}
              style={{ "--folder": folder.color } as React.CSSProperties}
              className="history-folder"
            >
              <FolderIcon />
              {folder.name}
            </button>
          ))}
        </div>

        <div
          className="history-window"
          data-photography={isPhotography || undefined}
          style={{ "--folder": active.color } as React.CSSProperties}
        >
          <div className="history-bar">
            <p className="font-display text-line-small">{active.name}</p>
            {!isPhotography && <p className="text-label font-semibold">{active.items.length} items</p>}
          </div>

          <ul key={active.name} aria-label={active.name} data-all={showAll || undefined} className="history-rows">
            {active.items.map((item) => (
              <li key={item.place + item.period} className="history-row">
                <span className="history-period">{item.period}</span>
                <span className="history-role">{item.role}</span>
                <span className="history-place">{item.place}</span>
              </li>
            ))}
          </ul>
          {active.items.length > firstRows && !showAll && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="mt-2 py-2 text-label font-semibold underline underline-offset-4 md:hidden"
            >
              See all {active.items.length}
            </button>
          )}

          <div className="history-photography">
            <div className="history-photo">
              <Image
                src={photography.image.src}
                alt={photography.image.alt}
                fill
                sizes="(width < 48rem) 100vw, 34rem"
                className="object-cover object-[50%_72%]"
              />
            </div>
            <div className="history-story">
              <h4 className="font-display text-line">{photography.title}</h4>
              <p className="mt-4 md:mt-7 md:text-lead md:font-medium">{photography.text[0]}</p>
              <p className="mt-4 md:mt-7">{photography.text[1]}</p>
              <div className="mt-7 md:mt-9">
                <ButtonLink href="#gallery" variant="outline">
                  Open the gallery
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FolderIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 35" shapeRendering="crispEdges" className="w-full">
      <path
        d="M1 0h16v1h2v1h2v2h26v2h1v28h-1v1h-46v-1h-1v-33h1z"
        style={{ fill: "color-mix(in srgb, var(--folder), var(--color-night) 45%)" }}
      />
      <path d="M1 8h46v1h1v25h-1v1h-46v-1h-1v-25h1z" fill="var(--folder)" />
      <path d="M1 9h46v1h-46z" className="fill-bone" />
    </svg>
  );
}
