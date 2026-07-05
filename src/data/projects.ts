export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
  featured?: boolean;
  category: "ai" | "backend" | "fullstack" | "ml";
  /** Short context line — e.g. era or role. Shown only on student-era projects. */
  meta?: string;
}

export const projects: Project[] = [
  {
    id: "voice-drive-thru-agent",
    title: "Voice-First Drive-Thru AI Agent",
    description:
      "Voice-first AI agent for a fast-food drive-thru that takes complex spoken orders, checks live inventory (e.g. \"is the ice-cream machine down?\"), and submits orders to the Kitchen Display System. Wraps a legacy menu/inventory server behind an MCP Server so the agent can query it safely.",
    longDescription:
      "A voice-native ordering agent built around the Model Context Protocol. The legacy menu and inventory system is exposed through a dedicated MCP Server, giving the LLM agent a safe, typed interface to real-time data. The agent handles multi-item orders, upsells, substitutions, and out-of-stock handling, then pushes finalized orders to a Kitchen Display System (KDS). Includes both a full voice pipeline (speech-to-text → agent → text-to-speech) and a text-only agent for testing.",
    techStack: ["Python", "MCP", "LLM Agents", "Speech-to-Text", "Text-to-Speech", "FastAPI"],
    githubUrl: "https://github.com/muhammedfayiz122/voice-drive-thru-agent",
    featured: true,
    category: "ai",
  },
  {
    id: "distributed-event-deduplication",
    title: "Distributed Event Deduplication System",
    description:
      "Guarantees exactly-once (logical) processing of WebSocket events across many FastAPI instances. Uses Redis atomic ownership (SET NX) with TTL-based crash recovery and idempotent writes to PostgreSQL — tolerant of retries, crashes, and partial failures.",
    longDescription:
      "A distributed systems project tackling the classic at-least-once delivery problem. When multiple stateless FastAPI listeners receive the same WebSocket event concurrently, Redis SET NX gives exactly one instance atomic ownership of that event; a TTL-based lock lets another instance safely retry if the owner crashes mid-processing. All side effects are idempotent, and PostgreSQL enforces uniqueness as the final persistence guarantee. Ships with concurrency tests simulating multi-instance races, crashes, and competing claims.",
    techStack: ["FastAPI", "Redis", "PostgreSQL", "WebSocket", "Python"],
    githubUrl: "https://github.com/muhammedfayiz122/distributed-event-deduplication",
    featured: true,
    category: "backend",
  },
  {
    id: "multi-modal-rag",
    title: "Multi-Modal RAG System for ISRO Reports",
    description:
      "Processes 200+ page PDFs with OCR, image captioning, and vector DB search. Built a complete retrieval-augmented generation pipeline for complex scientific documents.",
    techStack: ["Python", "LangChain", "FAISS", "OCR", "GPT-4", "Streamlit"],
    githubUrl:
      "https://github.com/muhammedfayiz122/Multi-Modal-RAG-System-on-ISRO-Report",
    featured: true,
    category: "ai",
  },
  {
    id: "marrs",
    title: "MARRS – Multi-Agent Research & Report System",
    description:
      "LangGraph-based hierarchical agent system that produces structured research outputs. Multiple agents collaborate autonomously to research topics, validate findings, and generate comprehensive reports.",
    techStack: ["Python", "LangGraph", "LangChain", "GPT-4", "Streamlit"],
    githubUrl:
      "https://github.com/muhammedfayiz122/MultiAgent-Research-And-Report-System",
    featured: true,
    category: "ai",
  },
  {
    id: "document-portal-llmops",
    title: "Document Portal – LLMOps Platform",
    description:
      "Production-grade document-intelligence platform built with an industry LLMOps structure: modular API, prompt management, model layer, config-driven ingestion, and CI/CD-ready packaging. Ingests, indexes, and answers questions over documents at scale.",
    longDescription:
      "An end-to-end LLMOps project structured for production rather than notebooks. Separates concerns into API, model, prompt, config, logging, and exception layers, with setup.py packaging and a test suite so the system can ship through CI/CD. Handles document ingestion, indexing, and retrieval-augmented question answering, applying the operational practices (monitoring, reproducibility, containerization) needed to run LLM applications reliably.",
    techStack: ["Python", "LangChain", "FastAPI", "LLMOps", "Docker", "CI/CD"],
    githubUrl: "https://github.com/muhammedfayiz122/Document-Portal-LLMOps-Project",
    featured: true,
    category: "ai",
  },
  {
    id: "multi-document-rag",
    title: "Multi-Document RAG Pipeline",
    description:
      "Retrieval-augmented generation pipeline that answers questions across multiple documents, built with a production project structure — configurable ingestion, prompt templates, structured logging, and robust exception handling.",
    techStack: ["Python", "LangChain", "RAG", "Vector DB", "LLM"],
    githubUrl: "https://github.com/muhammedfayiz122/multi-document-rag",
    featured: true,
    category: "ai",
  },
  {
    id: "gpt-analyzer",
    title: "GPT Analyzer – Multi-Agent Analysis System",
    description:
      "AI-powered tool to analyze structured/unstructured data using Autogen agents. Leverages multi-agent conversations for deep data analysis and insight generation.",
    techStack: ["Python", "Autogen", "OpenAI", "Streamlit"],
    githubUrl: "https://github.com/muhammedfayiz122/analyzer-gpt",
    category: "ai",
  },
  {
    id: "surveillance-video",
    title: "Surveillance Video Summarization System",
    description:
      "YOLO-based system reducing manual footage review by 70%. Automatically detects key events and generates concise video summaries from hours of surveillance footage.",
    techStack: ["Python", "YOLOv8", "OpenCV", "Deep Learning"],
    featured: true,
    category: "ml",
    meta: "B.Tech Yr 3",
  },
  {
    id: "greeting-robot",
    title: "Greeting Robot",
    description:
      "Interactive Raspberry Pi robot that reacts to human emotions in real-time, using computer vision for emotion detection and responding with gestures and sounds. Built and led as a team project — and my first-ever Python project.",
    techStack: ["Python", "Raspberry Pi", "OpenCV", "Servo Motors"],
    githubUrl:
      "https://github.com/muhammedfayiz122/Greeting-Robot-for-events",
    category: "ml",
    meta: "First Python project · Team Lead · B.Tech Yr 2",
  },
  {
    id: "agnitus",
    title: "Agnitus – National Techfest Website",
    description:
      "Official website for Agnitus, the national-level technical festival at College of Engineering Thalassery. Multi-page site with event schedule, online ticket booking, promo video, and mascot branding for workshops and competitions in robotics, coding, and AI.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/muhammedfayiz122/Agnitus",
    category: "fullstack",
    meta: "B.Tech Yr 2",
  },
  {
    id: "online-service-market",
    title: "Online Service Marketplace",
    description:
      "Full-stack Django-based marketplace connecting service providers with customers. Features user authentication, service listings, booking system, and payment integration.",
    techStack: ["Django", "Python", "PostgreSQL", "CSS", "JavaScript"],
    githubUrl:
      "https://github.com/muhammedfayiz122/Online-service-market-using-django",
    category: "fullstack",
    meta: "B.Tech Yr 2",
  },
  {
    id: "student-performance",
    title: "Student Performance Prediction",
    description:
      "Machine learning model predicting student academic performance based on various demographic and academic features. Includes EDA, feature engineering, and model comparison.",
    techStack: ["Python", "Scikit-learn", "Pandas", "Jupyter"],
    githubUrl:
      "https://github.com/muhammedfayiz122/student_performance_prediction",
    category: "ml",
    meta: "B.Tech Yr 4",
  },
  // ──────────────────────────────────────────────
  // ADD MORE PROJECTS BELOW — just copy this template:
  // {
  //   id: "unique-slug",
  //   title: "Project Name",
  //   description: "Short description shown on card.",
  //   techStack: ["Tech1", "Tech2"],
  //   githubUrl: "https://github.com/...",
  //   demoUrl: "https://your-demo.vercel.app",   // optional live demo
  //   featured: true,                             // show in featured row
  //   category: "ai" | "backend" | "fullstack" | "ml",
  // },
  // ──────────────────────────────────────────────
];
