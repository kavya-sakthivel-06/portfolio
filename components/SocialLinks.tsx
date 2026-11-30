import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-6 text-base">
      <li>
        <a href={`mailto:${siteConfig.email}`} className="link-u inline-flex items-center gap-2">
          <Mail size={18} aria-hidden /> {siteConfig.email}
        </a>
      </li>
      {siteConfig.linkedin && (
        <li>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2">
            <Linkedin size={18} aria-hidden /> LinkedIn
          </a>
        </li>
      )}
      {siteConfig.github && (
        <li>
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2">
            <Github size={18} aria-hidden /> GitHub
          </a>
        </li>
      )}
    </ul>
  );
}
