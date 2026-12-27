"use client";

import { useEffect, useRef } from "react";
import { sections, type SectionId } from "@/data/sections";
import { Wordmark } from "./wordmark";

export function MobileMenu({ active }: { active: SectionId }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  // The menu has no close button on desktop, so it must not stay open there.
  useEffect(() => {
    const desktop = window.matchMedia("(width >= 48rem)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="-mr-1.5 flex size-11 flex-col items-center justify-center gap-[5px]"
      >
        <span className="h-1 w-8 bg-bone" />
        <span className="h-1 w-8 bg-bone" />
        <span className="h-1 w-8 bg-bone" />
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night text-bone"
      >
        <div className="flex h-(--navbar) items-center justify-between px-5">
          <Wordmark name="mark" className="w-[71px]" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="-mr-2 flex size-11 items-center justify-center"
          >
            <svg aria-hidden="true" viewBox="0 0 7 7" className="size-7" shapeRendering="crispEdges">
              <path
                fill="currentColor"
                d="M0 0h1v1h1v1h1v1h1v-1h1v-1h1v-1h1v1h-1v1h-1v1h-1v1h1v1h1v1h1v1h-1v-1h-1v-1h-1v-1h-1v1h-1v1h-1v1h-1v-1h1v-1h1v-1h1v-1h-1v-1h-1v-1h-1z"
              />
            </svg>
          </button>
        </div>
        <nav aria-label="Main" className="px-5 py-14">
          <ul className="flex flex-col items-start gap-6.5">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={close}
                  aria-current={active === id ? "location" : undefined}
                  className="block px-2 font-display text-heading aria-[current]:bg-kombi aria-[current]:text-night"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
