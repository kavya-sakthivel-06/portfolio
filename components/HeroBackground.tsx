"use client";

import { useEffect, useState } from "react";
import PixelBlast from "./PixelBlast";

// Decorative PixelBlast layer for the hero, using the original PixelBlast settings and colour.
// Only change: on touch devices the pixel ratio is capped for performance.
export default function HeroBackground() {
  const [touch, setTouch] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setTouch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (touch === null) return null;

  return (
    <div className="hero-bg" aria-hidden="true">
      <PixelBlast
        key={touch ? "touch" : "pointer"}
        variant="square"
        pixelSize={3}
        color="#B497CF"
        patternScale={2}
        patternDensity={0.5}
        softness={0.6}
        glow={0.28}
        twinkle={0.25}
        drift={0.2}
        hoverEffect="reveal"
        enableRipples
        edgeFade={0.25}
        accentColor="#B497CF"
        pixelSizeJitter={0}
        smoothing={1}
        speed={0.5}
        driftAngle={30}
        hoverRadius={80}
        rippleSpeed={0.3}
        rippleThickness={0.1}
        rippleIntensityScale={1}
        autoRipple={0}
        tiltX={0}
        tiltY={0}
        intro
        lightMode={false}
        dpr={touch ? 1.5 : undefined}
      />
    </div>
  );
}
