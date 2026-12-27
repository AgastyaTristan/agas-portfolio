import Image from "next/image";
import { photos, type Photo } from "@/data/photos";
import { CloseButton, DetailSteps, type StepHandlers } from "./detail-steps";
import { folderColor } from "./folder-colors";

type PhotoDetailProps = StepHandlers & { photo: Photo; previous: Photo; next: Photo };

export function PhotoDetail({ photo, previous, next, onClose, onPrevious, onNext }: PhotoDetailProps) {
  const facts = [
    ["Camera", photo.camera],
    ["Settings", photo.settings],
    ["Date", photo.date],
  ];
  const color = folderColor(photos.indexOf(photo));

  return (
    <div style={{ "--folder": color } as React.CSSProperties} className="photo-detail">
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 bg-(--folder) px-5 text-night md:hidden">
        <h2 className="text-line-small">{photo.title}</h2>
        <CloseButton onClose={onClose} />
      </header>

      <Image
        key={photo.slug}
        src={photo.image.src}
        alt={photo.image.alt}
        width={photo.image.width}
        height={photo.image.height}
        sizes="(width < 48rem) 100vw, 38rem"
        className="photo-detail-image"
      />

      <div data-scroller className="flex flex-col px-5 pt-7 pb-5 md:min-h-0 md:overflow-y-auto md:px-10 md:pt-6">
        <CloseButton onClose={onClose} className="hidden md:-mr-3 md:flex md:self-end" />
        <h2 className="hidden text-heading-small md:mt-5 md:block lg:text-heading">{photo.title}</h2>
        <p className="text-lead font-medium md:mt-8">{photo.story}</p>
        <dl className="mt-6 text-label font-semibold md:mt-14">
          {facts.map(([name, value]) => (
            <div
              key={name}
              className="grid grid-cols-[6.25rem_1fr] border-t border-dusk/40 py-3.5 md:grid-cols-[7.125rem_1fr] md:py-4.25"
            >
              <dt className="text-dusk">{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto pt-4">
          <DetailSteps previous={previous.title} next={next.title} onPrevious={onPrevious} onNext={onNext} />
        </div>
      </div>
    </div>
  );
}
