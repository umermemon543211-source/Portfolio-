"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION } from "@/lib";

/**
 * A dot that sits exactly on the pointer and a soft circle that glides after it.
 * Letters (.glyph) inside a .live heading get --k, from 0 to 1, by how close the
 * pointer is. The CSS decides what that looks like.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION} and (hover: hover) and (pointer: fine)`, () => {
      const html = document.documentElement;
      const mouse = { x: 0, y: 0 };
      const pos = { x: 0, y: 0 };
      const size = { now: 0.24, want: 0.24 };
      const heat = new Map<HTMLElement, number>();
      let live: Element | null = null;
      let magnet: HTMLElement | null = null;
      let started = false;
      let frame = 0;

      const release = () => {
        magnet?.style.removeProperty("--mx");
        magnet?.style.removeProperty("--my");
        magnet = null;
      };

      const look = () => {
        const el = document.elementFromPoint(mouse.x, mouse.y);
        const link = el?.closest("a, button");
        live = link ? null : (el?.closest(".live") ?? null);
        size.want = live ? 0.34 : link ? 0.36 : 0.24;
        html.classList.toggle("cursor-text", Boolean(live));
        html.classList.toggle("cursor-on-light", Boolean(el?.closest(".card, .strip, .button:not(.quiet)")));
        const next = el?.closest<HTMLElement>(".magnet, .button") ?? null;
        if (next !== magnet) {
          release();
          magnet = next;
        }
      };

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        if (!started) {
          started = true;
          pos.x = mouse.x;
          pos.y = mouse.y;
          html.classList.add("has-cursor");
        }
        look();
        if (magnet) {
          const r = magnet.getBoundingClientRect();
          magnet.style.setProperty("--mx", `${(mouse.x - r.left - r.width / 2) * 0.22}px`);
          magnet.style.setProperty("--my", `${(mouse.y - r.top - r.height / 2) * 0.3}px`);
        }
      };

      const tick = (_: number, delta: number) => {
        if (!started) return;
        // The page can scroll under a still pointer, so look again now and then.
        if (++frame % 8 === 0) look();

        const ease = (speed: number) => 1 - Math.exp((-speed * delta) / 1000);
        const dx = mouse.x - pos.x;
        const dy = mouse.y - pos.y;
        pos.x += dx * ease(14);
        pos.y += dy * ease(14);
        size.now += (size.want - size.now) * ease(11);
        // The circle stretches in the direction it is travelling.
        const stretch = Math.min(Math.hypot(dx, dy) / 260, 0.45);
        ring.current!.style.transform =
          `translate(${pos.x}px, ${pos.y}px) rotate(${Math.atan2(dy, dx)}rad) ` +
          `scale(${size.now * (1 + stretch)}, ${size.now * (1 - stretch * 0.6)})`;
        dot.current!.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;

        // Measure every letter first, then write, so the browser lays out once.
        const want = new Map<HTMLElement, number>();
        if (live) {
          const reach = parseFloat(getComputedStyle(live).fontSize) * 1.15;
          live.querySelectorAll<HTMLElement>(".glyph").forEach((g) => {
            const r = g.getBoundingClientRect();
            const d = Math.hypot(
              Math.max(r.left - mouse.x, 0, mouse.x - r.right),
              Math.max(r.top - mouse.y, 0, mouse.y - r.bottom),
            );
            const k = Math.max(0, 1 - d / reach);
            if (k > 0) want.set(g, k * k);
          });
        }
        want.forEach((_k, g) => heat.has(g) || heat.set(g, 0));
        heat.forEach((k, g) => {
          const target = want.get(g) ?? 0;
          const next = k + (target - k) * ease(target > k ? 13 : 5);
          if (!target && next < 0.004) {
            heat.delete(g);
            g.style.removeProperty("--k");
          } else {
            heat.set(g, next);
            g.style.setProperty("--k", next.toFixed(3));
          }
        });
      };

      const leave = () => html.classList.remove("has-cursor");
      const enter = () => started && html.classList.add("has-cursor");
      addEventListener("pointermove", move, { passive: true });
      html.addEventListener("mouseleave", leave);
      html.addEventListener("mouseenter", enter);
      gsap.ticker.add(tick);
      return () => {
        removeEventListener("pointermove", move);
        html.removeEventListener("mouseleave", leave);
        html.removeEventListener("mouseenter", enter);
        gsap.ticker.remove(tick);
        html.classList.remove("has-cursor", "cursor-text", "cursor-on-light");
        heat.forEach((_k, g) => g.style.removeProperty("--k"));
        release();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
