"use client";

import { motion } from "framer-motion";

export function CaseSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className="py-14 border-t border-white/10"
    >
      <div className="flex items-baseline gap-4 mb-6">
        <span className="text-xs font-mono text-accent">{number}</span>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      {children}
    </motion.section>
  );
}

export function MetricCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`glass rounded-2xl p-5 ${
        highlight ? "border-accent/40" : ""
      }`}
    >
      <div
        className={`text-2xl font-semibold ${
          highlight ? "gradient-text" : "text-text"
        }`}
      >
        {value}
      </div>
      <div className="text-xs text-text-faint mt-1.5 leading-snug">
        {label}
      </div>
    </div>
  );
}
