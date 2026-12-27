import { Hero } from "@/components/hero";

const heading = "text-heading-small md:text-heading";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="about" aria-labelledby="about-title" className="min-h-svh bg-hill px-5 py-14 md:px-15 md:py-20">
        <h2 id="about-title" className={heading}>about me</h2>
      </section>
      <section id="project" aria-labelledby="project-title" className="min-h-svh px-5 py-14 md:px-15">
        <h2 id="project-title" className={heading}>Projects</h2>
      </section>
      <section id="gallery" aria-labelledby="gallery-title" className="min-h-svh bg-hill px-5 py-14 md:px-15">
        <h2 id="gallery-title" className={heading}>Gallery</h2>
      </section>
      <section id="contact" aria-labelledby="contact-title" className="min-h-svh px-5 py-14 md:px-15">
        <h2 id="contact-title" className={heading}>Say hi</h2>
      </section>
    </>
  );
}
