export interface Experience {
  id: string;
  title: string;
  company: string;
  type: "freelance" | "job" | "internship";
  period: string;
  description: string[];
  techStack: string[];
}

export const experiences: Experience[] = [
  {
    id: "code7",
    title: "Lead Software Engineer",
    company: "Code7",
    type: "job",
    period: "2025 – Present",
    description: [
      "Lead software engineer driving the design and delivery of AI-powered and agentic systems across the product.",
      "Architect and ship production LLM/agent workflows, backend services, and cloud deployments end to end.",
      "Set engineering direction, review code, and mentor the team on building reliable, scalable AI applications.",
    ],
    techStack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "Agentic AI",
      "LLMOps",
      "Docker",
      "Cloud",
    ],
  },
  {
    id: "ai-firelabs",
    title: "AI Automation Engineer",
    company: "AI FireLabs",
    type: "job",
    period: "August 2024 – January 2025",
    description: [
      "Project 1 — CR Validation & Notification System: Built an AI-driven compliance workflow using LangGraph multi-agent pipelines to automate Change Request validation, approval routing, and stakeholder notifications.",
      "Project 2 — Shipment Lifecycle Tracking Platform: Developed end-to-end shipment tracking with late shipment detection, automated broker communication, and real-time status updates via FastAPI + Celery workers.",
      "Deployed both production systems across Azure (Web App, Container Job, Container App, Blob, ACR, PostgreSQL).",
      "Engineered multi-agent document intelligence pipelines with autonomous decision-making capabilities.",
      "Handled thousands of real-time shipment events with Celery + Redis worker architecture.",
    ],
    techStack: [
      "LangGraph",
      "FastAPI",
      "Celery",
      "Redis",
      "Azure",
      "PostgreSQL",
      "Docker",
      "Container Apps",
    ],
  },
];
