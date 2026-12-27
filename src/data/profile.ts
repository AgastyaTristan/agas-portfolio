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
} as const;

export const contacts = {
  email: { label: "Email", value: "agastya1203@gmail.com", href: "mailto:agastya1203@gmail.com" },
  instagram: { label: "Instagram", value: "@a.n.agastya", href: "https://www.instagram.com/a.n.agastya/" },
  linkedin: { label: "LinkedIn", value: "in/agasss", href: "https://www.linkedin.com/in/agasss/" },
  whatsapp: { label: "WhatsApp", value: "0857 1984 6846", href: "https://wa.me/6285719846846" },
} as const satisfies Record<string, Contact>;
