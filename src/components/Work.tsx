"use client";
import { useRef } from "react";
import { gsap, MOTION, ScrollTrigger, splitLetters, useGSAP } from "@/lib";
import { scene } from "@/scene";
import { person, projects } from "@/data/content";
import ProjectPreview from "./ProjectPreview";

const askFor = (name: string) =>
  `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(`Hi Umer, could you show me ${name}?`)}`;

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const q = gsap.utils.selector(root);
        const slots = q(".slot");

        slots.forEach((slot, i) => {
          const card = slot.querySelector(".card");
          splitLetters(slot.querySelector("h2")!);

          // The app swings round to face you as its card arrives.
          gsap.fromTo(
            slot.querySelector(".tilt"),
            { rotateY: -55, rotateX: 28, rotateZ: 8, scale: 0.8 },
            {
              rotateY: -14,
              rotateX: 8,
              rotateZ: 0,
              scale: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: slot, start: "top bottom", end: "top top", scrub: 0.6 },
            },
          );
          gsap.fromTo(
            slot.querySelectorAll(".chip"),
            { z: 260, opacity: 0 },
            {
              z: 70,
              opacity: 1,
              stagger: 0.2,
              ease: "power2.out",
              scrollTrigger: { trigger: slot, start: "top 45%", end: "top top", scrub: 0.6 },
            },
          );

          // It holds still for a while, then fades back as the next card slides over it.
          gsap
            .timeline({
              defaults: { ease: "sine.inOut", duration: 1 },
              scrollTrigger: {
                trigger: slots[i + 1] ?? document.getElementById("about"),
                start: "top bottom",
                end: "top top",
                scrub: true,
              },
            })
            .to(card, { scale: 0.93 }, 0)
            .to(slot.querySelector(".shade"), { opacity: 0.8 }, 0);
        });

        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          endTrigger: document.getElementById("contact"),
          end: "top bottom",
          onToggle: (self) => {
            scene.visible = !self.isActive;
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="work" aria-label="Projects">
      {projects.map((p) => (
        <div className="slot" key={p.name}>
          <article className={`card ${p.preview}-card`}>
            <div className="card-text">
              <h2 className="live">{p.name}</h2>
              <p>{p.text}</p>
              <ul className="tools">
                {p.tools.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <div className="buttons">
                {p.live && <a className="button" href={p.live} target="_blank" rel="noreferrer">Open live site</a>}
                {p.code && <a className="button quiet" href={p.code} target="_blank" rel="noreferrer">See the code</a>}
                {!p.live && (
                  <a className="button" href={askFor(p.name)} target="_blank" rel="noreferrer">Ask for a demo</a>
                )}
              </div>
            </div>
            <ProjectPreview preview={p.preview} name={p.name} />
            <div className="shade" aria-hidden="true" />
          </article>
        </div>
      ))}
    </section>
  );
}
