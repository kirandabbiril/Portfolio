// Centralized content for the portfolio. Edit this file to update site copy.

export const profile = {
  name: "Kiran Dabbiril",
  roles: ["Business Analyst", "Data Analyst", "Risk Analyst"],
  tagline:
    "Fintech analytics professional turning data into decisions across business, data, risk, and fraud analysis.",
  email: "kirandabbiril2207@gmail.com",
  phone: "+1 (571) 663-5603",
  location: "Fairfax, VA",
  linkedin: "https://www.linkedin.com/in/kiran2207/",
  github: "https://github.com/kirandabbiril",
  githubUsername: "kirandabbiril",
  resumeUrl: "/resume/Kiran_Dabbiril_Resume.pdf",
  photoUrl: "/images/profile.png",
};

export const about = {
  paragraphs: [
    "I'm a business-minded analytics professional with 6+ years connecting customer financial behavior to measurable business outcomes — across banking operations and applied research. My work sits at the intersection of business analytics, data analytics, and risk analytics: understanding what the business needs to decide, finding the data that answers it, and building the model or dashboard that makes the decision repeatable.",
    "At ICICI Bank, I managed a 10,000+ customer privilege banking portfolio and built analytics frameworks for 200+ branches that translated credit performance drivers into recommendations regional leadership could act on. At George Mason University, I've applied the same rigor to public-health and road-safety datasets, and built IntelliRisk AI, a live credit-risk and fraud-detection platform with explainable, audit-ready outputs.",
    "I care about decision-making as much as modeling: a model is only useful if a business stakeholder can trust and act on it. That's why explainability (SHAP), clear data storytelling, and financial risk fluency run through everything I build, alongside the SQL, Python, and BI tooling to deliver it.",
  ],
  pillars: [
    "Business Analytics",
    "Data Analytics",
    "Risk Analytics",
    "Fraud Analytics",
    "Credit Risk",
    "Decision Science",
    "Financial Strategy",
    "Decision Making",
    "Machine Learning",
    "Data Storytelling",
    "Regulatory Compliance",
    "Fintech & Banking",
  ],
};

export const kpis = [
  { label: "Loan Applications Analyzed", value: 307000, suffix: "+", prefix: "", format: "compact" as const },
  { label: "Insurance Claims Evaluated", value: 15000, suffix: "+", prefix: "", format: "compact" as const },
  { label: "Fraud Detection AUC", value: 0.81, suffix: "", prefix: "", format: "decimal" as const },
  { label: "Countries Analyzed", value: 190, suffix: "+", prefix: "", format: "integer" as const },
  { label: "Interactive Dashboards Built", value: 6, suffix: "+", prefix: "", format: "integer" as const },
  { label: "Branches Covered (ICICI)", value: 200, suffix: "+", prefix: "", format: "integer" as const },
];

export const heroDashboard = {
  creditApprovalRate: 76.6,
  fraudDetectionAuc: 81.15,
  riskScore: 42,
  customerSegments: [
    { name: "Low Risk", value: 58, color: "#2ECC71" },
    { name: "Medium Risk", value: 31, color: "#F4B400" },
    { name: "High Risk", value: 11, color: "#FF6B6B" },
  ],
  approvalTrend: [
    { month: "Jan", rate: 68 },
    { month: "Feb", rate: 71 },
    { month: "Mar", rate: 69 },
    { month: "Apr", rate: 74 },
    { month: "May", rate: 73 },
    { month: "Jun", rate: 76 },
    { month: "Jul", rate: 76.6 },
  ],
  shapImportance: [
    { feature: "Credit Score", value: 0.34 },
    { feature: "Income Ratio", value: 0.27 },
    { feature: "Employment Yrs", value: 0.19 },
    { feature: "Loan Amount", value: 0.13 },
    { feature: "Claim History", value: 0.07 },
  ],
};

