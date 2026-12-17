export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: "AI/ML & Defence" | "Computer Vision" | "Full-Stack SaaS" | "Systems & API";
  description: string;
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  theme: "dark-surveillance" | "botanical-cv" | "cobalt-saas" | "slate-ops";
  featured: boolean;
}

export interface GitHubRepoItem {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  pushed_at: string;
  topics: string[];
}

export interface SkillGroup {
  id: string;
  column: 1 | 2 | 3;
  title: string;
  description: string;
  kind: "icons" | "pills";
  items: { name: string; badge?: string }[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  projectTitle: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  boardOrStatus: string;
}

export interface AchievementItem {
  title: string;
  issuer: string;
  period: string;
  description: string;
  metricBadge: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
}

export const PERSONAL_INFO = {
  name: "Ashish Kumar",
  handle: "@ Code by Ashish",
  footerWordmark: "Ashish.",
  footerTagline: "engineering intelligence & scale",
  identity: "Computer Science Engineer | AI/ML Engineer | Full-Stack Developer",
  heroHeadline: "AI/ML Engineer & Full-Stack Developer",
  heroSubtagline:
    "Computer Science undergraduate building secure full-stack platforms, real-time computer vision pipelines, and scalable FastAPI architectures.",
  aboutLead:
    "Driven by curiosity and systems thinking, I engineer secure, scalable, and intelligent digital products. As a Computer Science undergraduate, I bridge deep learning research with production full-stack architecture.",
  aboutSecondary:
    "From Indian Army-funded computer vision surveillance to research at NIT Patna, my focus sits at the intersection of AI/ML, backend security, and clean interface design.",
  email: "ashishkeshri4323@gmail.com",
  phone: "+91 9263012471",
  github: "https://github.com/aashishh4323",
  linkedin: "https://www.linkedin.com/in/ashish-kumar-811273331/",
  resumeFilename: "Ashish_Kumar_Resume.pdf",
  university: "NIST University",
  degreePeriod: "2024–2028",
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "guard-x",
    slug: "guard-x",
    title: "Guard-X: AI-Powered Surveillance System",
    shortTitle: "Guard-X AI Surveillance",
    subtitle: "Drone-based human detection & RBAC security dashboard",
    category: "AI/ML & Defence",
    description:
      "Real-time AI-powered surveillance system built for defense and high-security monitoring, combining YOLOv8 computer vision inference with a role-governed React.js & FastAPI control plane.",
    highlights: [
      "Built a React.js dashboard and FastAPI REST API for image/video inference and drone-based monitoring.",
      "Implemented JWT authentication and role-based access control (RBAC) for 2 user roles (operators & administrators).",
      "Developed a real-time computer vision pipeline using YOLOv8 for human detection with optimized PyTorch/OpenCV inference.",
      "Awarded a ₹50,000 Defence Research Grant from the Indian Army and presented at ICADS-26 (NIST & AADC).",
    ],
    techStack: ["React.js", "FastAPI", "Python", "PyTorch", "YOLOv8", "OpenCV", "JWT / RBAC"],
    metrics: [
      { label: "Grant", value: "₹50,000" },
      { label: "Sponsor", value: "Indian Army" },
      { label: "Auth", value: "2-Role RBAC" },
    ],
    githubUrl: "https://github.com/aashishh4323/Guard-X",
    theme: "dark-surveillance",
    featured: true,
  },
  {
    id: "lemon-leaf",
    slug: "lemon-leaf-disease-detection",
    title: "Lemon Leaf Disease Classification & Detection",
    shortTitle: "Lemon Leaf Vision Pipeline",
    subtitle: "ConvNeXtV2 classification & YOLOv26n object detection",
    category: "Computer Vision",
    description:
      "Research-oriented agricultural computer vision pipeline evaluating ConvNeXtV2 and YOLOv26n on an annotated lemon leaf pathology dataset with precision/recall/mAP evaluation.",
    highlights: [
      "Co-authored a research manuscript evaluating ConvNeXtV2 (classification) and YOLOv26n (object detection).",
      "Achieved 99.26% validation accuracy and 99.06% macro F1-score with ConvNeXtV2.",
      "Achieved 91.65% mAP@50 on bounding-box disease localization using YOLOv26n.",
      "Executed manual bounding-box annotation, augmentation, confusion matrix diagnostics, and FastAPI/React serving.",
    ],
    techStack: ["PyTorch", "ConvNeXtV2", "YOLOv26n", "FastAPI", "React.js", "OpenCV"],
    metrics: [
      { label: "Val Accuracy", value: "99.26%" },
      { label: "Macro F1", value: "99.06%" },
      { label: "mAP@50", value: "91.65%" },
    ],
    githubUrl: "https://github.com/aashishh4323/lemon-disease-detection",
    theme: "botanical-cv",
    featured: true,
  },
  {
    id: "dealflow360",
    slug: "dealflow360",
    title: "DealFlow360: Autonomous Deal Governance",
    shortTitle: "DealFlow360 SaaS Platform",
    subtitle: "Intelligent sales operations & autonomous governance",
    category: "Full-Stack SaaS",
    description:
      "Full-stack sales operations and autonomous deal governance platform built with strict TypeScript contracts, PostgreSQL persistence via Prisma, and Gemini-assisted workflow intelligence.",
    highlights: [
      "Architected with Next.js, React, TypeScript, Vite, and Prisma ORM over PostgreSQL.",
      "Integrated Google Gemini workflows for intelligent deal risk assessment and operational insights.",
      "Designed modular domain services ready for multi-workspace enterprise SaaS governance.",
    ],
    techStack: ["TypeScript", "React", "Next.js", "Vite", "Prisma", "PostgreSQL", "Google Gemini"],
    metrics: [
      { label: "Stack", value: "TS / Next.js" },
      { label: "Database", value: "PostgreSQL" },
      { label: "AI Layer", value: "Gemini" },
    ],
    githubUrl: "https://github.com/aashishh4323/DealFlow360",
    theme: "cobalt-saas",
    featured: true,
  },
  {
    id: "transitops",
    slug: "transitops",
    title: "Smart Transport Operations Platform",
    shortTitle: "TransitOps Fleet Platform",
    subtitle: "RBAC-governed logistics, dispatch & expense tracking",
    category: "Full-Stack SaaS",
    description:
      "Web-based logistics and fleet management platform engineered to streamline vehicle tracking, driver assignments, trip dispatching, maintenance scheduling, and operational expense logging.",
    highlights: [
      "Enforced strict business rules and Role-Based Access Control (RBAC) across fleet dispatch workflows.",
      "Built end-to-end type-safe validation using Zod, TypeScript, Prisma, and PostgreSQL.",
      "Crafted responsive glassmorphic operational dashboards with Tailwind CSS and Lucide icons.",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Zod"],
    metrics: [
      { label: "Security", value: "Strict RBAC" },
      { label: "Validation", value: "Zod + Prisma" },
      { label: "Domain", value: "Fleet Ops" },
    ],
    githubUrl: "https://github.com/aashishh4323/Smart-Transport-Operations-Platform-",
    theme: "slate-ops",
    featured: true,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend-ui",
    column: 1,
    title: "Web & UI Development",
    description:
      "Building responsive, accessible interfaces and real-time dashboards using React.js, TypeScript, Tailwind CSS, HTML5, and CSS3.",
    kind: "icons",
    items: [
      { name: "React.js", badge: "RE" },
      { name: "TypeScript", badge: "TS" },
      { name: "JavaScript", badge: "JS" },
      { name: "HTML5", badge: "H5" },
      { name: "CSS3", badge: "C3" },
      { name: "Tailwind", badge: "TW" },
    ],
  },
  {
    id: "backend-apis",
    column: 1,
    title: "Back-End & Security APIs",
    description:
      "Designing modular FastAPI & Node.js REST services with JWT/RBAC, rate limiting, WebSockets, and strict Pydantic validation.",
    kind: "icons",
    items: [
      { name: "FastAPI", badge: "FA" },
      { name: "Node.js", badge: "ND" },
      { name: "REST API", badge: "RS" },
      { name: "WebSocket", badge: "WS" },
    ],
  },
  {
    id: "core-cs",
    column: 1,
    title: "Core CS & Security",
    description:
      "Strong foundation in Object-Oriented Design (Java), data structures, networking, and security-first system architecture.",
    kind: "pills",
    items: [
      { name: "Object-Oriented Programming" },
      { name: "System Design" },
      { name: "Computer Networks" },
      { name: "DSA" },
      { name: "HTTPS / TLS & RBAC" },
    ],
  },
  {
    id: "ml-cv",
    column: 2,
    title: "Machine Learning & Vision",
    description:
      "Research-grade deep learning and computer vision pipelines with PyTorch, TensorFlow, YOLOv8/YOLOv26n, ConvNeXtV2, OpenCV, and Scikit-learn.",
    kind: "icons",
    items: [
      { name: "PyTorch", badge: "PT" },
      { name: "TensorFlow", badge: "TF" },
      { name: "OpenCV", badge: "CV" },
      { name: "Scikit", badge: "SK" },
      { name: "YOLO", badge: "YL" },
    ],
  },
  {
    id: "data-science",
    column: 2,
    title: "Data & Explainable AI",
    description:
      "Exploratory data analysis, feature engineering, multi-output regression, and SHAP explainability via NumPy, Pandas, and Matplotlib.",
    kind: "icons",
    items: [
      { name: "Pandas", badge: "PD" },
      { name: "NumPy", badge: "NP" },
      { name: "Matplotlib", badge: "MP" },
    ],
  },
  {
    id: "cloud-infra",
    column: 2,
    title: "Cloud, DevOps & Containers",
    description:
      "Containerizing full-stack services with Docker, Nginx reverse proxy TLS termination, Linux environments, and GitHub Actions CI/CD.",
    kind: "icons",
    items: [
      { name: "Docker", badge: "DK" },
      { name: "Nginx", badge: "NX" },
      { name: "Linux", badge: "LX" },
      { name: "CI/CD", badge: "CI" },
      { name: "Colab", badge: "GC" },
    ],
  },
  {
    id: "gen-ai",
    column: 2,
    title: "Generative AI & Workflows",
    description:
      "Applying prompt engineering and LLM-assisted engineering workflows to accelerate prototyping, evaluation, and tooling.",
    kind: "pills",
    items: [
      { name: "Prompt Engineering" },
      { name: "LLM Workflows" },
      { name: "Gemini API" },
    ],
  },
  {
    id: "languages",
    column: 3,
    title: "Programming Languages",
    description:
      "Writing clean, strongly-typed, maintainable software across Python, Java (OOP), JavaScript, TypeScript, and SQL.",
    kind: "icons",
    items: [
      { name: "Python", badge: "PY" },
      { name: "Java", badge: "JV" },
      { name: "SQL", badge: "SQ" },
      { name: "TypeScript", badge: "TS" },
    ],
  },
  {
    id: "databases",
    column: 3,
    title: "Database Management",
    description:
      "Modeling relational schemas, caching layers, and document stores with PostgreSQL, Redis, MySQL, and MongoDB.",
    kind: "icons",
    items: [
      { name: "PostgreSQL", badge: "PG" },
      { name: "Redis", badge: "RD" },
      { name: "MySQL", badge: "MY" },
      { name: "MongoDB", badge: "MG" },
    ],
  },
  {
    id: "collaboration",
    column: 3,
    title: "Version Control & Collaboration",
    description:
      "Managing collaborative repositories, code reviews, and technical presentations across academic and engineering teams.",
    kind: "icons",
    items: [
      { name: "GitHub", badge: "GH" },
      { name: "Git", badge: "GT" },
    ],
  },
  {
    id: "leadership-skills",
    column: 3,
    title: "Leadership & Communication",
    description:
      "Mentoring 100+ peers and presenting defence-funded research to technical and military audiences.",
    kind: "pills",
    items: [
      { name: "Mentorship" },
      { name: "Technical Presenting" },
      { name: "Problem Solving" },
      { name: "Event Coordination" },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: "AI & Machine Learning Research Intern",
    organization: "National Institute of Technology (NIT) Patna",
    location: "Patna, Bihar",
    period: "June 2026 – July 2026",
    projectTitle: "AI/ML-Driven Performance Prediction and Optimization of Photodetectors",
    highlights: [
      "Developed multi-output machine learning regression models for SCAPS-1D photodetector simulation data, achieving R² up to 0.999.",
      "Benchmarked Linear Regression, Decision Tree, Random Forest, KNN, SVM, and XGBoost across standard regression metrics.",
      "Executed data preprocessing, feature engineering, EDA, and SHAP-based feature importance analysis using Python, Pandas, NumPy, and Scikit-learn.",
    ],
    stack: ["Python", "Scikit-learn", "XGBoost", "SHAP", "Pandas", "NumPy", "SCAPS-1D"],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: "Bachelor of Technology (B.Tech) – Computer Science and Engineering",
    institution: "NIST University",
    location: "Brahmapur, Odisha",
    period: "2024 – 2028",
    boardOrStatus: "Undergraduate Engineering",
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "PJ International School",
    location: "Sangrampur, Bihar",
    period: "2024",
    boardOrStatus: "CBSE",
  },
  {
    degree: "Matriculation (Class X)",
    institution: "St Mary's English School",
    location: "Barbigha, Bihar",
    period: "2022",
    boardOrStatus: "CBSE",
  },
];

export const ACHIEVEMENTS_ITEMS: AchievementItem[] = [
  {
    title: "Indian Army Defence Research Grant",
    issuer: "Indian Army / ICADS-26",
    period: "2026",
    description:
      "Awarded a ₹50,000 Defence Research Grant for Guard-X after presenting real-time YOLOv8 surveillance architecture to technical and military audiences.",
    metricBadge: "₹50,000 Grant",
  },
  {
    title: "ICADS-26 Technical Presentation",
    issuer: "NIST University & Army Air Defence College (AADC)",
    period: "2026",
    description:
      "Presented Guard-X AI-Powered Surveillance System at ICADS-26 organized by NIST University in collaboration with Army Air Defence College.",
    metricBadge: "Defence Showcase",
  },
  {
    title: "Student Counsellor & Event Coordinator",
    issuer: "NCS Club, NIST University",
    period: "2025 – Present",
    description:
      "Mentored 100+ peers and coordinated campus welfare events and student volunteers, driving technical collaboration and leadership.",
    metricBadge: "100+ Mentored",
  },
];

export const CERTIFICATIONS_ITEMS: CertificationItem[] = [
  {
    title: "Oracle Java Foundations",
    issuer: "Oracle",
    category: "Programming & OOP",
  },
  {
    title: "AI for Scientific Research",
    issuer: "Research & AI",
    category: "Machine Learning",
  },
  {
    title: "Design Prompts for Everyday Work Tasks",
    issuer: "Google",
    category: "Generative AI",
  },
  {
    title: "Start Writing Prompts like a Pro",
    issuer: "Google",
    category: "Generative AI",
  },
];
