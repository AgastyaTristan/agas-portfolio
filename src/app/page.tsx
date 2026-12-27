import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { ProjectShelf } from "@/components/project-shelf";
import { SectionCursor } from "@/components/section-cursor";

const heading = "relative w-fit text-heading-small md:text-heading";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="about" aria-labelledby="about-title" className="min-h-svh bg-hill px-5 py-14 md:px-15 md:py-20">
        <h2 id="about-title" className={heading}>
          about me
          <SectionCursor label="type" tone="mango" />
        </h2>
      </section>
      <section id="project" aria-labelledby="project-title" className="py-14 md:pt-11">
        <ProjectShelf
          heading={
            <h2 id="project-title" className={heading}>
              Projects
              <SectionCursor label="layout" tone="kombi" />
            </h2>
          }
        />
      </section>
      <Gallery />
      <section id="contact" aria-labelledby="contact-title" className="min-h-svh px-5 py-14 md:px-15">
        <h2 id="contact-title" className={heading}>
          Say hi
          <SectionCursor label="color" tone="kecak" />
        </h2>
      </section>
    </>
  );
}