export type Experience = {
  role: string;
  org: string;
  location: string;
  period: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Research Associate",
    org: "George Mason University",
    location: "Fairfax, VA",
    period: "Aug 2024 — May 2026",
    bullets: [
      "Engineered end-to-end data preprocessing pipelines and regression models (R² = 0.977) in Python and R across WHO and UK Road Safety datasets covering 190+ countries — reducing data inconsistencies by 30% and enabling evidence-based policy recommendations.",
      "Developed an AI-powered anomaly detection auditor (Isolation Forest) across 3 active research projects — cutting manual QA time by 70% and improving downstream model reliability for faculty-led studies.",
      "Redesigned the data visualization curriculum using Tableau, ggplot2, and Quarto — boosting student comprehension by 40% across two cohorts.",
    ],
  },
  {
    role: "Process Analyst — Data Analytics & Risk Intelligence",
    org: "ICICI Bank Pvt. Ltd.",
    location: "India",
    period: "Jan 2020 — Jul 2024",
    bullets: [
      "Managed a portfolio of 10,000+ privilege banking customers — recommended and cross-sold credit card products based on customer financial profiles, consistently ranking top 3 among privilege bankers for credit card acquisition targets.",
      "Analyzed customer spending behavior and financial history to identify high-propensity credit card candidates — designed personalized outreach strategies that drove card adoption and improved customer retention by 15%.",
      "Led cross-functional fraud analytics across 200+ branches using anomaly detection and statistical pattern analysis — surfacing compliance violations and coordinating risk findings with investigation teams across 5 regional clusters.",
      "Designed audit data workflows for 10,000+ loan records per branch; built structured collection frameworks validating data from 25 field appraisers and delivering compliance intelligence reports to regional leadership.",
      "Built an OCR automation pipeline (Python, PDFPlumber, OpenCV) processing 10,000+ monthly billing receipts — reducing manual processing by 8 hours per cycle and cutting data-entry errors by 95%.",
    ],
  },
  {
    role: "Software Engineering Intern",
    org: "Hewlett-Packard (HP)",
    location: "India",
    period: "Jun 2016 — Apr 2018",
    bullets: [
      "Built a full-stack e-commerce platform with optimized relational schemas and tuned SQL queries — reducing page load time by 30% and establishing foundational data modeling expertise.",
    ],
  },
];

export const education = [
  {
    degree: "M.S. in Data Analytics Engineering",
    org: "George Mason University",
    location: "Fairfax, VA",
    period: "May 2026",
  },
  {
    degree: "B.E. in Computer Science",
    org: "Andhra University",
    location: "India",
    period: "Apr 2018",
  },
];

export const skills = {
  "Business Analytics": ["SQL", "Excel", "Power BI", "Tableau", "Stakeholder Reporting", "Requirements Gathering", "KPI Design"],
  "Data Analytics": ["Python", "Pandas", "NumPy", "R", "Quarto", "RMarkdown", "Statistical Modeling"],
  "Risk & Fraud Analytics": ["Credit Risk Scoring", "Fraud Detection", "Anomaly Detection", "Compliance Auditing", "AML/KYC Awareness"],
  "Machine Learning": ["Scikit-learn", "XGBoost", "SHAP", "Isolation Forest", "SMOTE", "Random Forest", "Logistic Regression"],
  "GenAI & LLMs": ["RAG Pipelines", "Llama 3.3 70B", "ChromaDB", "Groq API", "HuggingFace"],
  "Data Visualization": ["Matplotlib", "Plotly", "ggplot2", "Leaflet", "Streamlit Dashboards"],
  "Database & Cloud": ["SQL", "PostgreSQL", "MySQL", "AWS (Lambda, Glue, S3)", "PySpark", "Databricks"],
  "Tools": ["Git", "GitHub", "Streamlit", "Jupyter", "VS Code", "Agile/Scrum"],
};

