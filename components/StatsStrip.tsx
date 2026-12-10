"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION, NO_REDUCED_MOTION } from "@/lib/motion";
import Reveal from "./Reveal";

// Figures from the resume.
const STATS = [
  { value: 20000, suffix: "+", title: "Students Covered Through Financial Operations", detail: "Vibrance’26 & TechnoVIT 2025 · Finance & Budgetary" },
  { value: 100, suffix: "%", title: "Budget Accountability", detail: "Vibrance’26 financial operations" },
  { value: 3, suffix: "+", title: "AI/ML Experience Areas", detail: "NLP, predictive analytics & machine learning" },
  { value: 5, suffix: "+", title: "Technical Projects & Builds", detail: "AI, software engineering, analytics & security" },
];

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export default function StatsStrip() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(NO_REDUCED_MOTION, () => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const state = { v: 0 };
          el.textContent = fmt(0) + suffix;
          gsap.to(state, {
            v: target,
            duration: 1.8,
            ease: MOTION.ease,
            onUpdate: () => { el.textContent = fmt(state.v) + suffix; },
            scrollTrigger: { trigger: el, start: MOTION.start, once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} aria-label="By the numbers" className="dot-grid rule relative bg-black py-16 md:py-20">
      <Reveal className="wrap grid12 gap-y-10">
        {STATS.map((s) => (
          <div key={s.title} data-reveal className="col-span-4 md:col-span-3">
            <p className="whitespace-nowrap font-serif text-5xl leading-none text-wine">
              <span data-count={s.value} data-suffix={s.suffix}>{fmt(s.value)}{s.suffix}</span>
            </p>
            <p className="mt-4 max-w-[16rem] text-base text-ink">{s.title}</p>
            <p className="mt-1 max-w-[16rem] text-sm text-ink/75">{s.detail}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
