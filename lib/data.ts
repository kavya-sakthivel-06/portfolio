// All portfolio content lives here. Edit this file, not the components.

export type Project = {
  id: "eater" | "finsight" | "echosafe";
  title: string;
  subtitle: string;
  category: string;
  status: string;
  stack: string[];
  summary: string[]; // short paragraphs under the title
  built: string[]; // "What I built" bullets
  aside?: string; // optional extra sentence below the bullets
  github: string;
  demo: string;
  layout: "left" | "right" | "wide";
};

export const projects: Project[] = [
  {
    id: "eater",
    title: "EATER",
    subtitle: "VIT Chennai Canteen Analytics Platform",
    category: "Full-stack analytics",
    status: "Full-stack application",
    stack: ["Next.js", "React", "JavaScript", "SQLite", "Python", "NLP", "Machine Learning"],
    summary: [
      "A full-stack platform for exploring campus food, nutrition, eating patterns, and spending.",
      "I built EATER around food and transaction data, combining a canteen catalogue with user food logs to generate recommendations and spending insights.",
    ],
    built: [
      "A Next.js + React application with REST API routes and SQLite",
      "Cosine-similarity recommendations for finding similar food options",
      "Linear regression for spending prediction",
      "Anomaly detection for unusual spending patterns",
      "Budget optimisation and adaptive recommendations",
      "Eating-pattern analytics from food and transaction data",
      "A natural-language query interface using keyword-based intent matching",
    ],
    github: process.env.NEXT_PUBLIC_EATER_GITHUB || "",
    demo: process.env.NEXT_PUBLIC_EATER_DEMO || "",
    layout: "left",
  },
  {
    id: "finsight",
    title: "FinSight AI",
    subtitle: "Credit Risk Analysis & Decision Intelligence",
    category: "Machine learning",
    status: "Interactive platform",
    stack: ["Python", "Scikit-learn", "Streamlit", "Pandas", "Machine Learning", "Data Analytics"],
    summary: [
      "A machine-learning platform for analysing loan default risk and exploring how model-driven decisions can be evaluated and challenged.",
      "The project goes beyond a simple risk prediction by adding tools for understanding model behaviour and testing how decisions change under different conditions.",
    ],
    built: [
      "Loan default prediction and applicant risk assessment",
      "Model evaluation and explainability",
      "Counterfactual analysis for exploring alternative outcomes",
      "Fairness testing",
      "Policy simulation",
      "Model drift monitoring",
      "Interactive analysis using Streamlit",
    ],
    github: process.env.NEXT_PUBLIC_FINSIGHT_GITHUB || "",
    demo: process.env.NEXT_PUBLIC_FINSIGHT_DEMO || "",
    layout: "right",
  },
  {
    id: "echosafe",
    title: "EchoSafe",
    subtitle: "Harassment Evidence Security Tool",
    category: "Security",
    status: "Hackathon prototype (8 hours)",
    stack: ["JavaScript", "Chrome Extension MV3", "Web Crypto API", "SHA-256", "IPFS", "Pinata"],
    summary: [
      "A Chrome extension prototype for capturing online-harassment evidence and checking whether captured files have been altered.",
      "Built during an 8-hour hackathon, the extension captures screenshots and screen recordings and attaches forensic metadata to each capture before generating a tamper-evident record.",
    ],
    built: [
      "One-click screenshot and screen-recording capture",
      "8 metadata fields including URL, SSL status, GPS, timestamp, and device information",
      "SHA-256 hashing with the Web Crypto API",
      "Tamper detection for captured evidence",
      "IPFS storage through Pinata",
      "Searchable evidence management dashboard",
      "Integrity verification",
      "One-click forensic PDF export",
    ],
    aside: "I also had to work around three Chrome MV3 constraints involving CSP and service-worker limitations.",
    github: process.env.NEXT_PUBLIC_ECHOSAFE_GITHUB || "",
    demo: process.env.NEXT_PUBLIC_ECHOSAFE_DEMO || "",
    layout: "wide",
  },
];

export const research = {
  title: "Analysis and Implementation of BERT",
  role: "Research Intern, NLP & Machine Learning",
  institution: "NIT Trichy",
  supervisor: "Dr. M. Punniyamoorthy, Professor (HAG)",
  period: "May 2026 – June 2026",
  dataset: "IMDb movie reviews (binary sentiment classification)",
  intro: [
    "During my internship at NIT Trichy, I worked on an NLP pipeline for binary sentiment classification using the IMDb movie review dataset.",
    "I compared three ways of extracting embeddings from BERT (CLS token, mean pooling, and max pooling) and combined them with PCA and Factor Analysis before evaluating classical machine-learning classifiers.",
  ],
  embeddings: ["CLS", "Mean pooling", "Max pooling"],
  reduction: ["PCA", "Factor Analysis"],
  classifiers: ["Logistic Regression", "SVM", "Random Forest"],
  findings: [
    "A comparative analysis across six embedding-reduction configurations.",
    "A thesis report covering BERT, Transformer architecture, attention mechanisms, and the mathematical foundations behind backpropagation.",
  ],
  worked: ["BERT", "HuggingFace", "Python", "Scikit-learn", "PCA", "Factor Analysis", "NLP"],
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
    role: "Student Coordinator, Finance & Budgetary",
    org: "Vibrance'26 · VIT Chennai",
    period: "2025 – 2026",
    summary: "Worked on finance and budget coordination for a university fest with 20,000+ participants.",
    points: [
      "Managed and tracked budgets across sports tournaments and ProShows",
      "Compiled financial data into structured stakeholder reports using Excel and Python",
      "Used financial modelling to forecast and control costs",
      "Coordinated with multiple teams on resource allocation and expenditure tracking",
      "Presented budget summaries to leadership under tight event timelines",
    ],
  },
  {
    role: "Finance Volunteer",
    org: "TechnoVIT 2025 · VIT Chennai",
    period: "2025",
    summary: "Supported financial planning and expense tracking for a 20,000+ participant technical fest.",
    points: [
      "Prepared structured financial summaries",
      "Assisted with resource allocation across teams",
      "Coordinated with multiple groups to maintain accurate expenditure records",
      "Supported financial reporting during the event",
    ],
  },
];

export const now = [
  { k: "Learning", v: "Data Structures & Algorithms, software engineering" },
  { k: "Building", v: "Full-stack and ML projects" },
  { k: "Working with", v: "Python · JavaScript · SQL" },
  { k: "Based in", v: "Chennai, India" },
  { k: "Looking for", v: "Opportunities to work on software, AI, and data problems" },
];

export const skills = [
  { label: "Build", items: ["Python", "JavaScript", "SQL", "HTML/CSS", "React", "Next.js"] },
  {
    label: "Data & ML",
    items: ["Pandas", "Scikit-learn", "Streamlit", "Plotly", "BERT", "HuggingFace", "PCA", "Factor Analysis"],
  },
  {
    label: "Systems & Tools",
    items: ["REST APIs", "SQLite", "Git/GitHub", "VS Code", "Jupyter", "Web Crypto API", "IPFS/Pinata"],
  },
  { label: "Currently getting better at", items: ["Data Structures & Algorithms", "Java", "Software Engineering"] },
];

export const education = {
  school: "VIT Chennai",
  degree: "Integrated M.Tech, Business Analytics",
  status: "Currently pursuing",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Statistics",
    "Business Analytics",
    "Financial Analysis",
  ],
};
