import Image from "next/image";
import { heroPhoto, profile } from "@/data/profile";
import { AgentCursor } from "./agent-cursor";
import { ButtonLink } from "./button-link";
import { HomeIntro } from "./home-intro";
import { Marquee } from "./marquee";
import { Wordmark } from "./wordmark";

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-title">
      <div className="hero relative overflow-hidden">
        <div className="hero-photo">
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(width < 48rem) 250vw, 100vw"
            className="object-cover object-[53.6%_50%] md:object-[50%_75%]"
          />
          <div className="hero-shade absolute inset-x-0 top-0 -bottom-px" />
          <HomeIntro />
        </div>

        <h1 id="home-title" className="hero-name">
          <span className="sr-only">{profile.name}</span>
          <span className="hero-agastya">
            <Wordmark name="agastya" className="w-full" />
            <AgentCursor label="type" tone="mango" className="intro-type-cursor top-[80%]" />
          </span>
          <span className="hero-tristan">
            <Wordmark name="tristan" className="w-full" />
            <AgentCursor label="type" tone="mango" className="hero-type-cursor" />
          </span>
        </h1>

        <AgentCursor label="photo" tone="bone" className="hero-photo-cursor" />

        <div className="hero-foot flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <p className="max-w-[350px] font-display text-line-small md:max-w-[470px] md:text-line">
            {profile.tagline}
          </p>
          <div className="flex flex-wrap gap-3.5 md:gap-5">
            <ButtonLink href="#project">See the projects</ButtonLink>
            <ButtonLink href="#gallery" variant="outline">
              Open the gallery
            </ButtonLink>
          </div>
        </div>
      </div>
      <Marquee />
    </section>
  );
}
