import { projects } from "@/lib/data";
import ProjectCaseStudy from "./ProjectCaseStudy";

export default function ProjectSection() {
  return (
    <section id="work" className="rule py-20">
      <div className="wrap">
        <h2 className="text-3xl">Things I&rsquo;ve built</h2>
        <p className="mt-3 max-w-xl text-base text-ink/75">
          A few projects I&rsquo;ve worked on across software engineering, machine learning, data analytics, and
          security.
        </p>
        <div className="mt-12 space-y-24">
          {projects.map((p) => <ProjectCaseStudy key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}
