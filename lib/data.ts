// All portfolio content lives here. Edit this file, not the components.

export type Project = {
  id: "eater" | "finsight" | "echosafe";
  title: string;
  subtitle: string;
  outcome: string;
  category: string;
  status: string;
  stack: string[];
  problem: string;
  role: string; // CONFIRM these roles match your actual contribution
  decisions: string[];
  implementation: string[];
  evidence: string[];
  github: string;
  demo: string;
  layout: "left" | "right" | "wide";
};

export const projects: Project[] = [
  {
    id: "eater",
    title: "EATER",
    subtitle: "VIT Chennai Canteen Analytics Platform",
    outcome:
      "Turns everyday canteen choices into clear nutrition and spending insight for students.",
    category: "Full-stack analytics",
    status: "Full-stack application",
    stack: ["Next.js", "React", "JavaScript", "SQLite", "NLP", "Machine Learning"],
    problem:
      "Students pick meals and spend money at the canteen every day without seeing how those choices add up in nutrition or budget. EATER makes those patterns visible and suggests better options.",
    role: "Full-stack developer: product design, data model, analytics and ML features.",
    decisions: [
      "Cosine similarity for food recommendations, so suggestions can be explained by comparing food profiles.",
      "Linear regression for spending prediction, chosen as a simple, interpretable baseline.",
      "Keyword-based intent matching for the natural-language query box, kept deliberately lightweight.",
      "SQLite for a self-contained data layer that is easy to run locally.",
    ],
    implementation: [
      "Food catalogue and nutrition data management, with per-user food logs.",
      "Recommendation engine plus adaptive recommendations that respond to logged behaviour.",
      "Spending prediction, anomaly detection for unusual spending, and budget optimization.",
      "Eating-pattern analytics and a natural-language query interface.",
    ],
    evidence: [
      "All listed features are implemented in the application.",
      "No usage numbers or accuracy figures are claimed: it has not been evaluated with real users.",
    ],
    github: process.env.NEXT_PUBLIC_EATER_GITHUB || "",
    demo: process.env.NEXT_PUBLIC_EATER_DEMO || "",
    layout: "left",
  },
  {
    id: "finsight",
    title: "FinSight AI",
    subtitle: "Credit Risk Analysis & Decision Intelligence",
    outcome:
      "An exploration of responsible, interpretable machine learning for loan decisions.",
    category: "Responsible ML",
    status: "Interactive platform",
    stack: ["Python", "Machine Learning", "Streamlit", "Data Analytics"],
    problem:
      "A loan default score alone does not tell a decision-maker why an applicant is risky, whether the model treats groups fairly, or when it has stopped being reliable. FinSight AI puts those questions next to the prediction.",
    role: "Developer: modelling, analysis modules and the Streamlit interface.",
    decisions: [
      "Pair every prediction with explainability and counterfactual analysis, not just a score.",
      "Treat fairness testing and drift monitoring as first-class features.",
      "Streamlit for fast, interactive exploration by analysts.",
    ],
    implementation: [
      "Loan default prediction with model evaluation and applicant risk assessment.",
      "Explainability and counterfactual analysis.",
      "Fairness testing, policy simulation and model drift monitoring.",
    ],
    evidence: [
      "The platform covers prediction, explanation, fairness, policy and drift in one interface.",
      "Model accuracy, dataset size and business impact are intentionally not quoted.",
    ],
    github: process.env.NEXT_PUBLIC_FINSIGHT_GITHUB || "",
    demo: process.env.NEXT_PUBLIC_FINSIGHT_DEMO || "",
    layout: "right",
  },
  {
    id: "echosafe",
    title: "EchoSafe",
    subtitle: "Harassment Evidence Security Tool",
    outcome:
      "A Chrome extension prototype that captures digital evidence and proves it has not been altered.",
    category: "Security engineering",
    status: "Hackathon prototype (8 hours)",
    stack: ["Chrome Extension MV3", "JavaScript", "Web Crypto API", "SHA-256", "IPFS", "Pinata"],
    problem:
      "Screenshots of online harassment are easy to dispute or alter. EchoSafe captures evidence in one click, records context, and makes later tampering detectable.",
    role: "Developer of the working prototype during an 8-hour hackathon.",
    decisions: [
      "Hash every capture with SHA-256 so any later change breaks verification.",
      "Store evidence on IPFS through Pinata rather than only in the browser.",
      "Record eight forensic metadata fields alongside each capture.",
    ],
    implementation: [
      "One-click screenshot and screen-recording capture, with URL, SSL status, GPS, timestamp and device information.",
      "Case management dashboard with a searchable evidence table and integrity verification.",
      "One-click forensic PDF export.",
      "Resolved three critical Manifest V3 constraints involving Content Security Policy violations and service worker limitations.",
    ],
    evidence: [
      "Integrity verification detected 100% of post-capture tampering in the tested prototype.",
      "This is a prototype: not a certified forensic platform or legally validated evidence system.",
    ],
    github: process.env.NEXT_PUBLIC_ECHOSAFE_GITHUB || "",
    demo: process.env.NEXT_PUBLIC_ECHOSAFE_DEMO || "",
    layout: "wide",
  },
];

