import type { ImageAsset } from "./image";

export type HistoryItem = { period: string; role: string; place: string };

export const teams: HistoryItem[] = [
  { period: "Jun 2026 to now", role: "Staff, internal division", place: "KSEP ITB" },
  { period: "May 2026 to now", role: "Web developer explorer", place: "Google Developer Groups on Campus ITB" },
  { period: "Jan to Jul 2026", role: "Head of publication, documentation and design", place: "IMPACT 6.0" },
  { period: "Jan to Jul 2026", role: "Documentation staff", place: "OGG FITB ITB 2026" },
  { period: "Nov 2025 to May 2026", role: "Website and IT staff", place: "TEDxITB" },
  { period: "Feb to Apr 2026", role: "Website and IT staff", place: "Parade Wisuda April ITB 2026" },
  { period: "Oct 2025 to Feb 2026", role: "Documentation staff", place: "Aku Masuk ITB 2026" },
  { period: "Aug to Oct 2025", role: "Documentation staff", place: "Parade Wisuda Oktober ITB 2025" },
];

export const studies: HistoryItem[] = [
  { period: "Jul 2025 to now", role: "Information Systems and Technology", place: "Institut Teknologi Bandung" },
  { period: "Sep 2022 to Apr 2023", role: "Full stack web development", place: "Binar Academy" },
  { period: "2022 to 2025", role: "Science", place: "SMA Suluh Jakarta" },
];

export const photography: { title: string; text: string[]; items: HistoryItem[]; image: ImageAsset } = {
  title: "Photos came first",
  text: [
    "In high school I started the photography club and shot events and portraits as a freelancer.",
    "At ITB I led publication, documentation and design for IMPACT 6.0 and made its teaser myself, from concept through editing. I've also shot and helped plan the teasers for Parade Wisuda Oktober 2025, Aku Masuk ITB 2026 and OGG FITB 2026.",
  ],
  items: [
    { period: "Jun 2023 to Dec 2024", role: "Freelance event photographer", place: "Jakarta" },
    { period: "Aug 2023 to Aug 2024", role: "Founder and president, photography club", place: "SMA Suluh Jakarta" },
    { period: "Oct 2022 to Aug 2023", role: "Freelance portrait photographer", place: "Jakarta" },
  ],
  image: {
    src: "/images/agas-cafe.webp",
    width: 1600,
    height: 2844,
    alt: "Agastya sits on a leather bench in a cafe with green walls and shelves of books.",
  },
};
