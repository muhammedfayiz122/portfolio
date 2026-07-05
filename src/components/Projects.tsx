"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects, type Project } from "@/data/projects";

const filters = [
  { label: "All", value: "all" },
  { label: "AI / Agents", value: "ai" },
  { label: "ML / CV", value: "ml" },
  { label: "Full Stack", value: "fullstack" },
  { label: "Backend", value: "backend" },
] as const;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass gradient-border group flex flex-col rounded-2xl p-6 transition-all hover:bg-white/[0.04]"
    >
      {/* Header */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          {project.featured && (
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
              Featured
            </span>
          )}
          <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted">
            {project.category}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-foreground"
              aria-label={`${project.title} on GitHub`}
            >
              <FaGithub size={16} />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-accent transition-colors hover:bg-accent/10"
              aria-label={`${project.title} live demo`}
            >
              <FaExternalLinkAlt size={13} />
            </a>
          )}
        </div>
      </div>

      {/* Title + Description */}
      <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
        {project.title}
      </h3>
      <p className="mb-5 flex-grow text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Demo button (if present) */}
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 py-2.5 text-sm font-medium text-primary transition-all hover:from-primary/30 hover:to-secondary/30"
        >
          <FaExternalLinkAlt size={12} />
          View Live Demo
        </a>
      )}
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding dot-grid" ref={ref}>
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Portfolio
          </span>
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Featured{" "}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="mx-auto max-w-lg text-sm text-muted">
            A selection of projects showcasing AI systems, backend engineering,
            and full-stack applications. Each project links to its source code
            and live demo when available.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                activeFilter === f.value
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20"
                  : "glass text-muted hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <p className="mt-12 text-center text-muted">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
