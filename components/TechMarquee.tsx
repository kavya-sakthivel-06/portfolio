const ROW_A = ["Python", "SQL", "JavaScript", "Next.js", "React", "Machine Learning", "NLP", "BERT"];
const ROW_B = ["Scikit-learn", "Pandas", "Streamlit", "Web Crypto API", "IPFS", "SQLite", "Git & GitHub", "Jupyter"];

function Row({ items, outline, reverse }: { items: string[]; outline?: boolean; reverse?: boolean }) {
  // Two identical halves so the loop is seamless (the track moves by exactly -50%).
  const half = (key: string) => (
    <ul key={key} className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap font-serif text-5xl md:text-7xl">
          <span className={outline ? "marquee-outline" : "text-ink/85"}>{t}</span>
          <span className="mx-6 text-2xl text-wine md:mx-10 md:text-4xl">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee">
      <div className={`marquee-track${reverse ? " marquee-reverse" : ""}`}>
        {half("a")}
        {half("b")}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section aria-label="Tools and technologies" className="relative overflow-hidden bg-black py-10 md:py-14">
      <p className="sr-only">{[...ROW_A, ...ROW_B].join(", ")}</p>
      <div className="space-y-4 md:space-y-6">
        <Row items={ROW_A} outline />
        <Row items={ROW_B} reverse />
      </div>
    </section>
  );
}
