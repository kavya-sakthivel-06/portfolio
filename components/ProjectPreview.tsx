// Honest, original schematic previews (not screenshots). Each project has its own composition.
const C = { ink: "#F5EEF2", wine: "#F472B6", blush: "#4A1D36", olive: "#C9A6B8", rule: "#2E2229", paper: "#000000", paper2: "#120D11" };

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={label} className="h-auto w-full rounded-sm border border-rule bg-paper2">
      {children}
      <text x="20" y="386" fontSize="11" fill={C.olive} fontFamily="var(--font-sans), sans-serif">schematic illustration, not a screenshot</text>
    </svg>
  );
}

function Eater() {
  const bars = [60, 85, 70, 110, 95, 190, 100];
  return (
    <Frame label="Schematic of EATER: food vectors compared by cosine similarity, and weekly spending with a trend line and one anomaly">
      <g fontFamily="var(--font-sans), sans-serif" fontSize="12" fill={C.ink}>
        <text x="30" y="40" fontFamily="var(--font-serif), serif" fontStyle="italic" fontSize="16" fill={C.wine}>similar foods</text>
        <line x1="50" y1="220" x2="260" y2="220" stroke={C.ink} />
        <line x1="50" y1="220" x2="50" y2="70" stroke={C.ink} />
        <line x1="50" y1="220" x2="230" y2="110" stroke={C.wine} strokeWidth="2" />
        <line x1="50" y1="220" x2="200" y2="160" stroke={C.ink} strokeWidth="2" />
        <path d="M110 192 A 70 70 0 0 1 120 200" stroke={C.wine} fill="none" />
        <text x="132" y="190">cos θ</text>
        <text x="236" y="108">your log</text>
        <text x="206" y="166">candidate</text>
        <text x="30" y="270" fill={C.olive}>nearest vectors become recommendations</text>
        <text x="350" y="40" fontFamily="var(--font-serif), serif" fontStyle="italic" fontSize="16" fill={C.wine}>spend per day</text>
        {bars.map((h, i) => (
          <rect key={i} x={360 + i * 38} y={300 - h} width="24" height={h} fill={i === 5 ? C.wine : C.blush} stroke={C.ink} strokeWidth=".8" />
        ))}
        <line x1="360" y1="228" x2="610" y2="196" stroke={C.ink} strokeDasharray="5 4" />
        <text x="520" y="186">linear fit</text>
        <text x="472" y="98" fill={C.wine}>anomaly</text>
        <line x1="500" y1="104" x2="500" y2="108" stroke={C.wine} />
        <line x1="360" y1="300" x2="610" y2="300" stroke={C.ink} />
        <text x="30" y="340" fill={C.olive}>food log → vectors → similarity → budget → anomaly check</text>
      </g>
    </Frame>
  );
}

function FinSight() {
  const stages = ["Prediction", "Explainability", "Counterfactuals", "Fairness", "Drift"];
  return (
    <Frame label="Schematic of FinSight AI: a risk curve with a decision threshold beside five analysis stages">
      <g fontFamily="var(--font-sans), sans-serif" fontSize="12" fill={C.ink}>
        <text x="30" y="40" fontFamily="var(--font-serif), serif" fontStyle="italic" fontSize="16" fill={C.wine}>risk vs. score</text>
        <line x1="40" y1="300" x2="330" y2="300" stroke={C.ink} />
        <line x1="40" y1="300" x2="40" y2="70" stroke={C.ink} />
        <path d="M40 280 C 140 280, 160 90, 330 80" stroke={C.wine} strokeWidth="2.5" fill="none" />
        <line x1="190" y1="70" x2="190" y2="300" stroke={C.ink} strokeDasharray="5 4" />
        <text x="198" y="96">decision threshold</text>
        <text x="40" y="324" fill={C.olive}>applicant score →</text>
        <text x="370" y="40" fontFamily="var(--font-serif), serif" fontStyle="italic" fontSize="16" fill={C.wine}>one applicant, five questions</text>
        {stages.map((s, i) => (
          <g key={s} transform={`translate(370 ${70 + i * 48})`}>
            <rect width="240" height="36" fill={C.paper} stroke={C.ink} strokeWidth=".8" />
            <rect width="6" height="36" fill={i === 0 ? C.wine : C.blush} />
            <text x="20" y="23">{s}</text>
          </g>
        ))}
        <text x="30" y="360" fill={C.olive}>interpretable and auditable by design</text>
      </g>
    </Frame>
  );
}

function EchoSafe() {
  const steps = [
    { t: "Capture", s: "screenshot / recording" },
    { t: "Hash", s: "SHA-256" },
    { t: "Store", s: "IPFS via Pinata" },
    { t: "Verify", s: "re-hash and compare" },
  ];
  return (
    <Frame label="Schematic of the EchoSafe evidence workflow: capture, hash, store on IPFS, verify">
      <g fontFamily="var(--font-sans), sans-serif" fontSize="12" fill={C.ink}>
        <text x="30" y="40" fontFamily="var(--font-serif), serif" fontStyle="italic" fontSize="16" fill={C.wine}>evidence integrity workflow</text>
        {steps.map((st, i) => (
          <g key={st.t} transform={`translate(${30 + i * 152} 90)`}>
            <rect width="128" height="84" fill={C.paper} stroke={i === 1 ? C.wine : C.ink} strokeWidth={i === 1 ? 2 : 1} />
            <text x="14" y="36" fontFamily="var(--font-serif), serif" fontSize="18">{st.t}</text>
            <text x="14" y="58" fill={C.olive}>{st.s}</text>
            {i < 3 && <path d={`M130 42 H150 m-6 -5 l6 5 l-6 5`} stroke={C.ink} fill="none" />}
          </g>
        ))}
        <rect x="30" y="220" width="580" height="64" fill={C.blush} stroke={C.wine} strokeWidth=".8" />
        <text x="46" y="246" fill={C.ink} fontFamily="ui-monospace, monospace">sha256 e3b0c44298fc1c149afbf4c8996fb924…</text>
        <text x="46" y="268" fill={C.wine} fontFamily="ui-monospace, monospace">any change after capture produces a different hash</text>
        <text x="30" y="320" fill={C.olive}>+ URL, SSL status, GPS, timestamp, device and four more metadata fields</text>
        <text x="30" y="344" fill={C.olive}>+ case dashboard, searchable table, forensic PDF export</text>
      </g>
    </Frame>
  );
}

export default function ProjectPreview({ id }: { id: "eater" | "finsight" | "echosafe" }) {
  if (id === "eater") return <Eater />;
  if (id === "finsight") return <FinSight />;
  return <EchoSafe />;
}
