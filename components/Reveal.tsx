"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION, NO_REDUCED_MOTION } from "@/lib/motion";

/**
 * Scroll-reveal scope. Inside it:
 *   [data-split="words"|"lines"]  -> SplitText mask reveal (words/lines rise in)
 *   [data-reveal]                 -> fade-up, batched with ScrollTrigger
 * Content is fully visible by default (no JS / reduced motion); GSAP hides and reveals it.
 */
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(NO_REDUCED_MOTION, () => {
        el.querySelectorAll<HTMLElement>("[data-split]").forEach((node) => {
          const words = node.dataset.split === "words";
          SplitText.create(node, {
            type: words ? "words" : "lines",
            mask: words ? "words" : "lines",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(words ? self.words : self.lines, {
                yPercent: 110,
                duration: MOTION.duration,
                ease: MOTION.ease,
                stagger: MOTION.splitStagger,
                scrollTrigger: { trigger: node, start: MOTION.start, once: true },
              });
            },
          });
        });

        const items = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-reveal]"));
        if (items.length) {
          gsap.set(items, { opacity: 0, y: MOTION.y });
          ScrollTrigger.batch(items, {
            start: MOTION.start,
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: MOTION.duration,
                ease: MOTION.ease,
                stagger: MOTION.stagger,
                overwrite: true,
                clearProps: "opacity,transform",
              }),
          });
        }
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
