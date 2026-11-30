import { projects } from "@/lib/data";
import ProjectCaseStudy from "./ProjectCaseStudy";

export default function ProjectSection() {
  return (
    <section id="work" className="rule py-20">
      <div className="wrap">
        <h2 className="text-3xl">Selected work</h2>
        <p className="note mt-2 -rotate-1">currently building, mostly with data</p>
        <div className="mt-12 space-y-24">
          {projects.map((p) => <ProjectCaseStudy key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}
