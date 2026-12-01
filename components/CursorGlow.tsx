"use client";

import { useEffect, useRef } from "react";

const details = [
  { symbol: "✦", className: "cursor-detail cursor-detail-a" },
  { symbol: "·", className: "cursor-detail cursor-detail-b" },
  { symbol: "♡", className: "cursor-detail cursor-detail-c" },
];

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const target = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const onMove = (event: PointerEvent) => {
      target.current.x = event.clientX;
      target.current.y = event.clientY;
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * 0.12;
      current.current.y += (target.current.y - current.current.y) * 0.12;

      if (glowRef.current) {
        glowRef.current.style.transform =
          `translate3d(${current.current.x - 42}px, ${current.current.y - 42}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate3d(${target.current.x - 3}px, ${target.current.y - 3}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="cursor-layer" aria-hidden="true">
      <div ref={glowRef} className="cursor-glow" />
      <div ref={dotRef} className="cursor-dot" />
      {details.map((item) => (
        <span key={item.className} className={item.className}>{item.symbol}</span>
      ))}
    </div>
  );
}
