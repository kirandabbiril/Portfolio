"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/content";
import { SectionHeading } from "@/components/sections/about";

export function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills across the analytics stack."
          subtitle="From stakeholder-facing BI to production-grade ML — organized by where each tool fits in the workflow."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass glass-hover rounded-2xl p-6"
            >
              <h3 className="text-sm font-semibold text-accent mb-4">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
