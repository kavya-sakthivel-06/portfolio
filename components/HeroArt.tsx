import Image from "next/image";

// A hand-drawn line portrait that sits directly on the page background.
export default function HeroArt() {
  return (
    <figure aria-label="Illustrated portrait of Kavya" className="hero-portrait-wrap">
      <Image
        src="/kavya-portrait.png"
        alt="Line-drawing portrait of Kavya, smiling, with long hair and a small crescent necklace"
        width={969}
        height={1000}
        priority
        sizes="(min-width: 768px) 430px, 90vw"
        className="portrait-img"
      />
    </figure>
  );
}
