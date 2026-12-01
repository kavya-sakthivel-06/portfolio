import { now } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="rule py-20">
      <Reveal className="wrap grid12 gap-y-10">
        <div className="col-span-4 md:col-span-4">
          <h2 className="text-3xl">A little about me</h2>
        </div>
        <div className="col-span-4 space-y-4 md:col-span-7 md:col-start-6">
          <p className="font-serif text-lg">
            I&rsquo;m studying Integrated M.Tech in Business Analytics at VIT Chennai, with most of my work sitting
            somewhere between software, data, and machine learning.
          </p>
          <p>
            I&rsquo;ve worked on NLP and BERT during my internship at NIT Trichy, built full-stack applications with
            Next.js, React, Python, and SQL, and experimented with recommendation systems, predictive analytics, and
            cryptographic security.
          </p>
          <p>
            What I enjoy most is taking a problem from an idea to something that actually works: figuring out the
            data, building the system, testing what happens, and improving it along the way.
          </p>
          <p>
            I&rsquo;m currently focusing on becoming a stronger software engineer while continuing to explore machine
            learning and data-driven applications.
          </p>
        </div>

        <div className="col-span-4 md:col-span-7 md:col-start-6">
          <h3 className="label mb-2">Right now</h3>
          <dl>
            {now.map((n) => (
              <div key={n.k} className="grid grid-cols-3 gap-4 border-b border-rule py-3">
                <dt className="label">{n.k}</dt>
                <dd className="col-span-2 text-base">{n.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
