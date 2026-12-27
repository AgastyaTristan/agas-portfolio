import { contacts, profile } from "@/data/profile";
import { Wordmark } from "./wordmark";

const links = [
  contacts.instagram,
  contacts.linkedin,
  { label: "GitHub", href: profile.github },
  contacts.email,
];

export function Footer() {
  return (
    <footer className="bg-night px-5 pt-7.5 pb-8.5 md:px-12 md:pt-11 md:pb-10">
      <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3 md:items-center md:gap-4">
          <Wordmark name="agastya" className="w-[180px] md:w-[225px]" />
          <Wordmark name="tristan" className="w-[153px] md:w-[191px]" />
        </div>
        <ul className="flex gap-5 md:gap-7">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="block py-2 text-label font-semibold underline underline-offset-4 hover:text-mango"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 flex justify-between gap-8 text-small font-medium text-dusk md:mt-14">
        <p className="hidden md:block">
          Photos by Agastya Tristan. Skill icons from Devicon. Project screenshots belong to their teams.
        </p>
        <p className="shrink-0">© 2026 Agastya Tristan</p>
      </div>
    </footer>
  );
}