export const certifications = [
  {
    name: "M.S. Data Analytics Engineering",
    issuer: "George Mason University",
    date: "Expected May 2026",
    blurb: "Graduate coursework in statistical modeling, machine learning, data engineering, and visualization.",
  },
  {
    name: "Credit Risk & Fraud Analytics (Applied)",
    issuer: "IntelliRisk AI — Independent Build",
    date: "2025 – 2026",
    blurb: "End-to-end applied credentialing project: dual ML risk models, SHAP explainability, and a RAG policy assistant trained on real financial datasets.",
  },
  {
    name: "Banking & Risk Intelligence",
    issuer: "ICICI Bank Pvt. Ltd.",
    date: "2020 – 2024",
    blurb: "4+ years of hands-on credit risk, fraud analytics, and compliance audit experience across 200+ branches.",
  },
];

// ---------------- Projects ----------------

export type ProjectSummary = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  github?: string;
  liveDemo?: string;
  metrics: { label: string; value: string }[];
  accentGradient: string;
};

export const projectsSummary: ProjectSummary[] = [
  {
    slug: "intellirisk",
    name: "IntelliRisk AI",
    tagline: "Enterprise Risk Intelligence Platform",
    description:
      "A live, explainable AI platform combining loan-approval risk scoring, insurance fraud detection, and a RAG-powered policy chatbot — built the way JPMorgan, Capital One, and modern fintechs approach financial intelligence.",
    stack: ["Python", "XGBoost", "SHAP", "RAG Chatbot", "Llama 3.3", "Streamlit"],
    github: "https://github.com/kirandabbiril/IntelliRisk-AI",
    liveDemo: "https://intellirisk-ai.streamlit.app/",
    metrics: [
      { label: "Fraud AUC", value: "0.8115" },
      { label: "Loan Approval AUC", value: "0.7656" },
      { label: "RAG Chatbot", value: "Live" },
    ],
    accentGradient: "from-accent to-accent-secondary",
  },
  {
    slug: "crashclarity",
    name: "CrashClarity",
    tagline: "UK Road Safety Analytics",
    description:
      "An executive analytics dashboard turning ~104,000 UK road accident records into severity predictions, hotspot maps, and policy recommendations for transportation and public-safety stakeholders.",
    stack: ["R", "ggplot2", "Plotly", "Leaflet", "randomForest", "Quarto"],
    github: "https://github.com/kirandabbiril/CrashClarity-",
    metrics: [
      { label: "Accident Records", value: "~104,000" },
      { label: "Best Model AUC", value: "0.612" },
      { label: "Countries Context", value: "190+" },
    ],
    accentGradient: "from-accent-secondary to-success",
  },
  {
    slug: "looking-glass-ii",
    name: "Looking Glass II",
    tagline: "Enterprise Metadata Lineage & Visualization Platform",
    description:
      "A capstone platform built for client Digital Designs, tracing upstream/downstream data lineage across 11 enterprise entity types — cutting client onboarding from 8+ hours to under 10 minutes.",
    stack: ["Node.js", "PostgreSQL", "Cytoscape.js", "REST API", "Agile/Scrum"],
    metrics: [
      { label: "Entity Types Traced", value: "11" },
      { label: "Onboarding Time", value: "8h → 10m" },
      { label: "Agile Sprints", value: "5" },
    ],
    accentGradient: "from-success to-accent",
  },
];

