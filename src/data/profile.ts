import type { ImageAsset } from "./image";

export type Contact = {
  label: string;
  /** Shown on the page, and what the copy button copies. */
  value: string;
  href: string;
};

export const profile = {
  name: "Agastya Tristan",
  tagline: "Web developer and photographer, studying at ITB in Bandung.",
  github: "https://github.com/AgastyaTristan",
  intro:
    "I'm Agastya, Agas for short. I study Information Systems and Technology at Institut Teknologi Bandung, and I've been here since 2025.",
  bio: [
    "Most of what I ship is web work for student teams: the Cerberus Racing Team site, the TEDxITB 9.0 app and the portal for ITB's April 2026 graduation parade. I've also built a Java game with my OOP class team and trained models for a data science competition run by Universitas Indonesia.",
    "I'm also on the web track at Google Developer Groups on Campus ITB, and in the internal division of KSEP ITB.",
  ],
  invitation: "For a website, a shoot, or a teaser that needs a second pair of hands. Email is the fastest.",
} as const;

export const heroPhoto: ImageAsset = {
  src: "/images/hero.webp",
  width: 2400,
  height: 1350,
  alt: "A painted camper van parked under palm trees at dusk, with mountains behind it.",
};

export const portrait: ImageAsset = {
  src: "/images/agas-cutout.webp",
  width: 638,
  height: 1749,
  alt: "Agastya standing with both hands in the pockets of a dark teal jacket.",
};

export const contacts = {
  email: { label: "Email", value: "agastya1203@gmail.com", href: "mailto:agastya1203@gmail.com" },
  instagram: { label: "Instagram", value: "@a.n.agastya", href: "https://www.instagram.com/a.n.agastya/" },
  linkedin: { label: "LinkedIn", value: "in/agasss", href: "https://www.linkedin.com/in/agasss/" },
  whatsapp: { label: "WhatsApp", value: "0857 1984 6846", href: "https://wa.me/6285719846846" },
} as const satisfies Record<string, Contact>;
