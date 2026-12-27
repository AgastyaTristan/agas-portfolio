"use client";

import { openDetail } from "./detail-address";

type DetailLinkProps = Omit<React.ComponentProps<"a">, "href"> & { slug: string };

/** Opens the pop-up of a project or photo. It is a real link, so it can be copied or opened in a new tab. */
export function DetailLink({ slug, onClick, ...props }: DetailLinkProps) {
  return (
    <a
      {...props}
      href={`/?open=${slug}`}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openDetail(slug, event.currentTarget);
      }}
    />
  );
}
