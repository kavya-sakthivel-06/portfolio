import { now } from "@/lib/data";
import Reveal from "./Reveal";
import NeuralGraphic from "./NeuralGraphic";
import ParallaxGlow from "./ParallaxGlow";

export default function About() {
  return (
    <section id="about" className="rule relative overflow-hidden py-20">
      <ParallaxGlow side="left" />
      <Reveal className="wrap grid12 relative z-10 gap-y-10">
        <div className="col-span-4 md:col-span-4">
          <h2 className="text-3xl" data-split="words">A little about me</h2>
          <NeuralGraphic className="mt-10 w-full max-w-xs" />
        </div>
        <div className="col-span-4 space-y-4 md:col-span-7 md:col-start-6">
          <p data-reveal className="font-serif text-lg">Hey, I&rsquo;m Kavya Sakthivel</p>
          <p data-reveal>
            I got into programming because of my degree coursework. Plot twist: I ended up liking it. What I enjoy
            most is building things that solve small, everyday problems &mdash; especially problems I&rsquo;ve
            experienced myself.
          </p>
          <p data-reveal>
            One project I&rsquo;m particularly proud of is Eater. It started with a simple question: why did my
            friends and I feel like our eating habits and spending got so messy after joining college? I wanted to
            understand our everyday canteen habits better, so I built something around it. That eventually became
            Eater &mdash; a project that combines food, spending, and data to help students make better decisions.
          </p>
          <p data-reveal>
            Outside academics, you&rsquo;ll find me volunteering, attending networking events, or at the gym.
            I&rsquo;m currently working on competitive programming and getting better at solving problems one step at
            a time.
          </p>
          <p data-reveal>
            I&rsquo;m always open to discussing practical passion projects that might make our lives at least 1%
            better.
          </p>
        </div>

        <div className="col-span-4 md:col-span-7 md:col-start-6">
          <h3 className="label mb-2" data-reveal>Right now</h3>
          <dl>
            {now.map((n) => (
              <div key={n.k} data-reveal className="grid grid-cols-3 gap-4 border-b border-rule py-3">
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
