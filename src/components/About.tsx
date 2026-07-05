"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaGithub, FaCode, FaBriefcase, FaGraduationCap } from "react-icons/fa";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: FaGithub, value: "712+", label: "GitHub Contributions" },
    { icon: FaCode, value: "38", label: "Repositories" },
    { icon: FaBriefcase, value: "2+", label: "Enterprise Projects" },
    { icon: FaGraduationCap, value: "B.Tech", label: "Computer Science" },
  ];

  return (
    <section id="about" className="section-padding dot-grid" ref={ref}>
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            About Me
          </span>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Building the Future with{" "}
            <span className="gradient-text">AI & Automation</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8">
              <p className="mb-4 leading-relaxed text-muted">
                I&apos;m <span className="text-foreground font-medium">Muhammed Fayiz</span>,
                currently <span className="text-primary">Lead Software Engineer at Code7</span>,
                specializing in building intelligent AI-powered and agentic systems
                that solve real-world business problems.
              </p>
              <p className="mb-4 leading-relaxed text-muted">
                My expertise spans <span className="text-primary">multi-agent AI systems</span> using 
                LangGraph and Autogen, <span className="text-primary">RAG pipelines</span> with 
                vector databases, and <span className="text-primary">scalable backend architectures</span> built 
                with FastAPI, Celery, and Redis.
              </p>
              <p className="mb-6 leading-relaxed text-muted">
                I&apos;ve delivered enterprise-grade AI automation solutions deployed on 
                Azure Cloud — from supplier compliance systems with autonomous 
                decision-making to shipment tracking engines handling thousands of 
                real-time updates.
              </p>

              {/* Education */}
              <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
                  <FaGraduationCap className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    B.Tech in Computer Science
                  </p>
                  <p className="text-xs text-muted">
                    Kerala Technological University · 2021 – 2025
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="grid grid-cols-2 gap-4 lg:col-span-2"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="glass glass-hover group flex flex-col items-center justify-center rounded-2xl p-6 text-center transition-all"
              >
                <stat.icon className="mb-3 text-2xl text-primary transition-transform group-hover:scale-110" />
                <span className="text-2xl font-bold text-foreground">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs text-muted">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
