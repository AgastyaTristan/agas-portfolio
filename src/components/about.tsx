import Image from "next/image";
import { portrait, profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { ButtonLink } from "./button-link";
import { History } from "./history";
import { SectionCursor } from "./section-cursor";
import { SelectedText } from "./selected-text";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="about">
        <div className="about-photo">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            sizes="19rem"
            className="about-cutout"
          />
        </div>

        <div className="about-text">
          <h2 id="about-title" className="about-title">
            <SelectedText>about me</SelectedText>
            <SectionCursor label="type" tone="mango" />
          </h2>
          <p className="mt-9 max-w-[47.5rem] text-lead font-medium md:mt-13">{profile.intro}</p>
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="mt-6 max-w-[43.75rem] md:mt-7">
              {paragraph}
            </p>
          ))}
          <div className="mt-8 hidden flex-wrap gap-5 md:flex">
            <ButtonLink href="#project">See the projects</ButtonLink>
            <ButtonLink href="#contact" variant="outline">
              Say hi
            </ButtonLink>
          </div>
        </div>

        <ul aria-label="Skills" className="dock">
          {skills.map((skill) => (
            <li key={skill.name} className="dock-tile">
              <Image src={skill.icon} alt="" width={40} height={40} unoptimized className="dock-icon" />
              <span className="dock-name">{skill.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <History />
    </section>
  );
}
