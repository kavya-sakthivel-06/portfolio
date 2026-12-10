"use client";

import { useRef } from "react";
import { gsap, useGSAP, NO_REDUCED_MOTION } from "@/lib/motion";

/** Soft pink glow that drifts as its section scrolls past (transform only). Parent must be `relative overflow-hidden`. */
export default function ParallaxGlow({ side = "right" }: { side?: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !el.parentElement) return;
      const mm = gsap.matchMedia();
      mm.add(NO_REDUCED_MOTION, () => {
        gsap.fromTo(
          el,
          { y: -90 },
          { y: 90, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return <div ref={ref} className={`glow-orb glow-orb--${side}`} aria-hidden="true" />;
}
