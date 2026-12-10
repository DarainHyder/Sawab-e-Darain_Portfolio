// Every fact here must match the CV source (build_cvs.py). Nothing invented.
// covers: hand-built vector art (`cover`) or a real screenshot of the live deployment (`image`)
import type { CoverKey } from "./Covers";
import projSpace from "@/assets/projects/shot_space.webp";
import projKisaanKhata from "@/assets/projects/shot_kisaankhata.webp";
import projTalentMatch from "@/assets/projects/shot_talentmatch.webp";
import certHackathon from "@/assets/certs/AI-HackathonCertificate.pdf";
import certGenAI from "@/assets/certs/GenAI_LLMs.pdf";
import certMlops from "@/assets/certs/mlops.pdf";
import certAws from "@/assets/certs/aws.pdf";
import certContainers from "@/assets/certs/containerization.pdf";
import certDeepLearning from "@/assets/certs/dl.pdf";
import certSupervised from "@/assets/certs/supervisedml.pdf";
import certDataScientist from "@/assets/certs/datascience.pdf";
import certDataAnalyst from "@/assets/certs/dataanalyst.pdf";

export const LINKS = {
  github: "https://github.com/DarainHyder",
  linkedin: "https://www.linkedin.com/in/syed-darain-hyder-kazmi",
  fiverr: "https://www.fiverr.com/darainhyder",
  fiverrGig: "https://www.fiverr.com/s/mmmDB7z",
  upwork: "https://www.upwork.com/freelancers/~016542608fe0bf33cf",
  email: "darainhyder21@gmail.com",
  phone: "+923433055357",
  location: "Islamabad, Pakistan",
  // public URLs are linked from Fiverr, Upwork, the sitemap and llms.txt: keep the filenames
  resume: "/DarainHyder_AI-ML_Resume.pdf",
  cv: "/DarainHyder_Academic_CV.pdf",
};

/** The two downloadable documents, shown in the top bar and the viewer. */
export const DOCS = {
  resume: { href: LINKS.resume, file: "resume.pdf", label: "Resume", note: "1 page, for jobs" },
  cv: { href: LINKS.cv, file: "cv.pdf", label: "Academic CV", note: "2 pages, academic and research" },
};
export type DocKey = keyof typeof DOCS;

/** Who this site is about. Shared by the page, the structured data and llms.txt. */
export const PROFILE = {
  name: "Syed Darain Hyder Kazmi",
  shortName: "Darain Hyder",
  handle: "sawabedarain",
  title: "AI/ML Engineer",
  site: "https://darainhyder.netlify.app",
  summary:
    "AI/ML engineer in Islamabad, Pakistan, building AI agents, LLM apps, retrieval search and computer vision models. AI/ML Engineer at Syvyo, technical lead on a University of Toronto AI research project, and a final-year Computer and Information Sciences student at PIEAS.",
  employer: "Syvyo",
  education: {
    degree: "BS Computer and Information Sciences",
    school: "Pakistan Institute of Engineering and Applied Sciences (PIEAS)",
    city: "Islamabad",
    years: "2023-2027",
  },
  languages: ["English", "Urdu"],
  leadership: [
    "President, PIEAS AI Society (2025-26, second consecutive term 2026-27)",
    "Outreach Co-Lead, Google Developer Groups on Campus PIEAS (Sep 2024 - Jun 2025)",
    "General Secretary, PIEAS Blood Society (Aug 2024 - May 2025)",
  ],
};

export const SECTIONS = [
  { id: "about", label: "about" },
  { id: "stack", label: "stack" },
  { id: "work", label: "work" },
  { id: "research", label: "research" },
  { id: "projects", label: "projects" },
  { id: "awards", label: "awards" },
  { id: "certs", label: "certs" },
  { id: "contact", label: "contact" },
] as const;

export const ABOUT = {
  intro:
    "I build AI agents, LLM apps, RAG search, AI automation and computer vision systems, and ship them as working products. I'm an AI/ML Engineer at Syvyo and technical lead on a University of Toronto AI research project, while finishing my degree in Computer and Information Sciences at PIEAS.",
  blocks: [
    [
      "what i build",
      "Tools people can use, with the evaluation and serving that keep them reliable. Recent work: a five-agent LangGraph tutor that adapts to each student, a medical research search engine over 14,693 PubMed studies at 96.7% Recall@1, and an image quality model at 0.940 SRCC on KonIQ-10k.",
    ],
    [
      "currently",
      "Leading a two-person team in UofT AI's ProjectX, testing whether bigger solar forecasting models are worth their energy cost. Building HumanoidGuide, an offline voice guide for a Unitree G1 humanoid, as my final year project. Before that, at NITB, I built an offline CV-screening service on local LLMs.",
    ],
    [
      "outside work",
      "I lead the PIEAS AI Society as President, now in my second consecutive term (2025-26, 2026-27), and I'm a teaching assistant for Data Structures and Algorithms.",
    ],
  ] as [string, string][],
  quote: [
    "The hardest part of AI isn't the model, it's ",
    "engineering the system around it",
    " so it holds up for real users.",
  ],
  meta: [
    ["role", '"AI/ML Engineer @ Syvyo"'],
    ["focus", '["AI Agents", "LLMs & RAG", "AI Automation", "Computer Vision"]'],
    ["stack", '["LangGraph", "PyTorch", "FastAPI"]'],
    ["education", '"BS CIS @ PIEAS, 2023-2027"'],
    ["location", '"Islamabad, PK"'],
    ["status", '"open to opportunities"'],
  ] as [string, string][],
};

