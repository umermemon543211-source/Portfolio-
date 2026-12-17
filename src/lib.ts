import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** Animations only run for visitors who have not asked for reduced motion. */
export const MOTION = "(prefers-reduced-motion: no-preference)";

/** Splits a heading into letters (masked, unless they need to travel) that the cursor can play with. */
export const splitLetters = (el: Element, masked = true) =>
  SplitText.create(el, {
    type: "words,chars",
    mask: masked ? "words" : undefined,
    wordsClass: "piece",
    charsClass: "glyph",
  }).chars as HTMLElement[];

export { gsap, ScrollTrigger, useGSAP };
