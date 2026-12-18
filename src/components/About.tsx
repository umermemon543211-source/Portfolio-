"use client";
import { Fragment, useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib";
import { about, skills, timeline } from "@/data/content";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const q = gsap.utils.selector(root);
        gsap.fromTo(
          q(".word"),
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: q(".statement")[0], start: "top 75%", end: "bottom 50%", scrub: true },
          },
        );
        q(".strip ul").forEach((row, i) => {
          gsap.fromTo(
            row,
            { xPercent: i % 2 ? -33 : 0 },
            {
              xPercent: i % 2 ? 0 : -33,
              ease: "none",
              scrollTrigger: { trigger: q(".strips")[0], start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="about">
      <h2 className="sr-only">About me</h2>
      <p className="statement live">
        {about.split(" ").map((w, i) => (
          <Fragment key={i}><span className="word glyph">{w}</span> </Fragment>
        ))}
      </p>
      <h2 className="sr-only">Experience, education and certification</h2>
      <dl className="timeline">
        {timeline.map((t) => (
          <div key={t.label}>
            <dt>{t.label}</dt>
            <dd>
              <h3>{t.title}</h3>
              <p>{t.detail}</p>
            </dd>
          </div>
        ))}
      </dl>
      <h2 className="sr-only">Skills</h2>
      <div className="strips">
        {skills.map((row, i) => (
          <div className="strip" key={i}>
            {/* The list is repeated so the strip never runs out while it slides. */}
            <ul>
              {[0, 1, 2].flatMap((copy) =>
                row.map((s) => (
                  <li key={s + copy} aria-hidden={copy > 0} className={copy ? "copy" : undefined}>{s}</li>
                )),
              )}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
