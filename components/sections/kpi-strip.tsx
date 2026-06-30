"use client";

import { motion } from "framer-motion";
import { kpis } from "@/lib/content";
import { AnimatedCounter } from "@/components/animated-counter";

export function KpiStrip() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpis.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass glass-hover rounded-2xl p-5"
            >
              <div className="text-2xl sm:text-3xl font-semibold gradient-text">
                <AnimatedCounter
                  value={kpi.value}
                  prefix={kpi.prefix}
                  suffix={kpi.suffix}
                  format={kpi.format}
                />
              </div>
              <div className="mt-2 text-xs text-text-muted leading-snug">
                {kpi.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
