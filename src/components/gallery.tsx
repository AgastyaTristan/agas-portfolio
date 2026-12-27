import { photos } from "@/data/photos";
import { PhotoFolders } from "./photo-folders";
import { SectionCursor } from "./section-cursor";

const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const inWords = (count: number) => words[count] ?? String(count);

const years = photos.map((photo) => photo.year);
const cameras = new Set(photos.map((photo) => photo.camera)).size;
const summary = `${inWords(photos.length)} photos, ${inWords(cameras).toLowerCase()} cameras, ${Math.min(...years)} to ${Math.max(...years)}`;

export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="gallery">
      <div className="gallery-side">
        <h2 id="gallery-title" className="gallery-heading">
          <span className="gallery-heading-text">Gallery</span>
          <span className="gallery-heading-cursor">
            <SectionCursor label="photo" tone="bone" />
          </span>
        </h2>
        <p className="gallery-summary">{summary}</p>
      </div>
      <PhotoFolders />
    </section>
  );
}
