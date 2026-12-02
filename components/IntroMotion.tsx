"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { MOTION, NO_REDUCED_MOTION } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** Hero intro: [data-split] text rises in line by line (SplitText), then [data-fade] items fade up. */
export default function IntroMotion({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(NO_REDUCED_MOTION, () => {
        const st = { trigger: root, start: "top 80%", toggleActions: "play none none reverse" };
        const blocks = gsap.utils.toArray<HTMLElement>("[data-split]", root);
        blocks.forEach((el, i) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: MOTION.duration,
                ease: MOTION.ease,
                stagger: MOTION.stagger,
                delay: i * 0.12,
                scrollTrigger: st,
              }),
          });
        });
        gsap.from("[data-fade]", {
          y: MOTION.y,
          opacity: 0,
          duration: MOTION.duration,
          ease: MOTION.ease,
          stagger: MOTION.stagger,
          delay: blocks.length * 0.12 + 0.3,
          scrollTrigger: st,
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return <div ref={ref} className={className}>{children}</div>;
}
