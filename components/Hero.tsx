import { ArrowDown, Mail, MapPin } from "lucide-react";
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
          <h1 className="text-6xl text-ink">Kavya Sakthivel</h1>
          <p className="mt-4 font-serif text-lg text-wine">Software Engineering · Data · Machine Learning</p>
          <p className="mt-6 max-w-xl font-serif text-lg text-ink">
            I&rsquo;m a Computer Science student at VIT Chennai, building software around data, machine learning, and
            real-world problems.
          </p>
          <p className="mt-4 max-w-xl text-base text-ink/75">
            I work mainly with Python, JavaScript, SQL, and ML/NLP tools, from full-stack applications and
            recommendation systems to BERT experiments and security-focused browser extensions.
          </p>
          <p className="mt-4 max-w-xl text-base text-ink/75">
            <span className="label mr-2">Currently</span>
            learning, building, and getting better at software engineering.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn-solid"><ArrowDown size={18} aria-hidden /> View my work</a>
            <a href="#contact" className="btn-line"><Mail size={18} aria-hidden /> Get in touch</a>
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