/** Grouped tools, no self-ratings. Each item is named in build_cvs.py. */
export const STACK: { group: string; items: string[] }[] = [
  { group: "llms & agents", items: ["LangGraph", "local LLMs (Ollama)", "Sentence Transformers", "FAISS"] },
  {
    group: "ml & deep learning",
    items: ["PyTorch", "scikit-learn", "Hugging Face Transformers", "LightGBM", "time-series models (PatchTST, Chronos-2)"],
  },
  { group: "vision & speech", items: ["CLIP", "Whisper"] },
  { group: "ship & serve", items: ["FastAPI", "ONNX", "Docker", "Linux", "Git"] },
  { group: "data", items: ["Python", "SQL", "ETL/ELT"] },
  { group: "frontend", items: ["React"] },
];

export const WORK: {
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  current?: boolean;
  earlier?: string;
  description: string;
}[] = [
  {
    role: "AI/ML Engineer (Part-time, Contract)",
    company: "Syvyo",
    location: "Islamabad, Pakistan",
    period: "Sep 2026 – present",
    duration: "current",
    current: true,
    earlier: "Earlier: ML Trainee (Sep 2025 – Dec 2025), ML Intern (Jul 2025 – Aug 2025)",
    description:
      "Design, train and deploy computer vision and predictive models in PyTorch. They run as containerised FastAPI microservices for real-time inference.",
  },
  {
    role: "Teaching Assistant, Data Structures and Algorithms",
    company: "DCIS, PIEAS",
    location: "Islamabad, Pakistan",
    period: "Sep 2026 – present",
    duration: "current",
    current: true,
    description: "Run lab sessions, help students debug their code and assist with grading assignments.",
  },
  {
    role: "AI Intern",
    company: "National Information Technology Board (NITB)",
    location: "Islamabad, Pakistan",
    period: "Aug 2026 – Sep 2026",
    duration: "2mo",
    description:
      "Built a CV-screening service that runs fully offline, so applicant data never leaves NITB. It uses local LLMs (FastAPI, Ollama with Llama 3.1 and Qwen2.5) and was tested on 669 real applications for a government post.",
  },
  {
    role: "AI Engineer Intern",
    company: "Data Pilot",
    location: "Lahore, Pakistan",
    period: "Apr 2026 – Jun 2026",
    duration: "~10w",
    description:
      "Built the data pipelines behind Datatram, an analytics dashboard that pulls client data from 4+ platform APIs (Meta, Google, Instagram, Shopify). ETL/ELT with schema validation, plus React and FastAPI features.",
  },
  {
    role: "Data Science Fellow",
    company: "Buildables",
    location: "Remote",
    period: "Aug 2025 – Nov 2025",
    duration: "3mo",
    description:
      "Weekly applied ML projects, including a deep-learning cyberbullying detector. Certified for exceptional performance.",
  },
];

export const RESEARCH: {
  title: string;
  org: string;
  period: string;
  detail: string;
  description: string;
  tech: string[];
  link?: { label: string; href: string };
}[] = [
  {
    title: "Undergraduate Researcher, ProjectX 2026–27",
    org: "UofT AI, University of Toronto",
    period: "Nov 2026 – present",
    detail: "Remote · technical lead in a two-person team",
    description:
      "Studied whether bigger AI models are worth their energy cost when forecasting solar power for Ontario's grid. Compared 24 models. A small model beat models over 17,000 times its size, cutting forecast error by 58%.",
    tech: ["patchtst", "chronos-2", "lightgbm", "codecarbon"],
    link: { label: "open the dashboard", href: "https://darainhyder.github.io/netzero-dashboard" },
  },
  {
    title: "Final Year Project: HumanoidGuide",
    org: "Computer Vision Lab, DCIS, PIEAS",
    period: "Sep 2026 – present",
    detail: "Supervisor: Dr. Naeem Akhter",
    description:
      "A fully offline voice receptionist and tour guide for the Unitree G1 humanoid robot: it answers spoken questions from documents and guides visitors around the lab. In simulation testing: 94.6% intent accuracy on 240 spoken requests, 100/100 navigation runs and a 3.4 s median response. These are simulation results; real-robot testing is the next step.",
    tech: ["whisper", "local llm", "ros 2", "nav2", "gazebo"],
  },
];

