"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaChevronDown } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";

const roles = [
  "Lead Software Engineer @ Code7",
  "AI Automation Engineer",
  "Agentic Systems Builder",
  "Backend Architect",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentRole = roles[roleIndex];
    if (!isDeleting) {
      setDisplayed(currentRole.slice(0, displayed.length + 1));
      if (displayed.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 2000);
        return;
      }
    } else {
      setDisplayed(currentRole.slice(0, displayed.length - 1));
      if (displayed.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
        return;
      }
    }
  }, [displayed, isDeleting, roleIndex]);

  useEffect(() => {
    const speed = isDeleting ? 40 : 80;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Grid background */}
      <div className="hero-grid pointer-events-none absolute inset-0" />

      {/* Radial gradient orbs */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-secondary/8 blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-muted backdrop-blur-sm"
        >
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          Open to freelance &amp; collaborations
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text">Muhammed Fayiz</span>
        </motion.h1>

        {/* Typed role */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mb-6 text-xl text-muted sm:text-2xl"
        >
          <span className="typing-cursor">{displayed}</span>
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-muted/80 sm:text-lg"
        >
          I build AI-powered systems that think, act, and automate complex
          workflows — from multi-agent pipelines to scalable cloud
          architectures.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:scale-105"
          >
            View Projects
            <span className="transition-transform group-hover:translate-x-0.5">
              &rarr;
            </span>
          </a>
          <a
            href="#cv"
            className="glass glass-hover inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-foreground transition-transform hover:scale-105"
          >
            <HiDownload size={16} />
            Download CV
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-10 flex justify-center gap-4"
        >
          <a
            href="https://github.com/muhammedfayiz122"
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-xl text-muted transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammed-fayiz-7553ba22a/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-xl text-muted transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} />
          </a>
        </motion.div>
      </div>

      {/* Scroll down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-1 text-muted/50 transition-colors hover:text-muted"
          aria-label="Scroll down"
        >
          <FaChevronDown className="animate-bounce" size={14} />
        </a>
      </motion.div>
    </section>
  );
}
