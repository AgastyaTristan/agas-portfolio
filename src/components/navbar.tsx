"use client";

import { MotionConfig, motion } from "motion/react";
import { sections } from "@/data/sections";
import { MobileMenu } from "./mobile-menu";
import { useActiveSection } from "./use-active-section";
import { Wordmark } from "./wordmark";

export function Navbar() {
  const active = useActiveSection();

  return (
    <header className="sticky top-0 z-50 flex h-(--navbar) items-center justify-between bg-night px-5 md:pr-9 md:pl-12">
      <a href="#home" aria-label="Agastya Tristan, back to top" className="py-2">
        <Wordmark name="mark" className="w-[71px] md:w-[99px]" />
      </a>

      <MotionConfig reducedMotion="user">
        <motion.nav layoutRoot aria-label="Main" className="hidden md:block">
          <ul className="flex lg:gap-3">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className="relative block px-3 py-1.5 text-nav font-semibold underline-offset-4 hover:underline aria-[current]:text-night aria-[current]:no-underline"
                >
                  {active === id && (
                    <motion.span
                      layoutId="active-section"
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute inset-0 bg-kombi"
                    />
                  )}
                  <span className="relative">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      </MotionConfig>

      <MobileMenu active={active} />
    </header>
  );
}
