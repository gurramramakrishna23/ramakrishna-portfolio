export type ProjectCategory =
  | "Full-Stack & AI"
  | "Data & ML"
  | "Computer Vision"
  | "Web";

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: ProjectCategory;
  featured?: boolean;
  summary: string;
  overviewHeadline: string;
  overviewParagraphs: string[];
  tags: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  highlights: string[];
  features: ProjectFeature[];
  workflow: ProjectWorkflowStep[];
}

export const SITE_URL = "https://ramakrishna-portfolio-drab.vercel.app";

export const PROFILE = {
  brand: "RK.",
  name: "Gurram Ramakrishna",
  shortName: "Ramakrishna",
  role: "Computer Science & Data Science Student",
  availability: "Open to SWE, Data & AI Internships",
  location: "Hyderabad, India · Remote Ready",
  email: "gurramramakrishna79@gmail.com",
  github: "https://github.com/gurramramakrishna23",
  linkedin: "https://linkedin.com/in/gurram-rama-krishna-678b45375",
  resumePath: "/resume.pdf",
  heroHeadlineTop: "Building practical",
  heroHeadlineAccent: "AI, data & web systems.",
  heroSummary:
    "B.Tech Computer Science student focused on full-stack engineering, machine learning, and data workflows—turning complex problems into fast, usable software.",
  aboutHeadline: "Code, structured data, and real-world utility.",
  aboutBody:
    "I'm pursuing a B.Tech in Computer Science at Kasireddynarayanareddy College of Engineering and Research. I enjoy working across the full stack—from designing clean Next.js interfaces and FastAPI services to building Python data pipelines, Streamlit analytics dashboards, and OpenCV computer vision tools.",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Credentials", href: "/#credentials" },
  { label: "Contact", href: "/#contact" },
] as const;

export const HERO_METRICS = [
  { value: "600+", label: "CodeChef Problems" },
  { value: "30", label: "LeetCode Problems" },
  { value: "8.5", label: "B.Tech CGPA" },
  { value: "5", label: "Shipped Projects" },
] as const;

export const SKILL_GROUPS = [
  {
    index: "01",
    title: "Languages",
    description: "Core programming and query foundations for systems and data work.",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "C", "R"],
  },
  {
    index: "02",
    title: "Web & Backend",
    description: "End-to-end interfaces, REST APIs, and reproducible containers.",
    items: ["Next.js", "React", "FastAPI", "Tailwind CSS", "SQLAlchemy", "Docker"],
  },
  {
    index: "03",
    title: "Data & Analytics",
    description: "Cleaning, profiling, querying, and interactive visual reporting.",
    items: ["Pandas", "Streamlit", "MongoDB", "SQLite", "Power BI", "Excel"],
  },
  {
    index: "04",
    title: "AI & Computer Vision",
    description: "Applied modeling, face recognition pipelines, and developer tooling.",
    items: ["Scikit-learn", "OpenCV", "InsightFace", "Matplotlib", "Git", "GitHub"],
  },
] as const;

