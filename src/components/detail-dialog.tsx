"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { photos } from "@/data/photos";
import { projects } from "@/data/projects";
import { detailSlug, leaveDetail, replaceDetail } from "./detail-address";
import { PhotoDetail } from "./photo-detail";
import { ProjectDetail } from "./project-detail";

const neighbours = <T,>(list: T[], index: number) => ({
  item: list[index],
  previous: list[(index - 1 + list.length) % list.length],
  next: list[(index + 1) % list.length],
});

function findDetail(slug: string | null) {
  const project = projects.findIndex((item) => item.slug === slug);
  if (project >= 0) return { type: "project" as const, ...neighbours(projects, project) };
  const photo = photos.findIndex((item) => item.slug === slug);
  if (photo >= 0) return { type: "photo" as const, ...neighbours(photos, photo) };
  return null;
}

/** One dialog for every project and photo. The address decides what it shows. */
export function DetailDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);
  const slug = detailSlug(useSearchParams());
  const detail = findDetail(slug);

  // Keep the last content on screen while the dialog fades out.
  const [shown, setShown] = useState(detail);
  if (detail && detail.item.slug !== shown?.item.slug) setShown(detail);

  const open = detail !== null;
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  useEffect(() => {
    dialog.current?.querySelectorAll("[data-scroller]").forEach((element) => element.scrollTo(0, 0));
    dialog.current?.scrollTo(0, 0);
  }, [slug]);

  const close = () => dialog.current?.close();
  const step = {
    onClose: close,
    onPrevious: () => shown && replaceDetail(shown.previous.slug),
    onNext: () => shown && replaceDetail(shown.next.slug),
  };

  return (
    <dialog
      ref={dialog}
      aria-label={shown?.item.title}
      data-type={shown?.type}
      className="detail"
      onClose={leaveDetail}
      onPointerDown={(event) => {
        pressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedOutside.current && event.target === event.currentTarget) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step.onPrevious();
        if (event.key === "ArrowRight") step.onNext();
      }}
    >
      {shown?.type === "project" && (
        <ProjectDetail project={shown.item} previous={shown.previous} next={shown.next} {...step} />
      )}
      {shown?.type === "photo" && (
        <PhotoDetail photo={shown.item} previous={shown.previous} next={shown.next} {...step} />
      )}
      <p aria-live="polite" className="sr-only">
        {shown?.item.title}
      </p>
    </dialog>
  );
}