export const research = {
  title: "Analysis and Implementation of BERT",
  role: "Research Intern, NLP & Machine Learning",
  institution: "National Institute of Technology Tiruchirappalli",
  supervisor: "Dr. M. Punniyamoorthy, Professor (HAG)",
  period: "May 2026 – June 2026",
  dataset: "IMDb movie reviews (binary sentiment classification)",
  embeddings: ["CLS token", "Mean pooling", "Max pooling"],
  reduction: ["PCA", "Factor Analysis"],
  classifiers: ["Logistic Regression", "SVM", "Random Forest"],
  findings: [
    "Built an end-to-end binary sentiment classification pipeline on BERT embeddings.",
    "Compared six embedding and dimensionality-reduction configurations across three classifiers.",
    "Wrote a thesis report covering the Transformer architecture, BERT, attention mechanisms and the mathematics of backpropagation.",
    "Final performance figures are intentionally not quoted on this page.",
  ],
  pipeline: [
    "IMDb Reviews",
    "BERT Embeddings",
    "Pooling Strategies",
    "Dimensionality Reduction",
    "ML Classifiers",
    "Comparative Evaluation",
  ],
};

export const experience = [
  {
    role: "Research Intern, NLP & Machine Learning",
    org: "NIT Trichy",
    period: "May – Jun 2026",
    summary:
      "Designed and benchmarked a BERT-based sentiment classification pipeline under Dr. M. Punniyamoorthy, and documented the theory in a thesis report.",
  },
  {
    role: "Student Coordinator, Finance & Budgetary",
    org: "Vibrance'26",
    period: "2026",
    summary: "Coordinated finance and budgetary work for the Vibrance'26 student event.",
  },
  {
    role: "Finance Volunteer",
    org: "TechnoVIT 2025",
    period: "2025",
    summary: "Supported finance operations for TechnoVIT 2025.",
  },
];

export const skills = [
  { label: "Programming", items: ["Python", "R", "JavaScript", "SQL", "HTML", "CSS"] },
  {
    label: "Machine Learning & NLP",
    items: ["BERT", "HuggingFace Transformers", "Scikit-learn", "Logistic Regression", "SVM", "Random Forest", "PCA", "Factor Analysis"],
  },
  {
    label: "Data & Analytics",
    items: ["Pandas", "Plotly", "Streamlit", "Excel", "Descriptive Analytics"],
  },
  {
    label: "Development & Tools",
    items: ["Next.js", "React", "Git", "GitHub", "SQLite", "REST APIs", "Web Crypto API", "IPFS", "Pinata"],
  },
];
