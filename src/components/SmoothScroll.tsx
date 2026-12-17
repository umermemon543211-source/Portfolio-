"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, MOTION, ScrollTrigger } from "@/lib";

export default function SmoothScroll() {
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const lenis = new Lenis({ anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
