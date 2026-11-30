// Original notebook-page illustration: code fragment, neural sketch, margin notes.
export default function HeroArt() {
  return (
    <figure aria-hidden className="relative mx-auto w-full max-w-md">
      <div className="absolute -right-3 -top-3 h-full w-full rotate-2 rounded-sm bg-blush/70" />
      <div
        className="relative -rotate-1 rounded-sm border border-rule bg-paper p-6 shadow-sm"
        style={{ backgroundImage: "repeating-linear-gradient(transparent, transparent 27px, #D8CCB6 28px)" }}
      >
        <p className="note -rotate-2">research notes</p>
        <svg viewBox="0 0 320 150" className="mt-2 w-full" fill="none" stroke="#1F1B18" strokeWidth="1.2">
          {[30, 70, 110].map((y) => <circle key={`a${y}`} cx="40" cy={y} r="9" />)}
          {[15, 50, 90, 125].map((y) => <circle key={`b${y}`} cx="160" cy={y} r="9" />)}
          {[50, 90].map((y) => <circle key={`c${y}`} cx="280" cy={y} r="9" stroke="#6B1E2E" />)}
          {[30, 70, 110].flatMap((a) => [15, 50, 90, 125].map((b) => (
            <line key={`${a}-${b}`} x1="49" y1={a} x2="151" y2={b} strokeOpacity=".28" />
          )))}
          {[15, 50, 90, 125].flatMap((b) => [50, 90].map((c) => (
            <line key={`${b}-${c}`} x1="169" y1={b} x2="271" y2={c} strokeOpacity=".28" />
          )))}
          <text x="40" y="146" fontSize="11" fill="#6B705C" stroke="none">tokens</text>
          <text x="125" y="146" fontSize="11" fill="#6B705C" stroke="none">attention</text>
          <text x="245" y="146" fontSize="11" fill="#6B705C" stroke="none">label</text>
        </svg>
        <pre className="mt-3 overflow-hidden rounded-sm bg-ink/95 p-4 text-xs leading-5 text-paper">
{`// EATER · recommend()
const score = cosine(userVec, foodVec);
return foods.sort(byScore).slice(0, 5);`}
        </pre>
        <p className="mt-4 text-xs text-olive">IMDb → BERT → CLS | mean | max → PCA | FA → LR · SVM · RF</p>
        <p className="note ml-auto mt-3 w-fit rotate-1">cos θ = a·b / ‖a‖‖b‖</p>
      </div>
    </figure>
  );
}
