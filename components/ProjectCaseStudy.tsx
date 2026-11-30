import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/data";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";

function Block({ title, items, text }: { title: string; items?: string[]; text?: string }) {
  return (
    <div>
      <h4 className="label mb-2">{title}</h4>
      {text && <p className="text-base">{text}</p>}
      {items && (
        <ul className="space-y-2 text-base">
          {items.map((i) => (
            <li key={i} className="border-l-2 border-blush pl-3">{i}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ProjectCaseStudy({ project: p }: { project: Project }) {
  const preview = (
    <div className="relative">
      <div className="absolute -bottom-3 -left-3 h-full w-full rounded-sm bg-blush/60" aria-hidden />
      <div className="relative"><ProjectPreview id={p.id} /></div>
    </div>
  );

  const head = (
    <header>
      <p className="label">{p.category} · {p.status}</p>
      <h3 className="mt-2 text-3xl">{p.title}</h3>
      <p className="font-serif text-lg text-wine">{p.subtitle}</p>
      <p className="mt-3 text-base">{p.outcome}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
        {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
      </ul>
    </header>
  );

  const details = (
    <div className="space-y-6">
      <Block title="The problem" text={p.problem} />
      <Block title="My role" text={p.role} />
      <Block title="Key technical decisions" items={p.decisions} />
      <Block title="Implementation" items={p.implementation} />
      <Block title="Evidence" items={p.evidence} />
      {(p.github || p.demo) && (
        <div className="flex flex-wrap gap-5 text-base">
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
  );

  if (p.layout === "wide") {
    return (
      <Reveal>
        <article className="grid12 gap-y-10" aria-labelledby={`${p.id}-t`}>
          <div className="col-span-4 md:col-span-5 md:col-start-1">{head}</div>
          <div className="col-span-4 md:col-span-7">{preview}</div>
          <div className="col-span-4 md:col-span-10 md:col-start-2">
            <div className="grid gap-8 md:grid-cols-2">{details}</div>
          </div>
        </article>
      </Reveal>
    );
  }

  const left = p.layout === "left";
  return (
    <Reveal>
      <article className="grid12 gap-y-10" aria-labelledby={`${p.id}-t`}>
        <div className={`col-span-4 md:col-span-7 ${left ? "md:order-1" : "md:order-2 md:col-start-6"}`}>
          {preview}
          <div className="mt-10">{head}</div>
        </div>
        <div className={`col-span-4 md:col-span-5 ${left ? "md:order-2" : "md:order-1 md:col-start-1 md:row-start-1"}`}>
          {details}
        </div>
      </article>
    </Reveal>
  );
}
