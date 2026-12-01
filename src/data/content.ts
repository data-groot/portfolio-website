// All site copy lives here. Edit content in this file without touching components.

export const site = {
  name: "Krishna Mihir Tatavarthi",
  firstName: "Krishna",
  lastName: "Mihir",
  surname: "Tatavarthi",
  monogram: "KM.T",
  role: "Data Engineering · Analytics · Data Science",
  taglines: [
    "Pipelines that scale, data you can trust",
    "SQL · Python · Spark · AWS · Tableau",
    "Raw data → Insights → Decisions",
    "From dashboards to predictive models",
  ],
  email: "krishnamihir.t@gmail.com",
  linkedin: "https://www.linkedin.com/in/krishna-mihir-tatavarthi/",
  linkedinLabel: "linkedin.com/in/krishna-mihir-tatavarthi",
  github: "https://github.com/data-groot/",
  githubLabel: "github.com/data-groot",
  location: "Baltimore, MD",
  description:
    "Data professional with 3 years across data engineering, analytics, and data science: scalable pipelines on AWS and Spark, KPI dashboards and pricing models that drive decisions, and published ML research (IEEE, IJARESM). MS Computer Science at UMBC.",
};

export const about = {
  statement:
    "I turn raw data into things people can trust in production: pipelines, dashboards, and models that drive real decisions.",
  paragraphs: [
    "I work across the full data lifecycle, with 3 years of experience in data engineering, analytics, and data science, and I completed my MS in Computer Science at UMBC (GPA 3.93) in 2026. I build the pipelines that move and validate data, analyze it to answer business questions, and model it when a prediction is worth more than a report.",
    "At Maroon Group I turn 100K+ daily hardware test records into validated datasets and made Athena queries up to 73% faster. Improving Mode Analytics dashboards is part of that daily work: I sit with the people who depend on them, hear what slows them down, and turn that feedback into faster queries and clearer reports. At VelocitiPM I built Kafka and SNS/SQS pipelines feeding 30+ AI agents.",
    "My roots are in analytics. At Red.Health I analyzed fleet, trip, and financial data across 400+ ambulances and 550+ cities, building the pricing model and Tableau reporting that leadership used to make decisions. That is why I care as much about who uses the data as about how it gets there.",
    "On the data science side, I've published ML research on detecting machine-generated text (IEEE) and health insurance fraud (IJARESM), and as a Graduate Research Assistant at UMBC I lifted pulsar detection recall from 82.3% to 89.6% on heavily imbalanced telescope data. Rigorous modeling with a real-world stake is the work I enjoy most.",
  ],
  facts: [
    { label: "Experience", value: "3 years · Engineering, analytics, data science" },
    { label: "MS Computer Science", value: "UMBC · GPA 3.93 · 2026" },
    { label: "B.Tech Computer Science", value: "SRM University AP · 2024" },
    { label: "Research", value: "2 papers published · IEEE, IJARESM" },
    {
      label: "Certifications",
      value: "Azure Fundamentals · Power Platform Fundamentals · Amazon ML Summer School",
    },
    { label: "Based in", value: "Baltimore, MD" },
  ],
};

