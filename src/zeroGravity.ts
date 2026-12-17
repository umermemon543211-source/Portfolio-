import { gsap, ScrollTrigger } from "@/lib";

const FALL_AFTER = 24; // px of scroll before gravity switches on
const RETURN_AT = 0.35; // share of the screen height at which the letters come back

/**
 * The banner headline floats in space. Scrolling down switches gravity on and the
 * letters drop off the screen. Back at the banner they drift in from above.
 * The idle floating itself is the "drift" animation in globals.css.
 */
export function zeroGravity(heading: HTMLElement, letters: HTMLElement[]) {
  const random = gsap.utils.random;
  let fallen = window.scrollY > FALL_AFTER;

  letters.forEach((l) => {
    l.style.setProperty("--dx", `${random(-0.008, 0.008)}em`);
    l.style.setProperty("--dy", `${random(0.02, 0.05) * random([-1, 1])}em`);
    l.style.setProperty("--dr", `${random(0.8, 2.2) * random([-1, 1])}deg`);
    l.style.animationDuration = `${random(3.2, 5.6)}s`;
    l.style.animationDelay = `${random(-6, 0)}s`;
  });

  const driftIn = (fromAbove: boolean) => {
    fallen = false;
    gsap.set(heading, { visibility: "visible" });
    if (fromAbove)
      gsap.set(letters, {
        x: () => random(-0.12, 0.12) * innerWidth,
        y: () => -innerHeight * random(0.85, 1.25),
        rotation: () => random(-80, 80),
      });
    gsap.to(letters, {
      x: 0,
      y: 0,
      rotation: 0,
      duration: () => random(2.3, 3.5),
      ease: "power2.out",
      stagger: { amount: 0.6, from: "random" },
      overwrite: true,
    });
  };

  const fall = () => {
    fallen = true;
    gsap.to(letters, {
      x: () => `+=${random(-0.07, 0.07) * innerWidth}`,
      y: () => innerHeight * 1.15,
      rotation: () => random(50, 170) * random([-1, 1]),
      duration: () => random(0.75, 1.05),
      ease: "power2.in", // constant acceleration, like real gravity
      stagger: { amount: 0.28, from: "random" },
      overwrite: true,
      onComplete: () => {
        gsap.set(heading, { visibility: "hidden" });
      },
    });
  };

  if (!fallen) driftIn(true);

  ScrollTrigger.create({
    start: 0,
    end: "max",
    // After a reload half way down the page, the letters have already fallen.
    onRefresh: (self) => {
      if (fallen || self.scroll() < innerHeight * RETURN_AT) return;
      fallen = true;
      gsap.killTweensOf(letters);
      gsap.set(heading, { visibility: "hidden" });
    },
    onUpdate: (self) => {
      if (!fallen && self.direction > 0 && self.scroll() > FALL_AFTER) fall();
      else if (fallen && self.direction < 0 && self.scroll() < innerHeight * RETURN_AT)
        // Letters that are still on their way down turn round where they are.
        driftIn(getComputedStyle(heading).visibility === "hidden");
    },
  });
}
