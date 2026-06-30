"use client";

import { motion } from "framer-motion";
import { Mail, ArrowDownToLine } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/lib/content";
import { SectionHeading } from "@/components/sections/about";

export function Contact() {
  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's talk about your data."
          subtitle="Open to Business Analyst, Data Analyst, Risk Analyst, Fraud Analyst, Decision Science, and Strategy Analyst roles."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-12 glass rounded-3xl p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/15 blur-[100px]" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            <ContactCard
              icon={<Mail size={18} />}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
            <ContactCard
              icon={<LinkedinIcon size={18} />}
              label="LinkedIn"
              value="linkedin.com/in/kiran2207"
              href={profile.linkedin}
              external
            />
            <ContactCard
              icon={<GithubIcon size={18} />}
              label="GitHub"
              value="github.com/kirandabbiril"
              href={profile.github}
              external
            />
            <ContactCard
              icon={<ArrowDownToLine size={18} />}
              label="Résumé"
              value="Download PDF"
              href={profile.resumeUrl}
              download
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
  external,
  download,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download}
      className="glass glass-hover rounded-2xl p-5 flex flex-col gap-3"
    >
      <div className="h-9 w-9 rounded-lg bg-white/5 flex items-center justify-center text-accent">
        {icon}
      </div>
      <div>
        <div className="text-xs text-text-faint">{label}</div>
        <div className="text-sm text-text mt-0.5 break-all">{value}</div>
      </div>
    </a>
  );
}
