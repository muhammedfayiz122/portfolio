"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaGithub, FaExternalLinkAlt, FaFlask } from "react-icons/fa";
import { researchItems, type ResearchItem } from "@/data/research";

const categoryFilters = [
  { label: "All", value: "all" },
  { label: "IoT", value: "iot" },
  { label: "AI Research", value: "ai-research" },
  { label: "Robotics", value: "robotics" },
  { label: "Automation", value: "automation" },
] as const;

function ResearchCard({
  item,
  index,
}: {
  item: ResearchItem;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass gradient-border group rounded-2xl p-6 transition-all hover:bg-white/[0.04]"
    >
      {/* Era + Category */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {item.era && (
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
              {item.era}
            </span>
          )}
          <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted">
            {item.category}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {item.githubUrl && (
            <a
              href={item.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-foreground"
            >
              <FaGithub size={14} />
            </a>
          )}
          {item.demoUrl && (
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-accent transition-colors hover:bg-accent/10"
            >
              <FaExternalLinkAlt size={11} />
            </a>
          )}
        </div>
      </div>

      {/* Title + Description */}
      <h3 className="mb-2 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
        {item.title}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-muted">
        {item.description}
      </p>

      {/* Highlights */}
      {item.highlights && item.highlights.length > 0 && (
        <ul className="mb-4 space-y-1.5">
          {item.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-muted">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
              {h}
            </li>
          ))}
        </ul>
      )}

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2">
        {item.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function ResearchLab() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const filtered =
    activeFilter === "all"
      ? researchItems
      : researchItems.filter((r) => r.category === activeFilter);

  return (
    <section id="research" className="section-padding" ref={ref}>
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            <FaFlask size={14} />
            Research Lab
          </span>
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Project{" "}
            <span className="gradient-text">Library</span>
          </h2>
          <p className="mx-auto max-w-lg text-sm text-muted">
            Deep dives into IoT systems and AI research experiments — how each
            was built and what I learned along the way.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {categoryFilters.map((f) => (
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
        <div className="grid gap-6 sm:grid-cols-2">
          {filtered.map((item, i) => (
            <ResearchCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-muted">
            No items in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
