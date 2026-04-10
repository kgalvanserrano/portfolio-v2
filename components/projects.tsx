"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, otherWork } from "@/lib/data";
import { ProjectSection } from "./project-section";

export function Projects() {
  return (
    <section id="work">
      <div className="mx-auto max-w-5xl px-6 pb-8 pt-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-sm font-medium uppercase tracking-widest text-muted"
        >
          Selected Work
        </motion.h2>
      </div>

      {projects.map((project) => (
        <ProjectSection key={project.slug} project={project} />
      ))}

      {/* Other work — compact mention */}
      {otherWork.length > 0 && (
        <div className="mx-auto max-w-5xl px-6 pb-16">
          <div className="glass rounded-2xl p-6">
            <p className="text-xs font-medium uppercase tracking-widest text-muted">
              Other Work
            </p>
            {otherWork.map((work) => (
              <div key={work.title} className="mt-3 flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">{work.title}</p>
                  <p className="mt-1 text-sm text-muted">{work.description}</p>
                </div>
                {work.url && (
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center gap-1 text-sm text-accent transition-colors hover:text-accent-hover"
                  >
                    View
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
