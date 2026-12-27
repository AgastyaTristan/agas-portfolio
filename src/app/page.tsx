import { profile } from "@/data/profile";

const heading = "text-heading-small md:text-heading";

export default function Home() {
  return (
    <>
      <section id="home" aria-labelledby="home-title" className="flex min-h-[calc(100svh-var(--navbar))] flex-col justify-end gap-6 px-5 py-12 md:px-12">
        <h1 id="home-title" className={heading}>{profile.name}</h1>
        <p className="max-w-[470px] font-display text-line-small md:text-line">{profile.tagline}</p>
      </section>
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
