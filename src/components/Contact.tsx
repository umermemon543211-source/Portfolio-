"use client";
import { useRef } from "react";
import { gsap, MOTION, ScrollTrigger, splitLetters, useGSAP } from "@/lib";
import { isWide, scene } from "@/scene";
import { person, socials } from "@/data/content";
import { SocialIcon } from "./Socials";

export default function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        splitLetters(root.current!.querySelector("h2")!);
        // The cloud gathers one last time and spells "Hello".
        gsap.fromTo(
          scene,
          { p: 4, x: () => (isWide() ? 0.2 : 0), y: () => (isWide() ? 0 : 0.17) },
          {
            p: 5,
            x: 0,
            y: 0.2,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 5%", scrub: 0.8 },
          },
        );
        // On small screens the section is taller than the screen, so the word scrolls away with it.
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            scene.lift = Math.max(0, self.scroll() - self.start) / innerHeight;
          },
          onLeaveBack: () => {
            scene.lift = 0;
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" className="contact">
      <div className="contact-grid">
        <div>
          <h2 className="live">Let&apos;s build something</h2>
          <p>Hiring a junior developer, or have a project in mind? Write to me.</p>
          <div className="buttons">
            <a className="button" href={`https://wa.me/${person.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp me
            </a>
            <a className="button quiet" href={`tel:${person.phone.replace(/\s/g, "")}`}>{person.phone}</a>
            <a className="button quiet" href={`mailto:${person.email}`}>{person.email}</a>
          </div>
        </div>
        <ul className="socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer">
                <SocialIcon label={s.label} />
                {s.label}
                <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 18L18 6M8 6h10v10" fill="none" stroke="currentColor" strokeWidth="2.4" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
