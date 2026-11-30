import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="rule py-20">
      <Reveal className="wrap grid12 gap-y-6">
        <div className="col-span-4 md:col-span-4">
          <h2 className="text-3xl">About</h2>
          <p className="note mt-2 -rotate-1">things I&rsquo;ve learned</p>
        </div>
        <div className="col-span-4 space-y-4 md:col-span-7 md:col-start-6">
          <p className="font-serif text-lg">
            I study Computer Science and Business Analytics at VIT Chennai, which means I get to look at a problem from
            both sides: how software is built, and what the data behind it is actually saying.
          </p>
          <p>
            I&rsquo;m interested in building useful software, understanding data, and applying machine learning to
            practical problems.
          </p>
          <p>
            I enjoy working across the complete development process: understanding a problem, designing a solution,
            implementing it, testing it, and evaluating whether it worked.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
