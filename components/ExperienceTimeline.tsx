import { experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="rule py-20">
      <Reveal className="wrap">
        <h2 className="text-3xl" data-split="words">Experience</h2>
        <ol className="mt-10 border-l border-rule">
          {experience.map((e) => (
            <li key={e.role} data-reveal className="relative grid gap-2 pb-10 pl-8 last:pb-0 md:grid-cols-12 md:gap-6">
              <span aria-hidden className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-wine" />
              <p className="label md:col-span-3">{e.period}</p>
              <div className="md:col-span-9">
                <h3 className="font-serif text-lg">{e.role}</h3>
                <p className="text-base text-wine">{e.org}</p>
                <p className="mt-2 max-w-2xl text-base">{e.summary}</p>
                <ul className="mt-3 max-w-2xl space-y-2 text-base">
                  {e.points.map((pt) => (
                    <li key={pt} className="border-l-2 border-blush pl-3">{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
