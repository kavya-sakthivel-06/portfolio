import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);
}

// One motion system for the whole site: same easing, timing and travel everywhere.
export const MOTION = {
  ease: "power4.out",
  duration: 1.1,
  y: 64, // rise distance (px) for fade-up reveals
  stagger: 0.12,
  splitStagger: 0.09,
  start: "top 85%",
} as const;

// Everything animated is gated on this, so reduced-motion users get static content.
export const NO_REDUCED_MOTION = "(prefers-reduced-motion: no-preference)";

// Horizontal-scroll showcase only on roomy desktop screens (mirrored in globals.css).
export const HSCROLL_QUERY =
  "(min-width: 768px) and (min-height: 820px) and (prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, SplitText, useGSAP };