export type SkillCategory = {
  id: string;
  label: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "lang",
    label: "Programming",
    skills: [
      "Python",
      "SQL",
      "PySpark",
      "R",
      "JavaScript",
      "Bash",
      "Java",
      "Pandas",
      "NumPy",
    ],
  },
  {
    id: "data",
    label: "Data Engineering",
    skills: [
      "Apache Spark",
      "Apache Kafka",
      "Apache Airflow",
      "dbt",
      "ETL/ELT",
      "Apache Iceberg",
      "Data Modeling",
      "Hadoop",
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Platforms",
    skills: [
      "AWS S3",
      "AWS Glue",
      "AWS Athena",
      "AWS Lambda",
      "AWS SNS/SQS",
      "AWS EC2",
      "GCP BigQuery",
      "GCP Vertex AI",
      "Snowflake",
      "Azure",
    ],
  },
  {
    id: "db",
    label: "Databases",
    skills: ["PostgreSQL", "Supabase", "MongoDB"],
  },
  {
    id: "bi",
    label: "Analytics & BI",
    skills: [
      "Tableau",
      "Power BI",
      "Mode Analytics",
      "Excel",
      "KPI Reporting",
      "A/B Testing",
      "Cohort & Funnel Analysis",
      "SPC/CPK",
    ],
  },
  {
    id: "ml",
    label: "ML & Data Science",
    skills: [
      "scikit-learn",
      "PyTorch",
      "TensorFlow/Keras",
      "Feature Engineering",
      "Imbalanced Learning (SMOTE)",
      "Model Evaluation",
      "Hugging Face",
      "Transformers",
      "LangChain",
      "LangGraph",
      "Anthropic Claude",
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    skills: ["Terraform", "Docker", "Kubernetes", "Git", "CI/CD"],
  },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  tag: string;
  blurb: string;
  details: string[];
  stack: string[];
  metrics: { value: string; label: string }[];
  links?: { label: string; href: string; primary?: boolean }[];
};

export const projects: Project[] = [
  {
    id: "pipelinepulse",
    index: "01",
    title: "PipelinePulse",
    tag: "Real-time data pipeline observability platform",
    blurb:
      "Real-time observability for data pipelines that catches bad data and failed runs before anyone downstream notices.",
    details: [
      "Engineered a data-quality monitoring platform with FastAPI, PostgreSQL, Airflow, and dbt on a bronze → silver → gold medallion design, handling 10,000+ events per day at sub-200ms latency.",
      "Automated quality checks flag and catch bad data before it propagates downstream; a live Next.js dashboard streams pipeline health over WebSockets with anomaly alerting.",
      "Containerized with Docker and shipped through Kubernetes with GitHub Actions CI/CD, cutting failure detection from hours to under 10 seconds.",
    ],
    stack: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Airflow",
      "dbt",
      "Docker",
      "Kubernetes",
    ],
    metrics: [
      { value: "10k+", label: "events / day" },
      { value: "<10s", label: "failure detection" },
      { value: "<200ms", label: "event latency" },
    ],
    links: [
      {
        label: "Live demo",
        href: "https://pipelinepulse-web-573829805060.us-central1.run.app/",
        primary: true,
      },
      {
        label: "View on GitHub",
        href: "https://github.com/data-groot/PipelinePulse",
      },
    ],
  },
  {
    id: "pulsar",
    index: "02",
    title: "Pulsar Classification",
    tag: "Data science · Graduate Research Assistant",
    blurb:
      "Production-ready ML pipeline that finds real pulsars in radio telescope survey data drowning in noise.",
    details: [
      "End-to-end pipeline on the HTRU2 pulsar candidate dataset covering ingestion, feature engineering, and reproducible stratified evaluation with Python, scikit-learn, and Pandas, built as a Graduate Research Assistant at UMBC in coordination with Dr. Milton Halem, formerly of NASA.",
      "Tackled severe class imbalance with SMOTE, lifting pulsar recall from 82.3% to 89.6% at 0.97 ROC-AUC.",
      "Independently validated by astrophysicist Gnanesh (postdoctoral researcher) on unseen observational data, holding up at 91% accuracy outside the benchmark set.",
      "Shipped as a Streamlit app on a FastAPI backend, containerized with Docker for reproducible deployment.",
    ],
    stack: ["Python", "scikit-learn", "Pandas", "SMOTE", "Streamlit", "FastAPI", "Docker"],
    metrics: [
      { value: "89.6%", label: "pulsar recall (from 82.3%)" },
      { value: "0.97", label: "ROC-AUC" },
      { value: "91%", label: "accuracy on independent data" },
    ],
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/data-groot/pulsar-star-prediction-service",
      },
    ],
  },
  {
    id: "systematlas",
    index: "03",
    title: "SystemAtlas AI",
    tag: "AI engineering intelligence platform",
    blurb:
      "Indexes a whole codebase, its databases, and its datasets into one evidence-backed knowledge graph, then answers questions about how the system fits together with real file-and-line proof instead of LLM guesses.",
    details: [
      "Full-stack platform (Node.js, Express, React) that statically indexes JavaScript, TypeScript, and Python repositories, SQL schemas, and CSV datasets into a cross-layer knowledge graph, tracing any value across seven layers from a frontend component down to the exact database column, with file and line evidence on every hop.",
      "Architected a multi-agent system (LangGraph, LangChain) where a supervisor routes each question to parallel specialist agents for repositories, architecture, and datasets, invoking typed tools validated by Zod schemas.",
      "Cut hallucinations with a deliberately non-LLM verification agent that re-checks every claim against the static index before composing an answer, labeling any hop it cannot confirm as unverified rather than inventing it.",
      "Designed a resilient four-tier fallback pipeline (multi-agent → single ReAct agent → grounded completion → deterministic template) so the system stays evidence-backed and functional even without an LLM key, with model-agnostic failover between Anthropic and Gemini in production.",
      "Deployed to production on Google Cloud Run (Docker, Artifact Registry, Secret Manager) with Firebase authentication and per-user isolated workspaces, engineered safe by construction: a read-only single-SELECT SQL gate, read-only database connections, and sandboxed upload handling.",
      "Added Blast Radius change-impact analysis (a reverse-dependency traversal of the graph that ranks every file a change would touch by risk) and a no-signup guest mode: Firebase anonymous sessions in a 30-minute, temp-storage-only workspace with per-session and per-IP quotas, purged automatically on expiry.",
    ],
    stack: [
      "Node.js",
      "React",
      "LangGraph",
      "LangChain",
      "Google Cloud Run",
      "Firebase",
      "Docker",
    ],
    metrics: [
      { value: "7", label: "layers traced end to end" },
      { value: "3", label: "parallel specialist agents" },
      { value: "4", label: "fallback tiers, LLM optional" },
      { value: "0", label: "unverified hops passed as fact" },
    ],
    links: [
      {
        label: "Live demo",
        href: "https://systematlas-300725924484.us-central1.run.app/",
        primary: true,
      },
      {
        label: "View on GitHub",
        href: "https://github.com/data-groot/System-Atlas-AI",
      },
    ],
  },
  {
    id: "medical",
    index: "04",
    title: "Pneumonia Detection",
    tag: "Deep learning · chest X-ray classification",
    blurb:
      "Detecting pneumonia in chest X-rays with deep learning: a custom CNN baseline benchmarked against three transfer-learning backbones.",
    details: [
      "Trained on 5,000+ labeled chest X-ray scans to distinguish pneumonia-positive from healthy lungs; a custom 4-block CNN baseline with dropout regularization reached 97% accuracy and 0.9949 AUC-ROC.",
      "Benchmarking DenseNet121 (the architecture behind Stanford's CheXNet), EfficientNetB3, and ResNet50V2 via transfer learning, comparing the clinical metrics that matter: precision, recall, and AUC-ROC.",
      "Built with a reproducible training/evaluation pipeline: modular data loading with augmentation, training callbacks, and automated confusion-matrix and ROC reporting.",
    ],
    stack: [
      "Python",
      "TensorFlow/Keras",
      "OpenCV",
      "DenseNet121",
      "EfficientNetB3",
      "ResNet50V2",
    ],
    metrics: [
      { value: "97%", label: "baseline CNN accuracy" },
      { value: "0.9949", label: "AUC-ROC" },
      { value: "5k+", label: "chest X-rays" },
    ],
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/data-groot/Pneumonia-Detection-Deep-Learning",
      },
    ],
  },
  {
    id: "fraud",
    index: "05",
    title: "Health Insurance Fraud Detection",
    tag: "Publication · IJARESM 2023",
    blurb:
      "Published research applying machine learning to health insurance claims, surfacing the anomalous provider billing behavior that signals fraud.",
    details: [
      "Tatavarthi, K. M. (co-author), “Fraud Detection in Health Insurance Claims Using ML,” International Journal of All Research Education & Scientific Methods (IJARESM), Vol. 11, Issue 11, 2023, pp. 1740–1745.",
      "Applied supervised classification over claims data to flag providers whose billing patterns deviate from their peers, targeting the fraudulent claims that drive up costs across the healthcare system.",
      "Covered the full applied pipeline: cleaning and encoding messy claims records, engineering provider-level behavioral features, and evaluating models on heavily imbalanced data where genuine fraud is rare.",
    ],
    stack: ["Python", "scikit-learn", "Pandas", "Classification"],
    metrics: [{ value: "IJARESM", label: "Vol. 11, Issue 11 · 2023" }],
    links: [
      {
        label: "Read the paper",
        href: "https://www.ijaresm.com/uploaded_files/document_file/Harsha_Rajendraxv9A.pdf",
        primary: true,
      },
    ],
  },
  {
    id: "ieee",
    index: "06",
    title: "Machine-Generated Text Detection",
    tag: "IEEE publication · ICEC 2024",
    blurb:
      "Published NLP research: an LSTM/BERT detector that separates machine-written text from human writing at 99.16% accuracy.",
    details: [
      "Tatavarthi, K. M., “Detection of Machine Generated Text Using LLMs,” IEEE International Conference on Electronics & Computing (ICEC), 2024.",
      "Designed and trained an LSTM/BERT detection model achieving 99.16% accuracy distinguishing machine-generated from human-written content, a defense-relevant capability as LLM output floods the web.",
      "The research also explored the network-security side of the same problem, applying ML-based classification to DDoS attack detection.",
    ],
    stack: ["Python", "PyTorch", "BERT", "LSTM", "NLP"],
    metrics: [{ value: "99.16%", label: "detection accuracy" }],
    links: [
      {
        label: "Read on IEEE Xplore",
        href: "https://ieeexplore.ieee.org/document/10837481",
        primary: true,
      },
    ],
  },
];

