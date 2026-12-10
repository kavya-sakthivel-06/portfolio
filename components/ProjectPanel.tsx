import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/data";
import ProjectPreview from "./ProjectPreview";

export default function ProjectPanel({ project: p, index, total }: { project: Project; index: number; total: number }) {
  const n = (i: number) => String(i).padStart(2, "0");
  return (
    <article className="hscroll-panel" aria-labelledby={`${p.id}-t`}>
      <div className="wrap grid12 w-full items-center gap-y-8">
        <div className="col-span-4 md:col-span-7">
          <div data-parallax className="relative">
            <div className="absolute -bottom-3 -left-3 h-full w-full rounded-sm bg-blush/60" aria-hidden />
            <div className="relative"><ProjectPreview id={p.id} /></div>
          </div>
        </div>

        <div className="col-span-4 md:col-span-5">
          <p className="label">{n(index + 1)} / {n(total)} · {p.category} · {p.status}</p>
          <h3 id={`${p.id}-t`} className="mt-2 text-3xl">{p.title}</h3>
          <p className="font-serif text-lg text-wine">{p.subtitle}</p>
          <div className="mt-3 space-y-2 text-base">
            {p.summary.map((t) => <p key={t}>{t}</p>)}
          </div>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technology stack">
            {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
          </ul>
          <h4 className="label mb-2 mt-5">What I built</h4>
          <ul className="space-y-1.5 text-sm">
            {p.built.map((i) => <li key={i} className="border-l-2 border-blush pl-3">{i}</li>)}
          </ul>
          {p.aside && <p className="mt-3 text-sm text-ink/75">{p.aside}</p>}
          {(p.github || p.demo) && (
            <div className="mt-4 flex flex-wrap gap-5 text-base">
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2">
                  <Github size={18} aria-hidden /> GitHub
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2">
                  <ArrowUpRight size={18} aria-hidden /> Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
