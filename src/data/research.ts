export interface ResearchItem {
  id: string;
  title: string;
  description: string;
  /** Short era/context label, e.g. academic year. Shown as a subtle badge. */
  era?: string;
  status?: "completed" | "in-progress" | "planned";
  category: "iot" | "ai-research" | "robotics" | "automation";
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  highlights?: string[];
}

export const researchItems: ResearchItem[] = [
  {
    id: "greeting-robot-research",
    title: "Greeting Robot — Emotion-Reactive IoT System",
    description:
      "An interactive Raspberry Pi robot that detects human emotions using computer vision and responds with appropriate gestures and sounds. Explores real-time facial emotion analysis on edge devices.",
    era: "B.Tech Yr 2",
    category: "iot",
    techStack: ["Raspberry Pi", "Python", "OpenCV", "Servo Motors", "GPIO"],
    githubUrl: "https://github.com/muhammedfayiz122/Greeting-Robot-for-events",
    highlights: [
      "Led the project team — and my first-ever Python project",
      "Real-time emotion detection using OpenCV on Raspberry Pi",
      "Servo motor control for physical gesture responses",
      "Deployed at college exhibitions and events",
    ],
  },
  {
    id: "surveillance-iot",
    title: "Smart Surveillance with Edge AI",
    description:
      "YOLO-based surveillance system designed for edge deployment. Reduces manual footage review by 70% through automatic event detection and video summarization.",
    era: "B.Tech Yr 3",
    category: "iot",
    techStack: ["YOLOv8", "Python", "OpenCV", "Edge Computing"],
    highlights: [
      "70% reduction in manual video review",
      "Real-time object detection on edge hardware",
      "Automated event tagging and summarization",
    ],
  },
  {
    id: "multi-modal-rag-research",
    title: "Multi-Modal RAG Research (ISRO Reports)",
    description:
      "Research into processing 200+ page scientific documents using multi-modal RAG. Combines OCR, image captioning, and vector DB search for comprehensive document understanding.",
    category: "ai-research",
    techStack: ["LangChain", "FAISS", "OCR", "GPT-4", "Python"],
    githubUrl:
      "https://github.com/muhammedfayiz122/Multi-Modal-RAG-System-on-ISRO-Report",
    highlights: [
      "Multi-modal extraction: text + images + tables",
      "Vector DB indexing for semantic search",
      "Handles 200+ page technical documents",
    ],
  },
  {
    id: "agentic-research-system",
    title: "Hierarchical Multi-Agent Research System",
    description:
      "Research into hierarchical agent architectures using LangGraph. Agents collaborate autonomously — researcher, validator, and writer — to produce structured outputs.",
    category: "ai-research",
    techStack: ["LangGraph", "LangChain", "GPT-4", "Python"],
    githubUrl:
      "https://github.com/muhammedfayiz122/MultiAgent-Research-And-Report-System",
    highlights: [
      "Hierarchical agent orchestration with LangGraph",
      "Autonomous research → validate → report pipeline",
      "Structured output generation with citations",
    ],
  },
  // ──────────────────────────────────────────────
  // ADD MORE IoT / RESEARCH PROJECTS BELOW:
  // {
  //   id: "unique-slug",
  //   title: "Project Name",
  //   description: "What you're researching/building.",
  //   era: "B.Tech Yr 2",  // optional short context/era badge
  //   category: "iot",      // "iot" | "ai-research" | "robotics" | "automation"
  //   techStack: ["Tech1", "Tech2"],
  //   highlights: ["Key point 1", "Key point 2"],
  // },
  // ──────────────────────────────────────────────
];