export const intelliriskCaseStudy = {
  hero: {
    title: "IntelliRisk AI",
    subtitle: "Enterprise Risk Intelligence Platform",
    description:
      "AI-Powered Loan Approval Intelligence + Insurance Fraud Detection + RAG Chatbot — built with real-world financial data, the same approach used by JPMorgan, Capital One, and modern fintechs.",
    github: "https://github.com/kirandabbiril/IntelliRisk-AI",
    liveDemo: "https://intellirisk-ai.streamlit.app/",
  },
  overview:
    "IntelliRisk AI is an enterprise-grade platform that unifies two financial intelligence modules, a RAG-powered AI policy assistant, and an analytics dashboard into a single system. It demonstrates how a lending or insurance business can move from raw applicant and claims data to a real-time, explainable risk decision — without sacrificing auditability.",
  businessProblem:
    "Lenders and insurers face two connected problems: approving credit profitably without excess default risk, and catching fraudulent claims before payout, all while remaining able to explain every automated decision to regulators, auditors, and customers. Black-box models create compliance exposure; manual review doesn't scale. IntelliRisk AI was built to resolve that tension directly.",
  solution:
    "Two purpose-built ML modules — loan approval risk scoring and insurance fraud detection — sit behind a single Streamlit application, each paired with SHAP explainability so every decision ships with a plain-English reason. A RAG chatbot, grounded in 10 real policy documents via ChromaDB and Llama 3.3 70B, lets a non-technical reviewer ask natural-language questions about why a decision was made, with cited sources and zero hallucination risk on domain questions.",
  dataset: [
    {
      module: "Loan Approval Intelligence",
      source: "Kaggle — Home Credit Default Risk",
      records: "307,511 loan applications",
      features: "122 original → 34 engineered",
      context: "Official Kaggle competition with a $70,000 prize pool",
    },
    {
      module: "Insurance Fraud Detection",
      source: "Kaggle — Oracle Vehicle Claim Fraud Detection",
      records: "15,420 insurance claims",
      features: "33 original → 36 engineered",
      context: "Originally an Oracle Machine Learning real-world case study",
    },
  ],
  methodology: [
    "Cleaned and feature-engineered both datasets, expanding 122 raw loan features into 34 engineered signals (income ratios, employment history, credit utilization) and 33 raw claim features into 36 fraud-relevant signals.",
    "Applied SMOTE to correct the insurance dataset's 6% fraud class imbalance, preventing the model from defaulting to 'never flag fraud.'",
    "Trained and benchmarked three models per module (XGBoost, Random Forest, Logistic Regression) and selected XGBoost as the production model on both, backed by an Isolation Forest anomaly layer for fraud.",
    "Wrapped every prediction in SHAP value computation so the dashboard can show — not just a score, but a ranked, plain-English list of what drove it.",
    "Built a RAG layer: Sentence Transformer embeddings, ChromaDB vector retrieval over 10 policy documents, and Llama 3.3 70B (via Groq) to generate grounded, source-cited answers, with optional voice input/output via Groq Whisper and gTTS.",
  ],
  workflow: [
    "Raw applicant / claim data",
    "Cleaning & feature engineering",
    "Model training & benchmarking (XGBoost vs. RF vs. Logistic)",
    "SHAP explainability layer",
    "Streamlit decision dashboard + RAG policy assistant",
  ],
  modelPerformance: {
    loan: [
      { model: "XGBoost", auc: 0.7656, accuracy: "73%", best: true },
      { model: "Random Forest", auc: 0.7506, accuracy: "73%", best: false },
      { model: "Logistic Regression", auc: 0.6406, accuracy: "59%", best: false },
    ],
    fraud: [
      { model: "XGBoost", auc: 0.8115, accuracy: "Best overall", best: true },
      { model: "Random Forest", auc: 0.7965, accuracy: "Strong recall", best: false },
      { model: "Logistic Regression", auc: 0.7915, accuracy: "Good baseline", best: false },
    ],
  },
  businessImpact: [
    "Gives loan officers a real-time, explainable approve/decline signal instead of a multi-day manual underwriting cycle.",
    "Flags high-risk insurance claims for investigation before payout, with SHAP reasoning investigators can act on immediately rather than re-deriving from raw data.",
    "Reduces compliance exposure: every automated decision ships with an auditable, plain-English explanation rather than a black-box score.",
    "The RAG policy assistant lets non-technical staff self-serve policy questions instead of escalating to a risk analyst, cutting internal turnaround time.",
  ],
  techStack: [
    { name: "Python 3.10", role: "Core language" },
    { name: "XGBoost", role: "Primary ML model — best AUC on both modules" },
    { name: "Scikit-learn", role: "Preprocessing, Random Forest, Logistic Regression" },
    { name: "SHAP", role: "Explainable AI — feature-level reasoning per decision" },
    { name: "SMOTE", role: "Class balancing for the 6% fraud rate" },
    { name: "Isolation Forest", role: "Anomaly detection layer for fraud" },
    { name: "ChromaDB", role: "Vector database for the RAG policy assistant" },
    { name: "Llama 3.3 70B (Groq)", role: "Grounded answer generation" },
    { name: "Streamlit", role: "Decision dashboard & web app" },
    { name: "Plotly", role: "Interactive gauges, bars, and trend charts" },
  ],
};

