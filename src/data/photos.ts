import type { ImageAsset } from "./image";

export type Photo = {
  slug: string;
  title: string;
  year: number;
  image: ImageAsset;
  story: string;
  camera: string;
  settings: string;
  date: string;
};

/** Add a photo here and it shows up in the gallery. */
export const photos: Photo[] = [
  {
    slug: "good-boy",
    title: "Good boy",
    year: 2024,
    image: {
      src: "/images/good-boy.webp",
      width: 1600,
      height: 2400,
      alt: "A man leans down to hold the face of a golden retriever on a busy street.",
    },
    story: "A man stops in the street and leans down to a golden retriever, who looks straight back up.",
    camera: "Sony A7 II, manual lens",
    settings: "1/640 s, ISO 200",
    date: "13 January 2024",
  },
  {
    slug: "red-horns",
    title: "Red horns",
    year: 2023,
    image: {
      src: "/images/red-horns.webp",
      width: 1600,
      height: 2400,
      alt: "A cosplayer with bright red hair and dark horns leans on a railing with one arm raised.",
    },
    story: "A cosplay portrait by a stair railing, with late afternoon light coming through the glass.",
    camera: "Sony A7 II, manual lens",
    settings: "1/160 s, ISO 80",
    date: "18 March 2023",
  },
  {
    slug: "kecak-at-dusk",
    title: "Kecak at dusk",
    year: 2023,
    image: {
      src: "/images/kecak-at-dusk.webp",
      width: 1600,
      height: 2844,
      alt: "A masked Kecak dancer stands above a circle of performers with raised hands, the sea behind them.",
    },
    story:
      "A Kecak performance by the sea, just after sunset. The chorus raises its hands around the masked dancer.",
    camera: "Sony A7 II, manual lens",
    settings: "1/160 s, ISO 1000",
    date: "27 December 2023",
  },
  {
    slug: "the-council",
    title: "The council",
    year: 2026,
    image: {
      src: "/images/the-council.webp",
      width: 1400,
      height: 2489,
      alt: "A herd of Barbary sheep rests under a large overhanging rock covered in moss.",
    },
    story: "A herd of Barbary sheep under a mossy rock, all of them looking like they are waiting for a verdict.",
    camera: "iPhone 15 Pro",
    settings: "f/2.8, 1/100 s, ISO 125",
    date: "1 January 2026",
  },
];