export const EXPERIENCE = {
  period: "SEP 2026 — OCT 2026",
  role: "Data Analyst Intern",
  company: "SWYNEX Technologies",
  mode: "Remote",
  summary:
    "Completed a Data & AI internship focused on structured analytics assignments, automated dataset cleaning, exploratory analysis, and interactive dashboard delivery.",
  highlights: [
    "Cleaned and standardized messy tabular datasets for downstream reporting",
    "Built interactive Python and Streamlit visual workflows for data exploration",
    "Translated raw metrics into clear, decision-ready summaries",
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "vidyavaani",
    number: "01",
    title: "VidyaVaani — Multilingual Scholarship Assistant",
    shortTitle: "VidyaVaani",
    tagline: "Voice-first Telugu, Hindi & English scholarship discovery platform",
    category: "Full-Stack & AI",
    featured: true,
    summary:
      "A voice-first multilingual web platform built with Next.js 15, FastAPI, SQLAlchemy, and Docker that helps Indian students check scholarship eligibility, inspect verified official sources, and manage application checklists.",
    overviewHeadline: "Making scholarship discovery accessible by voice.",
    overviewParagraphs: [
      "Official scholarship portals are fragmented across central and state portals and are often difficult to navigate for students more comfortable speaking Telugu or Hindi.",
      "VidyaVaani combines browser-native Web Speech API voice input and speech synthesis with a deterministic FastAPI eligibility engine grounded in SQLite—explaining matched criteria, missing profile fields, and verified government links without requiring paid API keys.",
      "Packaged with multi-container Docker Compose orchestration so the full Next.js frontend and FastAPI backend boot cleanly on a single command.",
    ],
    tags: ["Next.js 15", "FastAPI", "TypeScript", "SQLite", "Docker"],
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "FastAPI",
      "SQLAlchemy",
      "Pydantic",
      "SQLite",
      "Web Speech API",
      "Docker Compose",
    ],
    githubUrl: "https://github.com/gurramramakrishna23/vidyavaani1",
    highlights: [
      "Supports Telugu (te-IN), Hindi (hi-IN), and English (en-IN) voice & text queries",
      "Explains matched, unmatched, and missing student eligibility criteria transparently",
      "Separates verified official government portals from unverified and demo records",
    ],
    features: [
      {
        title: "Multilingual Voice Guide",
        description:
          "Speech-to-text capture with interim transcripts, spoken TTS replies, and Tenglish/Hinglish quick prompts.",
      },
      {
        title: "Transparent Eligibility Engine",
        description:
          "Deterministic rule matching across state, education level, course, income limit, category, and academic percentage.",
      },
      {
        title: "Saved Schemes & Checklists",
        description:
          "Per-student bookmarking, one-click document checklist sync from saved schemes, and SQLite persistence.",
      },
      {
        title: "Containerized Architecture",
        description:
          "Docker Compose setup with FastAPI health checks, persistent SQLite volume, and Next.js production build.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Speak or Type",
        description: "Student shares profile details or asks a question in Telugu, Hindi, or English.",
      },
      {
        step: "02",
        title: "Match Criteria",
        description: "FastAPI evaluates eligibility rules and extracts profile fields deterministically.",
      },
      {
        step: "03",
        title: "Verify Sources",
        description: "Displays verified official portal badges alongside transparent match explanations.",
      },
      {
        step: "04",
        title: "Track Documents",
        description: "Saves target scholarships and syncs required documents into a live checklist.",
      },
    ],
  },
  {
    slug: "data-cleaning-dashboard",
    number: "02",
    title: "Data Cleaning & Quality Platform",
    shortTitle: "Data Cleaning Dashboard",
    tagline: "Interactive Streamlit workspace for dataset inspection, cleaning & SQL analysis",
    category: "Data & ML",
    summary:
      "An end-to-end Streamlit application for uploading CSV/Excel files, detecting missing values or formatting issues, cleaning columns, running SQL queries, and exporting analysis-ready datasets.",
    overviewHeadline: "From messy spreadsheets to analysis-ready datasets.",
    overviewParagraphs: [
      "Real-world CSV and Excel datasets frequently suffer from missing values, duplicate rows, inconsistent casing, invalid emails, and mixed types.",
      "This platform streamlines early-stage data preparation by combining automated profiling, interactive cleaning operations, SQL querying, and Plotly visualizations inside a live Streamlit web app.",
    ],
    tags: ["Python", "Pandas", "Streamlit", "SQL", "Plotly"],
    techStack: [
      "Python",
      "Pandas",
      "Streamlit",
      "Plotly",
      "SQLAlchemy",
      "OpenPyXL",
      "Git",
    ],
    githubUrl: "https://github.com/gurramramakrishna23/data-entry-cleaning-dashboard",
    liveUrl: "https://data-entry-cleaning-dashboard.streamlit.app/",
    liveLabel: "Open Live App",
    highlights: [
      "Deployed live on Streamlit Community Cloud with interactive demo datasets",
      "Supports CSV and Excel upload, schema inspection, and automated cleaning rules",
      "Includes built-in SQL query exploration and cleaned dataset export",
    ],
    features: [
      {
        title: "Dataset Profiling",
        description:
          "Inspect row counts, column data types, null distributions, duplicates, and formatting anomalies.",
      },
      {
        title: "Interactive Cleaning",
        description:
          "Standardize column names, handle missing values, deduplicate records, and validate field formats.",
      },
      {
        title: "SQL Query Console",
        description:
          "Run SQL queries directly against prepared datasets to slice and aggregate records.",
      },
      {
        title: "Visual Charts & Export",
        description:
          "Generate interactive Plotly distributions and download clean, analysis-ready files.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Upload",
        description: "Import raw CSV or Excel data or load the built-in sample dataset.",
      },
      {
        step: "02",
        title: "Inspect",
        description: "Surface missing cells, duplicates, and type mismatches immediately.",
      },
      {
        step: "03",
        title: "Clean",
        description: "Apply targeted cleaning steps to normalize values and schemas.",
      },
      {
        step: "04",
        title: "Analyze & Export",
        description: "Explore charts or SQL outputs and export the cleaned dataset.",
      },
    ],
  },
  {
    slug: "smart-attendance-tracker",
    number: "03",
    title: "Smart Attendance Tracker",
    shortTitle: "Smart Attendance Tracker",
    tagline: "Real-time facial recognition attendance automation with OpenCV & InsightFace",
    category: "Computer Vision",
    summary:
      "A Python computer-vision attendance system powered by OpenCV, InsightFace, and BlazeFace detection to register student faces and log session attendance automatically.",
    overviewHeadline: "Automating classroom attendance with computer vision.",
    overviewParagraphs: [
      "Manual roll calls waste class time and introduce transcription errors. Smart Attendance Tracker replaces manual entry with live camera face detection and embedding matching.",
      "Built with Python, OpenCV, InsightFace, and a local database layer to manage student registration, face embeddings, and structured attendance records.",
    ],
    tags: ["Python", "OpenCV", "InsightFace", "SQLite"],
    techStack: [
      "Python",
      "OpenCV",
      "InsightFace",
      "BlazeFace TFLite",
      "Computer Vision",
      "Database Management",
    ],
    githubUrl: "https://github.com/gurramramakrishna23/smart-attendance-tracker",
    highlights: [
      "Captures and stores facial embeddings per student during registration",
      "Matches live camera frames against enrolled students in real time",
      "Persists attendance logs and prevents duplicate daily entries",
    ],
    features: [
      {
        title: "Student Enrollment",
        description:
          "Register student metadata and capture face embeddings for accurate session matching.",
      },
      {
        title: "Real-Time Recognition",
        description:
          "Detect faces from live webcam frames and match embeddings against registered profiles.",
      },
      {
        title: "Automated Logging",
        description:
          "Mark attendance timestamps automatically while guarding against duplicate check-ins.",
      },
      {
        title: "Database Storage",
        description:
          "Store enrolled student records and daily attendance logs in a structured database.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Register",
        description: "Enroll student details and extract facial embeddings.",
      },
      {
        step: "02",
        title: "Detect",
        description: "Locate faces in real-time webcam frames.",
      },
      {
        step: "03",
        title: "Identify",
        description: "Compute similarity against registered face embeddings.",
      },
      {
        step: "04",
        title: "Record",
        description: "Write verified attendance entries to the database.",
      },
    ],
  },
  {
    slug: "titanic-survival-prediction",
    number: "04",
    title: "Titanic Survival Prediction",
    shortTitle: "Titanic Survival Prediction",
    tagline: "End-to-end Scikit-learn classification pipeline with interactive Streamlit UI",
    category: "Data & ML",
    summary:
      "A complete machine learning workflow covering exploratory data analysis, feature preprocessing, model training with Scikit-learn, serialized inference with Joblib, and a Streamlit prediction interface.",
    overviewHeadline: "Turning passenger features into survival probabilities.",
    overviewParagraphs: [
      "Designed as an end-to-end applied ML pipeline—from repeatable data ingestion and visual EDA charts to trained classifier persistence.",
      "The Streamlit interface lets users input passenger attributes (class, sex, age, fare, family size, embarkation port) and inspect live survival probability predictions.",
    ],
    tags: ["Python", "Scikit-learn", "Streamlit", "Joblib"],
    techStack: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "Joblib",
      "Streamlit",
      "Matplotlib",
      "Seaborn",
    ],
    githubUrl: "https://github.com/gurramramakrishna23/titanic-survival-prediction",
    highlights: [
      "Separates data preparation, model training, evaluation metrics, and inference UI",
      "Includes exploratory survival pattern charts with Matplotlib and Seaborn",
      "Serves instant probability predictions via a saved Joblib pipeline",
    ],
    features: [
      {
        title: "Repeatable Preprocessing",
        description:
          "Handles missing ages/fares and encodes categorical passenger features consistently.",
      },
      {
        title: "Exploratory Charts",
        description:
          "Visualizes survival rates across passenger class, gender, and age distributions.",
      },
      {
        title: "Trained Classifier",
        description:
          "Evaluates classifier accuracy and exports the trained pipeline with Joblib.",
      },
      {
        title: "Streamlit Prediction App",
        description:
          "Interactive form that outputs predicted survival status and confidence probability.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Load & Explore",
        description: "Ingest Titanic passenger records and plot survival correlations.",
      },
      {
        step: "02",
        title: "Preprocess",
        description: "Impute missing values and encode categorical columns.",
      },
      {
        step: "03",
        title: "Train & Save",
        description: "Fit the Scikit-learn classifier and persist artifacts with Joblib.",
      },
      {
        step: "04",
        title: "Predict",
        description: "Serve live predictions in Streamlit from user inputs.",
      },
    ],
  },
  {
    slug: "habit-tracker",
    number: "05",
    title: "Habit Tracker",
    shortTitle: "Habit Tracker",
    tagline: "Zero-dependency browser habit tracker with streaks, calendar & JSON backup",
    category: "Web",
    summary:
      "A responsive client-side web application built with vanilla HTML, CSS, and JavaScript featuring daily habit tracking, streak calculation, a weekly calendar view, dark mode, and JSON export/import.",
    overviewHeadline: "Daily consistency without account friction.",
    overviewParagraphs: [
      "Built with clean vanilla JavaScript and CSS to keep habit logging fast, offline-friendly, and free of sign-up walls.",
      "Stores habits, category tags, motivational notes, and completion streaks in LocalStorage while supporting one-click JSON export and import.",
    ],
    tags: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
    techStack: ["JavaScript", "HTML5", "CSS3", "LocalStorage", "Responsive UI"],
    githubUrl: "https://github.com/gurramramakrishna23/habit-tracker",
    highlights: [
      "Automatic streak tracking with category filters and weekly calendar grid",
      "Light and dark theme toggle with responsive desktop and mobile layout",
      "JSON backup export and restore directly in the browser",
    ],
    features: [
      {
        title: "Habit CRUD & Categories",
        description:
          "Create, edit, organize, and delete habits across Health, Learning, Productivity, and more.",
      },
      {
        title: "Streak & Weekly Calendar",
        description:
          "Calculates active completion streaks and plots daily check-ins across the week.",
      },
      {
        title: "Theme & Notes",
        description:
          "Toggle light/dark themes and attach motivational notes to individual habits.",
      },
      {
        title: "Export / Import Backup",
        description:
          "Persist progress in LocalStorage and export or restore full backups as JSON.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Create Habit",
        description: "Add a habit with category tag and optional note.",
      },
      {
        step: "02",
        title: "Log Daily",
        description: "Check off daily completions in the weekly calendar view.",
      },
      {
        step: "03",
        title: "Track Streaks",
        description: "Watch streak counters and completion rates update automatically.",
      },
      {
        step: "04",
        title: "Backup",
        description: "Export or import your habit history as portable JSON.",
      },
    ],
  },
];

export const CERTIFICATIONS = [
  { number: "01", title: "IBM AI Fundamentals", issuer: "IBM", date: "December 2025" },
  { number: "02", title: "Python Essentials 1", issuer: "Cisco", date: "February 2026" },
  { number: "03", title: "Data Science Job Simulation", issuer: "BCG · Forage", date: "August 2026" },
  { number: "04", title: "Stay Ahead of AI Curve", issuer: "Google · Coursera", date: "August 2026" },
  { number: "05", title: "30 Days Power BI Micro Course", issuer: "SkillCourse", date: "August 2026" },
  { number: "06", title: "Data Analyst 101", issuer: "Simplilearn", date: "August 2026" },
] as const;

export const EDUCATION = {
  period: "2024 — 2028",
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science",
  institution: "Kasireddynarayanareddy College of Engineering and Research",
  cgpa: "8.5 CGPA",
} as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