export const lookingGlassCaseStudy = {
  hero: {
    title: "Looking Glass II",
    subtitle: "Enterprise Metadata Lineage & Visualization Platform",
    description:
      "A capstone platform built for client Digital Designs, letting enterprise users trace upstream and downstream data lineage across 11 entity types without writing a line of SQL.",
    github: undefined as string | undefined,
    liveDemo: undefined as string | undefined,
  },
  overview:
    "Looking Glass II is a metadata-driven web platform built over a 5-sprint Agile capstone engagement for client Digital Designs. It gives both technical and non-technical enterprise users a single place to trace how data flows through their systems — from raw datasets and tables down to individual attributes, dataflows, processing nodes, algorithms, and systems — without manually tracing SQL dependencies.",
  businessProblem:
    "Before Looking Glass II, understanding how a single data attribute moved through Digital Designs' systems required a technical staff member to manually trace SQL joins and pipeline code — a process that could take 8+ hours per new team member or auditor onboarding, and didn't scale as the data estate grew. Business users with valid questions (\"where does this finance figure actually come from?\") had no self-service way to find out.",
  solution:
    "A full-stack metadata lineage platform with two core capabilities: a visual Entity Explorer covering all 11 master-table entity types (datasets, tables, attributes, dataflows, processing nodes, algorithms, systems, and more), rendered as an interactive Cytoscape.js graph; and a Subject Search feature that lets non-technical business users find data assets by plain-language business topic — finance, payroll, product — instead of needing to know the underlying schema.",
  methodology: [
    "Gathered requirements directly from Digital Designs stakeholders across 5 Agile sprints, translating business questions ('where does this number come from?') into a concrete entity-relationship model spanning 11 entity types.",
    "Designed and built a Node.js + PostgreSQL backend exposing a REST API over the metadata graph, supporting many-to-many relationship traversal across entity types.",
    "Built a Subject Search layer mapping business topics (finance, payroll, product) to underlying technical entities across 5 entity types, so non-technical users could search by what they know rather than by schema.",
    "Redesigned the SQL query panel and built a cleaned-up Cytoscape.js graph visualization with improved node labels and tooltips, directly reducing user confusion reported in early sprint demos.",
    "Delivered the platform through full sprint cycles from requirements to client handoff, owning delivery end-to-end rather than a single workstream.",
  ],
  businessImpact: [
    "Cut client onboarding time for understanding data lineage from 8+ hours of manual SQL tracing to under 10 minutes using the visual Entity Explorer.",
    "Expanded platform usability from technical-only to org-wide adoption by letting business users self-serve through Subject Search instead of escalating to engineering.",
    "Improved data transparency and auditability across the enterprise — directly relevant to compliance and audit workflows, the same domain as the ICICI Bank audit work on this resume.",
    "Reduced user confusion in the graph interface through redesigned node labels, tooltips, and a cleaned-up SQL query panel, based on direct stakeholder feedback during sprint reviews.",
  ],
  techStack: [
    { name: "Node.js", role: "Backend application & REST API" },
    { name: "PostgreSQL", role: "Metadata & lineage data store" },
    { name: "Cytoscape.js", role: "Interactive graph visualization" },
    { name: "REST API", role: "Entity & lineage data access layer" },
    { name: "Agile / Scrum", role: "5-sprint delivery methodology" },
  ],
  metrics: [
    { label: "Entity Types Traced", value: "11" },
    { label: "Onboarding Time", value: "8h → 10m" },
    { label: "Agile Sprints", value: "5" },
  ],
  note: "This was a client capstone engagement (Client: Digital Designs) and is not published as a public repository — details here are drawn directly from the project documentation on Kiran's résumé.",
};

