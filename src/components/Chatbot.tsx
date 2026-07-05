"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChat, HiX, HiPaperAirplane } from "react-icons/hi";
import { FaRobot } from "react-icons/fa";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
}

const botResponses: Record<string, string> = {
  hi: "Hey there! 👋 I'm Fayiz's AI assistant. Ask me about his skills, projects, experience, or how to get in touch!",
  hello:
    "Hello! 👋 Welcome to Muhammed Fayiz's portfolio. What would you like to know?",
  skills:
    "Fayiz specializes in:\n\n• **AI/ML**: LangGraph, Autogen, LangChain, Scikit-learn, OpenCV\n• **Backend**: FastAPI, Django, Celery, Redis, PostgreSQL\n• **Cloud**: Azure (Container Apps, Blob Storage, ACR), Docker\n• **Languages**: Python, Java, JavaScript, TypeScript, C#",
  projects:
    "Some featured projects:\n\n🧠 **Multi-Modal RAG System** — ISRO report analysis with OCR + vector DB\n🤖 **MARRS** — Hierarchical multi-agent research system\n📊 **GPT Analyzer** — Multi-agent data analysis with Autogen\n📹 **Surveillance Summarizer** — YOLO-based video analysis\n🤖 **Greeting Robot** — Emotion-reactive Raspberry Pi robot\n\nCheck the Projects section for more details!",
  experience:
    "Fayiz worked at **AI FireLabs** (Aug 2024 – Jan 2025) as an AI Automation Engineer, where he:\n\n• Built enterprise AI workflow systems with LangGraph\n• Developed shipment tracking with FastAPI + Celery\n• Deployed production systems on Azure Cloud",
  contact:
    "You can reach Fayiz through:\n\n📝 The **Contact Form** on this site\n💼 [LinkedIn](https://www.linkedin.com/in/muhammed-fayiz-7553ba22a/)\n🐙 [GitHub](https://github.com/muhammedfayiz122)\n\nHe typically responds within 24 hours!",
  education:
    "Fayiz holds a **B.Tech in Computer Science** from Kerala Technological University (2021–2025).",
  hire: "Fayiz is currently open to freelance projects, internships, and full-time opportunities in AI automation and backend engineering. Use the contact form or message him on LinkedIn!",
  cv: "You can download Fayiz's CV from the CV section of this site. Personal details are masked for privacy, but full details are available on request through the contact form.",
  ai: "Fayiz builds AI-powered automation systems including:\n\n• Multi-agent workflows (LangGraph, Autogen)\n• RAG pipelines with vector DBs (FAISS, Milvus)\n• Document intelligence systems\n• Automated compliance & tracking systems",
  iot: "Fayiz has built IoT projects including an emotion-reactive Greeting Robot using Raspberry Pi, and edge AI surveillance systems. Check the Research Lab section!",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();

  for (const [key, response] of Object.entries(botResponses)) {
    if (lower.includes(key)) return response;
  }

  if (lower.includes("who") || lower.includes("about"))
    return "Muhammed Fayiz is an AI Automation Engineer, Python Developer, and Agentic Systems Builder. He builds intelligent systems that automate complex business workflows. What specifically would you like to know?";

  if (lower.includes("tech") || lower.includes("stack"))
    return botResponses.skills;

  if (lower.includes("work") || lower.includes("job"))
    return botResponses.experience;

  if (lower.includes("freelance") || lower.includes("available"))
    return botResponses.hire;

  return "I can help you learn about Fayiz's **skills**, **projects**, **experience**, **education**, **IoT work**, or how to **contact** him. What interests you?";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "bot",
      text: "Hey! 👋 I'm Fayiz's AI assistant. Ask me about his skills, projects, experience, or anything else!",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      role: "user",
      text: input.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulate typing delay
    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        role: "bot",
        text: getBotResponse(userMsg.text),
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-all ${
          open
            ? "bg-white/10 text-foreground"
            : "bg-gradient-to-r from-primary to-secondary text-white shadow-primary/30"
        }`}
        aria-label="Toggle chatbot"
      >
        {open ? <HiX size={22} /> : <HiChat size={22} />}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 flex h-[480px] w-[360px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d14]/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-white/5 px-5 py-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary">
                <FaRobot className="text-white" size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Fayiz&apos;s AI Assistant
                </p>
                <p className="text-[10px] text-accent flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  Online
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-primary to-secondary text-white rounded-br-md"
                        : "bg-white/5 text-foreground rounded-bl-md"
                    }`}
                  >
                    <div
                      dangerouslySetInnerHTML={{
                        __html: msg.text
                          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                          .replace(
                            /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
                            '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline text-primary">$1</a>'
                          )
                          .replace(/\n/g, "<br/>")
                          .replace(/• /g, "• "),
                      }}
                    />
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-white/5 px-4 py-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, projects..."
                  className="flex-grow rounded-xl border border-white/5 bg-white/[0.03] px-4 py-2.5 text-sm text-foreground placeholder:text-muted/40 focus:border-primary/30 focus:outline-none transition-all"
                />
                <button
                  type="submit"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-primary to-secondary text-white transition-transform hover:scale-105"
                >
                  <HiPaperAirplane size={16} className="rotate-90" />
                </button>
              </form>
              <p className="mt-2 text-center text-[9px] text-muted/40">
                Rule-based assistant · Not connected to LLM
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
