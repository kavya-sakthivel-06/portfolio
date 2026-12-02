"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { experience } from "@/lib/data";
import { MOTION, NO_REDUCED_MOTION } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ExperienceTimeline() {
  const ref = useRef<HTMLElement>(null);

  // Standout moment: the timeline line draws as you scroll; each entry appears as the line reaches it.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(NO_REDUCED_MOTION, () => {
        gsap.from("[data-line]", {
          scaleY: 0,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: { trigger: "[data-list]", start: "top 70%", end: "bottom 70%", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-entry]").forEach((li) => {
          const st = { trigger: li, start: "top 75%", toggleActions: "play none none reverse" };
          gsap.from(li.querySelector("[data-dot]"), { scale: 0, duration: 0.5, ease: MOTION.ease, scrollTrigger: st });
          gsap.from(li.querySelectorAll("[data-body] > *"), {
            y: MOTION.y, opacity: 0, duration: MOTION.duration, ease: MOTION.ease, stagger: MOTION.stagger, scrollTrigger: st,
          });
        });
        gsap.from("h2", { y: MOTION.y, opacity: 0, duration: MOTION.duration, ease: MOTION.ease, scrollTrigger: { trigger: "h2", start: MOTION.start, toggleActions: "play none none reverse" } });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="experience" className="rule py-20">
      <div className="wrap">
        <h2 className="text-3xl">Experience</h2>
        <ol data-list className="relative mt-10 border-l border-rule">
          <span aria-hidden data-line className="absolute -left-px top-0 h-full w-px bg-wine" />
          {experience.map((e) => (
            <li key={e.role} data-entry className="relative grid gap-2 pb-10 pl-8 last:pb-0 md:grid-cols-12 md:gap-6">
              <span aria-hidden data-dot className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-wine" />
              <p className="label md:col-span-3">{e.period}</p>
              <div data-body className="md:col-span-9">
                <h3 className="font-serif text-lg">{e.role}</h3>
                <p className="text-base text-wine">{e.org}</p>
                <p className="mt-2 max-w-2xl text-base">{e.summary}</p>
                <ul className="mt-3 max-w-2xl space-y-2 text-base">
                  {e.points.map((pt) => (
                    <li key={pt} className="border-l-2 border-blush pl-3">{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
