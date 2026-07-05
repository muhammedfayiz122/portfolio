"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experiences } from "@/data/experience";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Experience
          </span>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Professional{" "}
            <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent md:left-1/2 md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              className={`relative mb-12 last:mb-0 md:w-[calc(50%-2rem)] ${
                i % 2 === 0 ? "md:mr-auto md:pr-0" : "md:ml-auto md:pl-0"
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute top-6 h-3 w-3 rounded-full bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30 left-[1.19rem] md:left-auto ${
                  i % 2 === 0 ? "md:-right-[1.65rem]" : "md:-left-[1.65rem]"
                }`}
              />

              {/* Card */}
              <div className="glass glass-hover ml-14 rounded-2xl p-6 md:ml-0">
                {/* Period badge */}
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-md bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {exp.type}
                  </span>
                  <span className="text-xs text-muted">{exp.period}</span>
                </div>

                <h3 className="mb-1 text-lg font-semibold text-foreground">
                  {exp.title}
                </h3>
                <p className="mb-4 text-sm text-muted">{exp.company}</p>

                <ul className="mb-4 space-y-2">
                  {exp.description.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
