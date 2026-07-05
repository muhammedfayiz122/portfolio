"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  HiDownload,
  HiShieldCheck,
  HiMail,
  HiPhone,
  HiLocationMarker,
} from "react-icons/hi";
import {
  FaPython,
  FaDocker,
  FaBrain,
  FaServer,
  FaCloud,
  FaDatabase,
} from "react-icons/fa";

export default function CV() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="cv" className="section-padding dot-grid" ref={ref}>
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Resume
          </span>
          <h2 className="text-3xl font-bold sm:text-4xl">
            My{" "}
            <span className="gradient-text">Curriculum Vitae</span>
          </h2>
        </motion.div>

        {/* CV Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass glow rounded-2xl p-8 md:p-10"
        >
          {/* Name + Title */}
          <div className="mb-8 border-b border-white/5 pb-8">
            <h3 className="mb-1 text-2xl font-bold text-foreground">
              Muhammed Fayiz
            </h3>
            <p className="mb-4 text-sm text-primary">
              Lead Software Engineer @ Code7 | AI & Agentic Systems Builder
            </p>

            {/* Masked personal info */}
            <div className="flex flex-wrap gap-4 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <HiMail className="text-primary" />
                <span className="rounded bg-white/5 px-2 py-0.5 blur-[3px] select-none">
                  muham●●●●●●@gmail.com
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <HiPhone className="text-primary" />
                <span className="rounded bg-white/5 px-2 py-0.5 blur-[3px] select-none">
                  +91 ●●●●● ●●●●●
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <HiLocationMarker className="text-primary" />
                <span className="rounded bg-white/5 px-2 py-0.5 blur-[3px] select-none">
                  ●●●●●●, Kerala, India
                </span>
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs text-accent">
              <HiShieldCheck />
              <span>
                Personal details masked for privacy — available on request via{" "}
                <a href="#contact" className="underline hover:text-primary">
                  contact form
                </a>
              </span>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              Professional Summary
            </h4>
            <p className="text-sm leading-relaxed text-muted">
              Lead Software Engineer at Code7 with expertise in building
              multi-agent systems, RAG pipelines, and scalable backend
              architectures. Experienced in delivering enterprise-grade
              solutions on cloud infrastructure using LangGraph, Autogen,
              FastAPI, and Docker. Passionate about leading teams and
              engineering systems that autonomously think, act, and automate
              complex business workflows.
            </p>
          </div>

          {/* Core competencies */}
          <div className="mb-8">
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              Core Competencies
            </h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { icon: FaBrain, label: "Agentic AI Systems" },
                { icon: FaPython, label: "Python / FastAPI" },
                { icon: FaServer, label: "Backend Engineering" },
                { icon: FaCloud, label: "Azure Cloud" },
                { icon: FaDocker, label: "Docker & DevOps" },
                { icon: FaDatabase, label: "PostgreSQL / Redis" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-3 text-xs text-muted"
                >
                  <item.icon className="text-primary" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* Experience snapshot */}
          <div className="mb-8">
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              Experience Highlights
            </h4>
            <div className="space-y-4">
              <div className="border-l-2 border-primary/30 pl-4">
                <p className="text-sm font-medium text-foreground">
                  Lead Software Engineer — Code7
                </p>
                <p className="text-xs text-muted">2025 – Present</p>
                <p className="mt-1 text-xs text-muted">
                  Leading design & delivery of AI-powered and agentic systems · Production LLM/agent workflows · Backend & cloud architecture · Team mentorship
                </p>
              </div>
              <div className="border-l-2 border-primary/30 pl-4">
                <p className="text-sm font-medium text-foreground">
                  AI Automation Engineer — AI FireLabs
                </p>
                <p className="text-xs text-muted">
                  August 2024 – January 2025
                </p>
                <p className="mt-1 text-xs text-muted">
                  LangGraph multi-agent pipelines · Shipment tracking · Azure cloud deployments · FastAPI + Celery backends
                </p>
              </div>
            </div>
          </div>

          {/* Courses & Continuous Learning */}
          <div className="mb-8">
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              Courses & Continuous Learning
            </h4>
            <div className="space-y-4">
              <div className="border-l-2 border-secondary/30 pl-4">
                <p className="text-sm font-medium text-foreground">
                  LLMOps – Industry Ready Projects
                </p>
                <p className="text-xs text-muted">Krish Naik · Live Cohort</p>
                <p className="mt-1 text-xs text-muted">
                  Production LLMOps: RAG, fine-tuning, vector DBs, LangChain / LlamaIndex / Hugging Face, FastAPI, Docker, CI/CD & monitoring — 7 hands-on projects + deployable capstone.
                </p>
              </div>
              <div className="border-l-2 border-secondary/30 pl-4">
                <p className="text-sm font-medium text-foreground">
                  2.0 Agentic AI & Generative AI Application with Cloud Bootcamp
                </p>
                <p className="text-xs text-muted">Krish Naik · Live Bootcamp</p>
                <p className="mt-1 text-xs text-muted">
                  Building, deploying & managing AI agents at scale — agentic frameworks, multi-agent collaboration, AI-powered automation, and end-to-end cloud deployment.
                </p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mb-8">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              Education
            </h4>
            <p className="text-sm text-foreground">
              B.Tech in Computer Science
            </p>
            <p className="text-xs text-muted">
              Kerala Technological University · 2021 – 2025
            </p>
          </div>

          {/* Download CTA */}
          <div className="flex flex-col items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-6 text-center">
            <p className="text-sm text-muted">
              Want the full CV with complete details?
            </p>
            <a
              href="/cv/Muhammed_Fayiz_CV.pdf"
              download="Muhammed_Fayiz_CV.pdf"
              type="application/pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:scale-105"
            >
              <HiDownload size={16} />
              Download Full CV (PDF)
            </a>
            <p className="text-[11px] text-muted/60">
              Place your CV PDF at{" "}
              <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">
                public/cv/Muhammed_Fayiz_CV.pdf
              </code>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
