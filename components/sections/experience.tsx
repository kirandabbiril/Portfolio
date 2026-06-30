"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { experience, education } from "@/lib/content";
import { SectionHeading } from "@/components/sections/about";

export function Experience() {
  return (
    <section id="experience" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Career Path"
          title="Experience & Education"
          subtitle="Six years moving between banking operations and applied analytics research."
        />

        <div className="mt-14 relative">
          {/* vertical line */}
          <div className="absolute left-[18px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-card-border to-transparent sm:-translate-x-1/2" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <TimelineItem key={item.role} index={i} icon={<Briefcase size={15} />}>
                <div className="glass rounded-2xl p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{item.role}</h3>
                    <span className="text-xs text-text-faint">{item.period}</span>
                  </div>
                  <div className="text-sm text-accent mt-1">
                    {item.org} · {item.location}
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {item.bullets.map((b, bi) => (
                      <li
                        key={bi}
                        className="text-sm text-text-muted leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-accent/60"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </TimelineItem>
            ))}

            {education.map((item) => (
              <TimelineItem key={item.degree} index={0} icon={<GraduationCap size={15} />}>
                <div className="glass rounded-2xl p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{item.degree}</h3>
                    <span className="text-xs text-text-faint">{item.period}</span>
                  </div>
                  <div className="text-sm text-accent-secondary mt-1">
                    {item.org} · {item.location}
                  </div>
                </div>
              </TimelineItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  children,
  icon,
  index,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  index: number;
}) {
  const isRight = index % 2 === 1;
  return (
    <motion.div
      initial={{ opacity: 0, x: isRight ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-10"
    >
      <div className="absolute left-0 sm:left-1/2 top-1.5 sm:-translate-x-1/2 h-9 w-9 rounded-full glass flex items-center justify-center text-accent z-10">
        {icon}
      </div>
      <div className={isRight ? "sm:col-start-2" : ""}>{children}</div>
    </motion.div>
  );
}
