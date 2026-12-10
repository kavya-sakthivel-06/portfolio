import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/config";
import SocialLinks from "./SocialLinks";
import Reveal from "./Reveal";
import TechMarquee from "./TechMarquee";
import HeroBackground from "./HeroBackground";
import StrokeText from "./StrokeText";

const nameProps = {
  strokeColor: "#F472B6",
  fillColor: "#FFFFFF",
  strokeStyle: "solid",
  strokeWidth: 1.4,
  drawDuration: 1.6,
  fillDelay: 0.2,
  stagger: 0.05,
  ease: "power2.out",
  trigger: "mount",
  fillMode: "wipe",
  wipeFrom: "left",
  fontSize: 128,
  fontWeight: 800,
  letterSpacing: -2,
  hoverRedraw: true,
  fontFamily: "var(--font-serif), Georgia, serif",
} as const;

export default function Hero() {
  return (
    <>
      {/* Landing: name only */}
      <section id="home" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black text-white">
        <HeroBackground />
        <h1 className="relative z-10 w-full px-6 md:px-8" aria-label="Kavya Sakthivel">
          {/* Desktop: one line */}
          <span className="mx-auto hidden w-full max-w-3xl md:block">
            <StrokeText text="KAVYA SAKTHIVEL" {...nameProps} />
          </span>
          {/* Mobile: two stacked lines so the name stays large */}
          <span className="mx-auto flex w-full max-w-[16rem] flex-col gap-3 md:hidden">
            <StrokeText text="KAVYA" {...nameProps} />
            <StrokeText text="SAKTHIVEL" {...nameProps} />
          </span>
        </h1>
      </section>

      <TechMarquee />

      {/* Details, directly below the landing screen */}
      <section id="intro" className="bg-black py-20 text-white md:py-24">
        <Reveal className="wrap grid12 items-center gap-y-12">
          <div className="col-span-4 md:col-span-9">
            <p className="mb-4 flex items-center gap-2 text-xs font-medium text-white/80" data-reveal>
              <MapPin size={14} aria-hidden /> {siteConfig.location}
            </p>
            <p className="font-serif text-lg text-wine" data-split="lines">Software Engineering · Data · Machine Learning</p>
            <p className="mt-6 max-w-xl font-serif text-lg text-white" data-split="lines">
              I&rsquo;m a Computer Science student at VIT Chennai, building software around data, machine learning,
              and real-world problems.
            </p>
            <p className="mt-4 max-w-xl text-base text-white/85" data-split="lines">
              I work mainly with Python, JavaScript, SQL, and ML/NLP tools, from full-stack applications and
              recommendation systems to BERT experiments and security-focused browser extensions.
            </p>
            <p className="mt-4 max-w-xl text-base text-white/85" data-split="lines">
              <span className="mr-2 text-xs font-medium text-wine">Currently</span>
              learning, building, and getting better at software engineering.
            </p>
            <div className="mt-8 flex flex-wrap gap-3" data-reveal>
              <a href="#work" className="btn-solid"><ArrowDown size={18} aria-hidden /> View my work</a>
              <a href="#contact" className="btn-line"><Mail size={18} aria-hidden /> Get in touch</a>
              <a href={siteConfig.resumePath} download="Kavya_Sakthivel_Resume.pdf" className="btn-line"><Download size={18} aria-hidden /> Download resume</a>
            </div>
            <div className="mt-8 text-white" data-reveal><SocialLinks /></div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
