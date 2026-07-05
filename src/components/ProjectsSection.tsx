"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaGithub, FaExternalLinkAlt, FaGripVertical } from "react-icons/fa";
import { type Project } from "@/data/projects";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Link from "next/link";

const filters = [
  { label: "All", value: "all" },
  { label: "AI / Agents", value: "ai" },
  { label: "ML / CV", value: "ml" },
  { label: "Full Stack", value: "fullstack" },
  { label: "Backend", value: "backend" },
] as const;

function SortableProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: project.id });

  const animRef = useRef(null);
  const inView = useInView(animRef, { once: true, margin: "-60px" });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.8 : undefined,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <motion.article
        ref={animRef}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        className={`glass gradient-border group flex flex-col rounded-2xl p-6 transition-all hover:bg-white/[0.04] ${
          isDragging ? "shadow-2xl shadow-primary/20 scale-105" : ""
        }`}
      >
        {/* Header */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            {/* Drag handle */}
            <button
              {...attributes}
              {...listeners}
              className="cursor-grab touch-none rounded p-1 text-muted/40 transition-colors hover:text-muted active:cursor-grabbing"
              aria-label="Drag to reorder"
            >
              <FaGripVertical size={12} />
            </button>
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
                onClick={(e) => e.stopPropagation()}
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
                onClick={(e) => e.stopPropagation()}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-accent transition-colors hover:bg-accent/10"
                aria-label={`${project.title} live demo`}
              >
                <FaExternalLinkAlt size={13} />
              </a>
            )}
          </div>
        </div>

        {/* Title + Description — clickable area */}
        <Link href={`/project/${project.id}`} className="flex-grow">
          <h3 className="mb-1 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          {project.meta && (
            <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-primary/70">
              {project.meta}
            </p>
          )}
          <p className="mb-5 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </Link>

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
            onClick={(e) => e.stopPropagation()}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 py-2.5 text-sm font-medium text-primary transition-all hover:from-primary/30 hover:to-secondary/30"
          >
            <FaExternalLinkAlt size={12} />
            View Live Demo
          </a>
        )}

        {/* View details link */}
        <Link
          href={`/project/${project.id}`}
          className="mt-3 text-center text-xs text-muted transition-colors hover:text-primary"
        >
          View Details &rarr;
        </Link>
      </motion.article>
    </div>
  );
}

interface ProjectsProps {
  initialProjects: Project[];
}

export default function Projects({ initialProjects }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [orderedProjects, setOrderedProjects] =
    useState<Project[]>(initialProjects);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  // Load saved order from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("project-order");
    if (saved) {
      try {
        const ids: string[] = JSON.parse(saved);
        const reordered = ids
          .map((id) => initialProjects.find((p) => p.id === id))
          .filter(Boolean) as Project[];
        // Add any new projects not in saved order
        const remaining = initialProjects.filter(
          (p) => !ids.includes(p.id)
        );
        setOrderedProjects([...reordered, ...remaining]);
      } catch {
        setOrderedProjects(initialProjects);
      }
    }
  }, [initialProjects]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setOrderedProjects((items) => {
      const oldIndex = items.findIndex((p) => p.id === active.id);
      const newIndex = items.findIndex((p) => p.id === over.id);
      const newOrder = arrayMove(items, oldIndex, newIndex);
      localStorage.setItem(
        "project-order",
        JSON.stringify(newOrder.map((p) => p.id))
      );
      return newOrder;
    });
  };

  const filtered =
    activeFilter === "all"
      ? orderedProjects
      : orderedProjects.filter((p) => p.category === activeFilter);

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
            Click any project for details. Drag the{" "}
            <FaGripVertical className="inline text-muted/60" size={10} /> handle
            to reorder projects to your preference.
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

        {/* Draggable Grid */}
        <DndContext
          id="projects-dnd"
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={filtered.map((p) => p.id)}
            strategy={rectSortingStrategy}
          >
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project, i) => (
                <SortableProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-muted">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
