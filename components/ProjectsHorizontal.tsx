"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, HSCROLL_QUERY } from "@/lib/motion";

/**
 * Standout moment: the section pins and the project panels travel sideways as you scroll.
 * Only on roomy desktop screens; elsewhere (or with reduced motion / no JS) the panels
 * simply stack, or scroll natively sideways, via the same CSS media query.
 */
export default function ProjectsHorizontal({ children, count }: { children: React.ReactNode; count: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(HSCROLL_QUERY, () => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        const bar = barRef.current;
        if (!viewport || !track || !bar) return;

        viewport.classList.add("is-pinned");
        viewport.scrollLeft = 0;

        const distance = () => Math.max(track.scrollWidth - viewport.clientWidth, 0);
        const setBar = gsap.quickSetter(bar, "scaleX");

        const travel = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: viewport,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: count > 1 ? { snapTo: 1 / (count - 1), directional: false, duration: { min: 0.2, max: 0.6 }, ease: "power2.inOut" } : undefined,
            onUpdate: (self) => setBar(self.progress),
          },
        });

        // Previews drift slightly against the scroll direction for depth.
        gsap.utils.toArray<HTMLElement>("[data-parallax]", track).forEach((node) => {
          gsap.fromTo(
            node,
            { x: 90 },
            {
              x: -90,
              ease: "none",
              scrollTrigger: {
                trigger: node.closest(".hscroll-panel"),
                containerAnimation: travel,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });

        return () => viewport.classList.remove("is-pinned");
      });

      // Positions shift once web fonts load.
      document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="hscroll">
      <div ref={viewportRef} className="hscroll-viewport">
        <div ref={trackRef} className="hscroll-track">
          {children}
        </div>
        <div className="hscroll-progress" aria-hidden="true">
          <span ref={barRef} />
        </div>
      </div>
    </div>
  );
}
