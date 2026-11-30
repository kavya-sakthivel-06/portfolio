import { ArrowDown, Download, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/config";
import SocialLinks from "./SocialLinks";
import HeroArt from "./HeroArt";

export default function Hero() {
  return (
    <section id="home" className="pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="wrap grid12 items-center gap-y-12">
        <div className="col-span-4 md:col-span-7">
          <p className="label mb-4 flex items-center gap-2">
            <MapPin size={14} aria-hidden /> {siteConfig.location}
          </p>
          <h1 className="text-6xl text-ink">hi, i&rsquo;m kavya.</h1>
          <p className="mt-6 max-w-xl font-serif text-lg text-ink">
            Software engineer building thoughtful applications at the intersection of AI, data, and real-world problems.
          </p>
          <p className="mt-4 max-w-xl text-base text-ink/75">
            I&rsquo;m a Computer Science and Business Analytics student at VIT Chennai, exploring software engineering,
            machine learning, NLP, and data-driven products.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn-solid"><ArrowDown size={18} aria-hidden /> View Projects</a>
            <a href={siteConfig.resumePath} download className="btn-line"><Download size={18} aria-hidden /> Download Resume</a>
          </div>
          <div className="mt-8"><SocialLinks /></div>
        </div>
        <div className="col-span-4 md:col-span-5">
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
