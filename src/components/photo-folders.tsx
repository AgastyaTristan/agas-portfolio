"use client";

import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { photos } from "@/data/photos";
import { DetailLink } from "./detail-link";
import { folderColor } from "./folder-colors";

const row = { waiting: {}, filed: { transition: { staggerChildren: 0.12 } } };
const folder = {
  waiting: { x: "60vw", opacity: 0 },
  filed: { x: 0, opacity: 1, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] as const } },
};

/** Closed folders. Hover, focus or a first tap opens one, the next click opens its pop-up. */
export function PhotoFolders() {
  const [open, setOpen] = useState<string | null>(null);
  const touched = useRef(false);

  return (
    <MotionConfig reducedMotion="user">
      <motion.ul
        aria-label="Photos"
        className="folders"
        style={{ "--count": photos.length } as never}
        variants={row}
        initial="waiting"
        whileInView="filed"
        viewport={{ once: true, amount: 0.25 }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setOpen(null);
        }}
      >
        {photos.map((photo, index) => (
          <motion.li
            key={photo.slug}
            variants={folder}
            data-open={open === photo.slug || undefined}
            className="folder"
            style={{ "--folder": folderColor(index), "--order": index } as never}
          >
            <DetailLink
              slug={photo.slug}
              aria-label={`${photo.title}, ${photo.year}`}
              className="folder-link"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setOpen(photo.slug);
              }}
              onPointerDown={(event) => {
                touched.current = event.pointerType !== "mouse";
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setOpen(photo.slug);
              }}
              onClick={(event) => {
                if (!touched.current) return;
                touched.current = false;
                if (open === photo.slug) return;
                event.preventDefault();
                setOpen(photo.slug);
              }}
            >
              <span className="wear opacity-35" />
              <span className="folder-window">
                <Image
                  src={photo.image.src}
                  alt=""
                  width={photo.image.width}
                  height={photo.image.height}
                  sizes="(width < 48rem) 100vw, 45vw"
                  className="folder-photo"
                />
              </span>
              <span className="folder-title">{photo.title}</span>
              <span className="folder-tab">
                <span className="folder-tab-text">
                  <span className="folder-tab-title">{photo.title} </span>
                  {photo.year}
                </span>
              </span>
            </DetailLink>
          </motion.li>
        ))}
      </motion.ul>
    </MotionConfig>
  );
}