export const PROJECTS: {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  cover?: CoverKey;
  image?: string;
  code: string;
  /** omitted while a project has no public demo */
  live?: string;
  hard?: string;
  /** shows an "in progress" badge and hides the live button */
  status?: "in-progress";
}[] = [
  {
    slug: "adaptive-tutor",
    title: "Adaptive Multi-Agent Tutor",
    description:
      "A tutor that adjusts each lesson and quiz to what the student already knows. Five LangGraph agents and a self-trained knowledge-tracing transformer (0.693 AUC, above DKT and BKT) served via ONNX, with a Thompson-sampling bandit setting difficulty.",
    tech: ["langgraph", "multi-agent", "transformers", "onnx", "bandits"],
    cover: "elearning",
    code: "https://github.com/DarainHyder/Adaptive_E-Learning_System",
    live: "https://adaptive-e-learning-system.vercel.app/",
  },
  {
    slug: "bioatlas",
    title: "BioAtlas: Medical Research Search",
    description:
      "Finds medical research by meaning, not just keywords, across 14,693 PubMed studies. A fine-tuned embedding model plus BM25 reaches 96.7% top-1 accuracy and runs on CPU.",
    tech: ["semantic-search", "bge-small", "bm25", "onnx", "fastapi", "react"],
    cover: "biomed",
    code: "https://github.com/DarainHyder/BioMed_ResearchHelper",
    live: "https://bio-med-research-helper-yzop.vercel.app/",
  },
  {
    slug: "lumina",
    title: "Lumina: Image Quality AI",
    description:
      "Scores how good a photo looks without needing a reference image. A CLIP ConvNeXt-B with quality and defect heads reaches 0.940 SRCC on KonIQ-10k, served as int8 ONNX through FastAPI.",
    tech: ["pytorch", "clip", "convnext", "onnx", "fastapi", "react"],
    cover: "iqa",
    code: "https://github.com/DarainHyder/Image_Quality_Assessment",
    live: "https://lumina-iqa.vercel.app/",
  },
  {
    slug: "anechoic-chamber",
    title: "Anechoic Chamber",
    description:
      "Removes trigger sounds like chewing, sniffing, clicks and typing from videos and calls for people with misophonia, while keeping voices intact. All audio is processed on the device; planned as a Chrome extension and web app, and still in early development.",
    tech: ["audio-ml", "source-separation", "chrome-extension", "python", "typescript"],
    cover: "anechoic",
    code: "https://github.com/DarainHyder/anechoic-chamber",
    status: "in-progress",
  },
  {
    slug: "talentmatch-ai",
    title: "TalentMatch AI",
    description:
      "Screens job applicants for recruiters: it reads their CVs (PDF or DOCX), runs a first-round technical interview with questions written by Gemini and ranks candidates on a dashboard. spaCy matches skills to the job and a local check flags answers that look AI-written, on a Flask and React stack.",
    tech: ["gemini", "spacy", "flask", "react", "scikit-learn"],
    image: projTalentMatch,
    code: "https://github.com/DarainHyder/talentmatch-ai",
    live: "https://talentmatch-ai-eta.vercel.app",
  },
  {
    slug: "kisaankhata",
    title: "KisaanKhata",
    description:
      "Lets farmers in Pakistan record a sale by speaking Urdu, then checks the price against the live mandi rate. faster-whisper speech-to-text, SMS for basic phones and a tamper-evident ledger; National Finalist, Alibaba Cloud AI Hackathon Pakistan 2026.",
    tech: ["fastapi", "faster-whisper", "react", "twilio", "sqlalchemy"],
    image: projKisaanKhata,
    code: "https://github.com/DarainHyder/KisaanKhata",
    live: "https://kisaankhata.vercel.app/",
    hard: "The model was the easy part. Getting Whisper running on free hosting took an evening of Docker, Gradio and ZeroGPU fixes, and a price scraper that ran without errors turned out to be reading the wrong unit. The last fix shipped the day before the final.",
  },
  {
    slug: "nasa-space-app",
    title: "NASA Space App",
    description:
      "Flags likely exoplanets in NASA mission data, one candidate at a time or a whole CSV at once. Built for the NASA Space Apps Challenge 2025 with XGBoost and decision trees.",
    tech: ["python", "xgboost", "ml", "data-viz"],
    image: projSpace,
    code: "https://github.com/DarainHyder/NASA-Space-App",
    live: "https://nasa-space-app-nine.vercel.app/",
  },
];

