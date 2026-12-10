"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION, NO_REDUCED_MOTION } from "@/lib/motion";

const LAYERS = [3, 5, 5, 2];
const LABELS = ["input", "hidden", "hidden", "output"];
const W = 400;
const H = 340;
const XS = [36, 140, 260, 364];
const PATH = [1, 2, 3, 0]; // node index per layer for the highlighted "signal" path

const nodeY = (layer: number, i: number) => {
  const n = LAYERS[layer];
  const gap = (H - 60) / (n - 1 || 1);
  const span = gap * (n - 1);
  return 30 + (H - 60 - span) / 2 + i * gap;
};

const nodes = LAYERS.flatMap((n, l) => Array.from({ length: n }, (_, i) => ({ l, i, x: XS[l], y: nodeY(l, i) })));
const edges = LAYERS.slice(0, -1).flatMap((n, l) =>
  Array.from({ length: n }, (_, a) =>
    Array.from({ length: LAYERS[l + 1] }, (_, b) => ({
      l, a, b, hot: PATH[l] === a && PATH[l + 1] === b,
      x1: XS[l], y1: nodeY(l, a), x2: XS[l + 1], y2: nodeY(l + 1, b),
    }))
  ).flat()
);

export default function NeuralGraphic({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg) return;
      const mm = gsap.matchMedia();
      mm.add(NO_REDUCED_MOTION, () => {
        const lines = gsap.utils.toArray<SVGElement>(svg.querySelectorAll("[data-edge]"));
        const hot = gsap.utils.toArray<SVGElement>(svg.querySelectorAll("[data-hot]"));
        const dots = gsap.utils.toArray<SVGElement>(svg.querySelectorAll("[data-node]"));

        const pulse = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.2 });
        pulse.fromTo(hot, { opacity: 0.35 }, { opacity: 1, duration: 0.5, ease: "power2.out", stagger: 0.35 })
             .to(hot, { opacity: 0.35, duration: 0.8, ease: "power2.inOut" }, ">0.2");

        gsap
          .timeline({ scrollTrigger: { trigger: svg, start: MOTION.start, once: true } })
          .from(lines, { drawSVG: 0, duration: 1.2, ease: "power2.out", stagger: { each: 0.015 } } as gsap.TweenVars)
          .from(dots, { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(2)", stagger: 0.04 }, "-=0.8")
          .add(() => { pulse.play(); });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H + 30}`}
      className={className}
      role="img"
      aria-label="Decorative illustration of a small neural network"
    >
      <g fill="none" strokeLinecap="round">
        {edges.map((e) => (
          <line
            key={`${e.l}-${e.a}-${e.b}`}
            data-edge
            {...(e.hot ? { "data-hot": true } : {})}
            x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
            stroke={e.hot ? "#F472B6" : "rgba(245,238,242,.14)"}
            strokeWidth={e.hot ? 1.6 : 1}
          />
        ))}
      </g>
      {nodes.map((n) => {
        const active = PATH[n.l] === n.i;
        return (
          <circle
            key={`${n.l}-${n.i}`}
            data-node
            cx={n.x} cy={n.y} r={active ? 9 : 7}
            fill={active ? "#F472B6" : "#000"}
            stroke="#F472B6"
            strokeWidth="1.4"
            style={{ transformBox: "fill-box" }}
          />
        );
      })}
      {LABELS.map((t, l) => (
        <text key={l} x={XS[l]} y={H + 18} textAnchor="middle" fontSize="11" fill="#C9A6B8" fontFamily="inherit">
          {t}
        </text>
      ))}
    </svg>
  );
}
