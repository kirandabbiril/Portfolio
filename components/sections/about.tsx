"use client";

import { motion } from "framer-motion";
import { about } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="About" title="Business problems, solved with data." />

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-text-muted leading-relaxed text-[15.5px]">
                {p}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-3xl p-7"
          >
            <div className="text-xs uppercase tracking-wide text-text-faint mb-4">
              Core Focus Areas
            </div>
            <div className="flex flex-wrap gap-2.5">
              {about.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full glass px-3.5 py-2 text-sm text-text-muted hover:text-text hover:border-card-border-hover transition-colors"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-accent font-medium mb-3">
        <span className="h-px w-8 bg-accent/50" />
        {eyebrow}
      </div>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight max-w-2xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-text-muted max-w-xl text-[15px]">{subtitle}</p>
      )}
    </motion.div>
  );
}