export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  location: string;
  dates: string;
  bullets: string[];
  stack: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "maroon",
    role: "Data Engineer",
    company: "Maroon Group, Inc",
    location: "Miami, FL",
    dates: "Aug 2025 – Present",
    bullets: [
      "Built AWS Glue-scheduled pipelines with Python and PySpark that transform 100K+ daily hardware test records across 80+ tables into validated datasets stored in S3 and queried through Athena.",
      "Improved Athena query runtimes by up to 73% with partition pruning, early filtering, optimized joins, and Iceberg tables, extending reporting history from 3 to 6 months.",
      "Engineered reusable test-data workflows across 10+ reporting pipelines using S3, AWS Glue, PySpark, and Athena, supporting test-quality and performance analysis across 23 LIDAR test plans.",
      "Reduced exploratory SQL development time by 60% by integrating Anthropic Claude with schema metadata and join relationships to generate multi-table Athena query drafts across 80+ tables.",
    ],
    stack: ["Python", "PySpark", "AWS Glue", "Athena", "S3", "Iceberg", "Anthropic Claude"],
  },
  {
    id: "velociti",
    role: "Data Engineer",
    company: "VelocitiPM",
    location: "Phoenix, AZ",
    dates: "Feb 2026 – Jun 2026",
    bullets: [
      "Architected event-driven data pipelines using Python, Go, Kafka, AWS SNS/SQS, and Lambda, supporting 12+ workflows across 30+ AI agents while reducing P95 latency by 85%.",
      "Developed end-to-end ETL/ELT and RAG workflows covering ingestion, validation, model registry, automated re-indexing, and monitoring, cutting incident resolution time from six hours to 30 minutes.",
      "Enabled initiative scoring, theme linking, document ingestion, and structured AI-generated artifacts by designing PostgreSQL and Supabase data models, RPCs, and validation rules.",
      "Standardized AWS infrastructure with Terraform and CI/CD, enabling reproducible deployments and increasing release cadence by 4x.",
    ],
    stack: ["Python", "Go", "Kafka", "AWS SNS/SQS", "Lambda", "Supabase", "Terraform"],
  },
  {
    id: "gra",
    role: "Graduate Research Assistant",
    company: "UMBC",
    location: "Baltimore, MD",
    dates: "Jan 2025 – May 2025",
    bullets: [
      "Conducted pulsar candidate classification research on the HTRU2 radio telescope survey dataset in coordination with Dr. Milton Halem (formerly of NASA), building an end-to-end ML pipeline with SMOTE-based imbalance handling that lifted recall from 82.3% to 89.6% at 0.97 ROC-AUC.",
      "Validated the trained models beyond the benchmark dataset in collaboration with astrophysicist Gnanesh (postdoctoral researcher), who stress-tested them on independent observational data where the models held up at 91% accuracy.",
    ],
    stack: ["Python", "scikit-learn", "Pandas", "SMOTE"],
  },
  {
    id: "redhealth",
    role: "Data Analyst",
    company: "Red.Health",
    location: "Hyderabad, India",
    dates: "May 2022 – May 2024",
    bullets: [
      "Achieved 85% fleet utilization by analyzing 100K+ trip and vehicle records with SQL, Python, and PySpark to identify coverage gaps and optimize scheduling across 400+ ambulances.",
      "Increased product margin to 31% by building a cost-per-kilometer pricing model in SQL and Python, incorporating fuel, maintenance, driver, vehicle, and route costs.",
      "Contributed to a 19% increase in profitability by integrating trip and financial data to analyze cost-per-trip and revenue margins, driving pricing and cost-control decisions with executive leadership.",
      "Centralized KPI reporting across 550+ cities and 300+ hospitals by transforming fleet, trip, financial, and customer data with SQL, Python, and PySpark into interactive Tableau dashboards.",
    ],
    stack: ["SQL", "Python", "PySpark", "Tableau"],
  },
];
