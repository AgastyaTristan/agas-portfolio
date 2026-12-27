import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { ProjectShelf } from "@/components/project-shelf";
import { SectionCursor } from "@/components/section-cursor";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <section id="project" aria-labelledby="project-title" className="project py-14 md:py-7">
        <ProjectShelf
          heading={
            <h2 id="project-title" className="relative w-fit text-heading-small md:text-[5rem]">
              Projects
              {/* Lifted on wide screens, where the first cover stands right below. */}
              <span className="absolute inset-0 md:-translate-y-1/3">
                <SectionCursor label="layout" tone="kombi" />
              </span>
            </h2>
          }
        />
      </section>
      <Gallery />
      <Contact />
    </>
  );
}
