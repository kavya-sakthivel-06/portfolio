import { skills } from "@/lib/data";
import Reveal from "./Reveal";

export default function SkillsSection() {
  return (
    <section id="skills" className="rule py-20">
      <Reveal className="wrap" stagger="h2, dl > div">
        <h2 className="text-3xl">What I work with</h2>
        <dl className="mt-10">
          {skills.map((s) => (
            <div key={s.label} className="grid gap-2 border-t border-rule py-5 md:grid-cols-12 md:gap-6">
              <dt className="label md:col-span-3">{s.label}</dt>
              <dd className="text-base md:col-span-9">{s.items.join("  ·  ")}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
