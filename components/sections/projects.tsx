"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { projectsSummary } from "@/lib/content";
import { SectionHeading } from "@/components/sections/about";

export function Projects() {
  return (
    <section id="projects" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects that solve real business problems."
          subtitle="Each project is built like a consulting case study — business problem first, model and dashboard second."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projectsSummary.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-3xl p-[1px] overflow-hidden"
            >
              {/* animated gradient border */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.accentGradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
              />
              <div className="relative glass rounded-[23px] p-6 sm:p-7 h-full flex flex-col group-hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold">{project.name}</h3>
                    <p className="text-sm text-accent mt-1">{project.tagline}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} GitHub repository`}
                        className="h-9 w-9 rounded-full glass flex items-center justify-center hover:border-card-border-hover hover:text-accent transition-colors"
                      >
                        <GithubIcon size={15} />
                      </a>
                    )}
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo`}
                        className="h-9 w-9 rounded-full glass flex items-center justify-center hover:border-card-border-hover hover:text-accent transition-colors"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm text-text-muted leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-base font-semibold text-text">
                        {m.value}
                      </div>
                      <div className="text-[10.5px] text-text-faint uppercase tracking-wide mt-0.5 leading-snug">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-text hover:text-accent transition-colors"
                >
                  View full case study
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
