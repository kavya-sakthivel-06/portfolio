import { education as ed } from "@/lib/data";
import Reveal from "./Reveal";

export default function EducationSection() {
  return (
    <section id="education" className="rule py-20">
      <Reveal className="wrap grid12 gap-y-6">
        <div className="col-span-4 md:col-span-4">
          <h2 className="text-3xl" data-split="words">Education</h2>
        </div>
        <div className="col-span-4 md:col-span-7 md:col-start-6" data-reveal>
          <h3 className="font-serif text-lg">{ed.school}</h3>
          <p className="text-base text-wine">{ed.degree}</p>
          <p className="label mt-1">{ed.status}</p>
          <h4 className="label mb-2 mt-6">Relevant coursework</h4>
          <p className="text-base">{ed.coursework.join("  ·  ")}</p>
        </div>
      </Reveal>
    </section>
  );
}
