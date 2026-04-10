"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/data";

export function ProjectSection({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        style={{ opacity }}
        className="grid items-center gap-12 md:grid-cols-2"
      >
        {/* Image */}
        <motion.div style={{ y: imageY }} className="relative">
          <div className="glass overflow-hidden rounded-2xl">
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              width={800}
              height={600}
              className="h-auto w-full object-cover"
            />
          </div>
        </motion.div>

        {/* Content */}
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-3xl font-bold tracking-tight">{project.title}</h3>
            {project.badge && (
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                {project.badge}
              </span>
            )}
          </div>

          <p className="mt-4 leading-relaxed text-muted">
            {project.longDescription}
          </p>

          {/* Tech stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-glass-border bg-glass-bg px-3 py-1 text-xs font-medium text-muted"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-6 flex gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                View Live
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                View Code
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
