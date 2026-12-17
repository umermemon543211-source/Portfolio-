"use client";
import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib";
import { person } from "@/data/content";
import Monogram from "./Monogram";
import Socials from "./Socials";

/** Text whose letters roll up one after another when its link is hovered. */
function Roll({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="roll" aria-hidden="true">
        {[...text].map((l, i) => (
          <span key={i} data-letter={l} style={{ transitionDelay: `${i * 18}ms` }}>{l}</span>
        ))}
      </span>
    </>
  );
}

export default function Header() {
  const root = useRef<HTMLElement>(null);

  // The logo has no background, so it turns dark while a bright project card is behind it.
  useGSAP(() => {
    const slots = [...document.querySelectorAll(".slot")];
    const about = document.getElementById("about")!;
    const check = () => {
      const line = 46;
      const top = (el: Element) => el.getBoundingClientRect().top;
      const current = slots.findLastIndex((s) => top(s) <= line);
      // A card has faded too far for dark text once the next one is half way up.
      const next = slots[current + 1] ?? about;
      const light = current >= 0 && top(about) > line && top(next) > innerHeight / 2;
      root.current?.classList.toggle("on-light", light);
    };
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: check, onRefresh: check });
  });

  return (
    <header ref={root} className="top">
      <a className="logo" href="#top" aria-label={`${person.name}, back to top`}>
        <Monogram />
      </a>
      <Socials />
      <nav aria-label="Main">
        <a href="#work"><Roll text="Projects" /></a>
        <a href="#about"><Roll text="About" /></a>
        <a href="#contact"><Roll text="Contact" /></a>
      </nav>
    </header>
  );
}
