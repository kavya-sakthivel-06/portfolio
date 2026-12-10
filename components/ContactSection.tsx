import { Download } from "lucide-react";
import { siteConfig } from "@/lib/config";
import SocialLinks from "./SocialLinks";
import Reveal from "./Reveal";
import ParallaxGlow from "./ParallaxGlow";

export default function ContactSection() {
  return (
    <section id="contact" className="rule relative overflow-hidden bg-blush/40 py-24">
      <ParallaxGlow side="right" />
      <Reveal className="wrap grid12 relative z-10 gap-y-8">
        <div className="col-span-4 md:col-span-8">
          <h2 className="text-6xl" data-split="words">Want to talk?</h2>
          <p className="mt-6 max-w-xl font-serif text-lg" data-reveal>
            I&rsquo;m always happy to talk about software, machine learning, interesting projects, internships, or
            things I&rsquo;m currently trying to figure out.
          </p>
          <p className="mt-3 max-w-xl text-base text-ink/75" data-reveal>
            If you&rsquo;re working on something interesting, feel free to reach out.
          </p>
          <p className="label mt-6" data-reveal>{siteConfig.location}</p>
          <a data-reveal href={`mailto:${siteConfig.email}`} className="link-u mt-2 inline-block font-serif text-3xl text-wine break-all">
            {siteConfig.email}
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-6" data-reveal>
            <a href={siteConfig.resumePath} download="Kavya_Sakthivel_Resume.pdf" className="btn-line"><Download size={18} aria-hidden /> Resume (PDF)</a>
            <SocialLinks />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