export const crashClarityCaseStudy = {
  hero: {
    title: "CrashClarity",
    subtitle: "UK Road Safety Analytics",
    description:
      "A comprehensive machine learning and data visualization project analyzing UK road accident patterns to uncover what makes roads dangerous — and predict severity before it happens.",
    github: "https://github.com/kirandabbiril/CrashClarity-",
  },
  businessProblem:
    "Transportation authorities and insurers need to know where and why serious accidents concentrate — not just that they happen — in order to prioritize infrastructure investment, target enforcement, and price risk accurately. Raw incident logs don't answer 'where should we act first?' on their own.",
  dataset: {
    file: "casualty_statistics.csv",
    records: "~104,258 rows",
    period: "2023 UK Road Accidents (STATS20)",
    variables: "Accident severity, weather conditions, road surface, time of day, urban/rural area, speed limit, junction detail",
  },
  exploratoryAnalysis: [
    { title: "Accident Severity Distribution", insight: "The majority of accidents are mild, with life-threatening cases a small but critical minority — meaning resource allocation should weight investigation effort, not just raw incident counts." },
    { title: "Accidents by Time Band", insight: "Daytime sees the highest volume of accidents, followed closely by evening rush hour — a volume effect tied to traffic density, not just risk per trip." },
    { title: "Weather & Light Conditions", insight: "Fine weather with no wind during daylight accounts for the overwhelming majority of accidents, reflecting how much normal driving happens in good conditions rather than confirming bad weather causes more accidents." },
    { title: "Road Surface Conditions", insight: "Dry roads dominate accident counts; wet or damp roads are second — dangerous conditions are not a prerequisite for accidents to occur." },
  ],
  model: {
    summary: "Five models were benchmarked for accident severity classification, moving from a single weak predictor (weather) to a full-feature model.",
    results: [
      { model: "Multinomial Logistic Regression", type: "Multi-class", auc: "~0.51 per class" },
      { model: "Random Forest (ntree=100)", type: "Multi-class", auc: "~0.50 per class" },
      { model: "Binary Logistic Regression", type: "Binary", auc: "0.5498" },
      { model: "Lasso — 2 Variables", type: "Binary", auc: "0.5514" },
      { model: "Lasso — Full Feature Set", type: "Binary", auc: "0.6120", best: true },
    ],
    note: "All models use an 80/20 train-test split with a fixed seed for reproducibility. The full-feature Lasso model — incorporating speed limit, junction type, and time-of-day — nearly doubles the predictive lift of single-variable weather models.",
  },
  insights: [
    "Weather alone is a weak predictor (AUC ~0.51) — severity classification needs multivariate context, not a single environmental signal.",
    "Dry roads dominate accident counts simply due to higher traffic volume, not because dry conditions are riskier per trip.",
    "Daytime is the peak accident period — counter to the common assumption that night driving is most dangerous.",
    "Speed limit and junction type are the strongest predictors in the full model — concrete levers for infrastructure and enforcement policy.",
  ],
  policyRecommendations: [
    "Prioritize junction redesign and speed-limit review at sites where the full-feature model flags elevated severity risk, rather than relying on raw accident-count heatmaps alone.",
    "Shift enforcement resources to match real exposure: daytime and evening rush hour, where volume — not just risk per trip — drives total harm.",
    "Use the full-feature model's ranked risk factors as an input to capital planning for road infrastructure investment.",
  ],
  businessValue:
    "Translates a public dataset into a decision tool: where to invest in road infrastructure, when to deploy enforcement, and how to communicate risk concentration to non-technical stakeholders — the same analytical pattern that applies directly to claims-severity and underwriting-risk work in insurance.",
  techStack: [
    { name: "R 4.2+", role: "Core analysis language" },
    { name: "tidyverse / dplyr", role: "Data wrangling" },
    { name: "ggplot2", role: "Static visualizations" },
    { name: "plotly", role: "Interactive charts" },
    { name: "leaflet", role: "Interactive accident-hotspot maps" },
    { name: "caret / randomForest / nnet / glmnet", role: "Model training & evaluation" },
    { name: "pROC", role: "ROC curves & AUC scoring" },
    { name: "Quarto", role: "Reproducible report rendering" },
  ],
};
