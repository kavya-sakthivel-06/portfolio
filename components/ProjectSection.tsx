import { projects } from "@/lib/data";
import ProjectPanel from "./ProjectPanel";
import ProjectsHorizontal from "./ProjectsHorizontal";
import Reveal from "./Reveal";

export default function ProjectSection() {
  return (
    <section id="work" className="rule py-20">
      <Reveal className="wrap">
        <h2 className="text-3xl" data-split="words">Things I&rsquo;ve built</h2>
        <p className="mt-3 max-w-xl text-base text-ink/75" data-reveal>
          A few projects I&rsquo;ve worked on across software engineering, machine learning, data analytics, and
          security.
        </p>
      </Reveal>
      <div className="mt-12">
        <ProjectsHorizontal count={projects.length}>
          {projects.map((p, i) => <ProjectPanel key={p.id} project={p} index={i} total={projects.length} />)}
        </ProjectsHorizontal>
      </div>
    </section>
  );
}
