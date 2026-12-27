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
      <section id="project" aria-labelledby="project-title" className="py-14 md:pt-11">
        <ProjectShelf
          heading={
            <h2 id="project-title" className="relative w-fit text-heading-small md:text-heading">
              Projects
              <SectionCursor label="layout" tone="kombi" />
            </h2>
          }
        />
      </section>
      <Gallery />
      <Contact />
    </>
  );
}
