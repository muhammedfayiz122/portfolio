"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding" ref={ref}>
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Tech Stack
          </span>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Skills &amp;{" "}
            <span className="gradient-text">Technologies</span>
          </h2>
        </motion.div>

        {/* Skill categories */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * catIdx, duration: 0.5 }}
              className="glass glass-hover rounded-2xl p-6 transition-all"
            >
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-primary">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2 text-sm transition-all hover:border-primary/30 hover:bg-primary/5"
                  >
                    <skill.icon className="text-base text-muted transition-colors group-hover:text-primary" />
                    <span className="text-muted transition-colors group-hover:text-foreground">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