/** Compact list; `links` are public proof where it exists. */
export const AWARDS: { title: string; detail: string; date: string; links?: { label: string; href: string }[] }[] = [
  {
    title: "National Finalist, Alibaba Cloud AI Hackathon Pakistan 2026",
    detail: "KisaanKhata, Smart Agriculture track",
    date: "Oct 2026",
    links: [
      { label: "verify ↗", href: "https://aihackathon.cognix-pk.com/certificate/TF61-YWVZ-7G1F" },
      { label: "certificate.pdf", href: certHackathon },
    ],
  },
  { title: "Selected for ProjectX 2026–27", detail: "Undergraduate research programme, UofT AI, University of Toronto", date: "2026" },
  { title: "NASA Space Apps Challenge 2025", detail: "Participant (ExoVision-AI, exoplanet classification on K2 data)", date: "Oct 2025" },
  { title: "President, PIEAS AI Society", detail: "Two consecutive terms (2025–26, 2026–27)", date: "Sep 2025 – present" },
];

/** Newest first; the first CERTS_FEATURED are shown by default. `file` is the certificate, `url` its verification page. */
export const CERTS_FEATURED = 4;
export const CERTS: {
  title: string;
  issuer: string;
  date: string;
  year: string;
  scope: string;
  skills: string[];
  url: string;
  file: string;
}[] = [
  {
    title: "AI Hackathon Pakistan 2026, National Final",
    issuer: "Alibaba Cloud · Cognix",
    date: "Oct 2026",
    year: "2026",
    scope: "national final",
    skills: ["kisaankhata", "smart agriculture", "fastapi", "whisper"],
    url: "https://aihackathon.cognix-pk.com/certificate/TF61-YWVZ-7G1F",
    file: certHackathon,
  },
  {
    title: "Generative AI and LLMs: Architecture and Data Preparation",
    issuer: "IBM · Coursera",
    date: "Jul 2026",
    year: "2026",
    scope: "course",
    skills: ["llms", "transformers", "tokenization", "data preparation"],
    url: "https://coursera.org/verify/SGRUHO5TIXRB",
    file: certGenAI,
  },
  {
    title: "MLOps Concepts",
    issuer: "DataCamp",
    date: "Sep 2025",
    year: "2025",
    scope: "course",
    skills: ["ml lifecycle", "deployment", "monitoring"],
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/afe8023debffb6910f37f2a88997db8fb462b7d5",
    file: certMlops,
  },
  {
    title: "AWS Cloud Practitioner (CLF-C02)",
    issuer: "DataCamp",
    date: "Sep 2025",
    year: "2025",
    scope: "track",
    skills: ["cloud concepts", "aws services", "security", "pricing"],
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/8ae1160e0da04b0484716fcb64b1a2d96e5f727f",
    file: certAws,
  },
  {
    title: "Containerization and Virtualization Concepts",
    issuer: "DataCamp",
    date: "Aug 2025",
    year: "2025",
    scope: "course",
    skills: ["containers", "virtualization", "docker"],
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/59cb66da82da5f05fc609a6f7e04789c6a52ffe4",
    file: certContainers,
  },
  {
    title: "Deep Learning in Python",
    issuer: "DataCamp",
    date: "Aug 2025",
    year: "2025",
    scope: "track",
    skills: ["neural networks", "deep learning", "model training"],
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/60d23c4b115258dd770d8e0ca38bac2cec6b59c0",
    file: certDeepLearning,
  },
  {
    title: "Supervised Machine Learning in Python",
    issuer: "DataCamp",
    date: "Jul 2025",
    year: "2025",
    scope: "track",
    skills: ["classification", "regression", "model evaluation", "scikit-learn"],
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/2d7a1c36c792f5ed56094e402144ec75db634915",
    file: certSupervised,
  },
  {
    title: "Associate Data Scientist in Python",
    issuer: "DataCamp",
    date: "Jul 2025",
    year: "2025",
    scope: "track",
    skills: ["python", "statistics", "machine learning", "scikit-learn"],
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/eed3292c43dbac9595454e76c6dc40ca5654850d",
    file: certDataScientist,
  },
  {
    title: "Data Analyst in Python",
    issuer: "DataCamp",
    date: "Jul 2025",
    year: "2025",
    scope: "track",
    skills: ["pandas", "matplotlib", "seaborn", "analysis"],
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/11f12ec4aaaf72c20ccf94725434a9c81569d968",
    file: certDataAnalyst,
  },
];
