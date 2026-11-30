import { Download } from "lucide-react";
import { siteConfig } from "@/lib/config";
import SocialLinks from "./SocialLinks";
import Reveal from "./Reveal";

export default function ContactSection() {
  return (
    <section id="contact" className="rule bg-blush/40 py-24">
      <Reveal className="wrap grid12 gap-y-8">
        <div className="col-span-4 md:col-span-8">
          <h2 className="text-6xl">Have an interesting problem to solve?</h2>
          <p className="mt-6 max-w-xl font-serif text-lg">
            I&rsquo;m always interested in building useful things, exploring new ideas, and learning from people who care
            about their work.
          </p>
          <a href={`mailto:${siteConfig.email}`} className="link-u mt-6 inline-block font-serif text-3xl text-wine break-all">
            {siteConfig.email}
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a href={siteConfig.resumePath} download className="btn-line"><Download size={18} aria-hidden /> Resume (PDF)</a>
            <SocialLinks />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
