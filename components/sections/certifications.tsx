"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "@/lib/content";
import { SectionHeading } from "@/components/sections/about";

export function Certifications() {
  return (
    <section id="certifications" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & credentials."
        />

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass rounded-3xl p-7 relative overflow-hidden group"
            >
              <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-accent/10 blur-3xl group-hover:bg-accent/20 transition-colors duration-500" />
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center mb-5">
                <Award size={19} className="text-white" />
              </div>
              <h3 className="font-semibold text-base leading-snug">
                {cert.name}
              </h3>
              <div className="text-xs text-accent mt-1.5">{cert.issuer}</div>
              <div className="text-xs text-text-faint mt-0.5">{cert.date}</div>
              <p className="text-sm text-text-muted mt-4 leading-relaxed">
                {cert.blurb}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
