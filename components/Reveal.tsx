"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MOTION, NO_REDUCED_MOTION } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Scroll reveal (ScrollTrigger). Pass `stagger` as a CSS selector to reveal children one after another. */
export default function Reveal({
  children,
  className = "",
  stagger,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(NO_REDUCED_MOTION, () => {
        gsap.from(stagger ? el.querySelectorAll(stagger) : el, {
          y: MOTION.y,
          opacity: 0,
          duration: MOTION.duration,
          ease: MOTION.ease,
          stagger: stagger ? MOTION.stagger : 0,
          scrollTrigger: { trigger: el, start: MOTION.start, toggleActions: "play none none reverse" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return <div ref={ref} className={className}>{children}</div>;
}
