"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from "react-icons/fa";
import { type Project } from "@/data/projects";

export default function ProjectDetailClient({
  project,
}: {
  project: Project;
}) {
  const [readme, setReadme] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReadme() {
      if (!project.githubUrl) {
        setLoading(false);
        return;
      }
      try {
        // Extract owner/repo from GitHub URL
        const match = project.githubUrl.match(
          /github\.com\/([^/]+)\/([^/]+)/
        );
        if (!match) throw new Error("Invalid GitHub URL");
        const [, owner, repo] = match;
        const res = await fetch(
          `https://api.github.com/repos/${owner}/${repo}/readme`,
          {
            headers: { Accept: "application/vnd.github.v3.raw" },
          }
        );
        if (!res.ok) throw new Error("README not found");
        const text = await res.text();
        setReadme(text);
      } catch {
        setReadme(null);
      } finally {
        setLoading(false);
      }
    }
    fetchReadme();
  }, [project.githubUrl]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e4e4e7]">
      {/* Top bar */}
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-sm text-[#71717a] transition-colors hover:text-[#e4e4e7]"
          >
            <FaArrowLeft size={12} />
            Back to Projects
          </Link>
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-[#71717a] transition-colors hover:text-[#e4e4e7]"
              >
                <FaGithub size={14} />
                View on GitHub
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] px-3 py-1.5 text-xs font-semibold text-white"
              >
                <FaExternalLinkAlt size={11} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Demo embed (if available) */}
        {project.demoUrl && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 overflow-hidden rounded-2xl border border-white/5"
          >
            <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-2">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500/60" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/60" />
                <span className="h-3 w-3 rounded-full bg-green-500/60" />
              </div>
              <span className="ml-2 text-xs text-[#71717a]">
                {project.demoUrl}
              </span>
            </div>
            <iframe
              src={project.demoUrl}
              className="h-[500px] w-full bg-white"
              title={`${project.title} demo`}
              sandbox="allow-scripts allow-same-origin"
            />
          </motion.div>
        )}

        {/* Project header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {project.featured && (
              <span className="rounded-md bg-[#00d4ff]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#00d4ff]">
                Featured
              </span>
            )}
            <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#71717a]">
              {project.category}
            </span>
          </div>
          <h1 className="mb-2 text-3xl font-bold sm:text-4xl">
            {project.title}
          </h1>
          {project.meta && (
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-[#00d4ff]/70">
              {project.meta}
            </p>
          )}
          <p className="text-base leading-relaxed text-[#71717a]">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/5 bg-white/[0.03] px-3 py-1 text-xs text-[#71717a]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* README */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-10"
        >
          <h2 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#00d4ff]">
            <FaGithub />
            README.md
          </h2>

          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#00d4ff] border-t-transparent" />
            </div>
          )}

          {!loading && readme && (
            <div className="prose prose-invert prose-sm max-w-none prose-headings:text-[#e4e4e7] prose-p:text-[#a1a1aa] prose-a:text-[#00d4ff] prose-strong:text-[#e4e4e7] prose-code:text-[#00ffb3] prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-[#111118] prose-pre:border prose-pre:border-white/5 prose-img:rounded-lg prose-li:text-[#a1a1aa]">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {readme}
              </ReactMarkdown>
            </div>
          )}

          {!loading && !readme && !project.githubUrl && (
            <p className="py-12 text-center text-sm text-[#71717a]">
              No GitHub repository linked for this project.
            </p>
          )}

          {!loading && !readme && project.githubUrl && (
            <div className="py-12 text-center">
              <p className="mb-4 text-sm text-[#71717a]">
                README could not be loaded. View it directly on GitHub:
              </p>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-2.5 text-sm text-[#e4e4e7] transition-colors hover:bg-white/5"
              >
                <FaGithub size={16} />
                Open on GitHub
              </a>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
