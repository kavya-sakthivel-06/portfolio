import { FileText } from "lucide-react";
import { research as r } from "@/lib/data";
import { siteConfig } from "@/lib/config";
import Reveal from "./Reveal";

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-3 gap-4 border-b border-rule py-3">
      <dt className="label">{k}</dt>
      <dd className="col-span-2 text-base">{v}</dd>
    </div>
  );
}

export default function ResearchSection() {
  return (
    <section id="research" className="rule bg-paper2/50 py-20">
      <Reveal className="wrap">
        <h2 className="text-3xl" data-split="words">Research</h2>
        <p className="note mt-2 -rotate-1">NIT Trichy</p>
        <div className="grid12 mt-10 gap-y-10">
          <div className="col-span-4 md:col-span-6" data-reveal>
            <h3 className="font-serif text-lg">{r.title}</h3>
            <div className="mt-3 space-y-3 text-base">
              {r.intro.map((t) => <p key={t}>{t}</p>)}
            </div>
            <dl className="mt-6">
              <Row k="Role" v={r.role} />
              <Row k="Institution" v={r.institution} />
              <Row k="Supervisor" v={r.supervisor} />
              <Row k="Period" v={r.period} />
              <Row k="Dataset" v={r.dataset} />
              <Row k="Embeddings" v={r.embeddings.join(", ")} />
              <Row k="Reduction" v={r.reduction.join(", ")} />
              <Row k="Classifiers" v={r.classifiers.join(", ")} />
            </dl>
            {siteConfig.researchDoc && (
              <a href={siteConfig.researchDoc} target="_blank" rel="noopener noreferrer" className="link-u mt-5 inline-flex items-center gap-2 text-base">
                <FileText size={18} aria-hidden /> Read the thesis report
              </a>
            )}
          </div>
          <div className="col-span-4 md:col-span-6" data-reveal>
            <h4 className="label mb-3">What came out of it</h4>
            <ul className="space-y-3 text-base">
              {r.findings.map((f) => <li key={f} className="border-l-2 border-wine pl-3">{f}</li>)}
            </ul>
            <h4 className="label mb-3 mt-8">What I worked with</h4>
            <ul className="flex flex-wrap gap-2" aria-label="Tools used">
              {r.worked.map((w) => <li key={w} className="chip">{w}</li>)}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
