"use client";
import { useRef } from "react";
import { gsap, MOTION, splitLetters, useGSAP } from "@/lib";
import { isWide, scene } from "@/scene";
import { zeroGravity } from "@/zeroGravity";
import { chapters, intro, person, tagline } from "@/data/content";
import Socials from "./Socials";

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const q = gsap.utils.selector(root);
        const caps = q(".chapter");

        const heading: HTMLElement = q("h1")[0];
        zeroGravity(heading, splitLetters(heading, false));
        gsap.fromTo(
          q(".hero-foot"),
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, delay: 0.9, ease: "power3.out" },
        );

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: q(".pin")[0],
            start: "top top",
            end: "+=520%",
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        tl.to(q(".hero"), { "--foot": 0, duration: 0.25, ease: "none" }, 0).set(q(".hero"), { pointerEvents: "none" }, 0.25);

        caps.forEach((cap, i) => {
          const chars = splitLetters(cap.querySelector("h2")!);
          const text = cap.querySelector("p");
          // The cloud changes shape first, then the words arrive.
          tl.to(scene, { p: i + 1, duration: 0.75, ease: "none" }, i + 0.05)
            .to(
              scene,
              { x: () => (isWide() ? 0.2 : 0), y: () => (isWide() ? 0 : 0.17), duration: 0.6 },
              i + 0.1,
            )
            .set(cap, { autoAlpha: 1 }, i + 0.45)
            .fromTo(
              chars,
              { yPercent: 110 },
              { yPercent: 0, duration: 0.25, stagger: { amount: 0.15 }, ease: "power3.out" },
              i + 0.45,
            )
            .fromTo(text, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25 }, i + 0.6);
          if (i < caps.length - 1)
            tl.to(cap, { autoAlpha: 0, y: -60, duration: 0.2, ease: "power2.in" }, i + 1.1);
        });
        tl.to({}, { duration: 0.3 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="story">
      <div className="pin">
        <div className="hero">
          <h1 className="live">
            {tagline.map((line) => <span className="line" key={line}>{line} </span>)}
          </h1>
          <div className="hero-foot">
            <p>
              I&apos;m {person.name}, a {person.role.replace(/^J/, "j")} in {person.city}. {intro}
            </p>
            <div className="buttons">
              <a className="button" href="#work">See my projects</a>
              <a
                className="button quiet"
                href={`https://wa.me/${person.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp me
              </a>
            </div>
            <Socials />
          </div>
        </div>
        {chapters.map((c) => (
          <div className="chapter" key={c.title}>
            <h2 className="live">{c.title}</h2>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
