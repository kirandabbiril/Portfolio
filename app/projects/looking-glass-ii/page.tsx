import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Info } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CaseSection, MetricCard } from "@/components/case-study/shared";
import { lookingGlassCaseStudy as cs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Looking Glass II — Case Study",
  description: cs.hero.description,
};

export default function LookingGlassPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="mx-auto max-w-5xl px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text transition-colors mb-8"
          >
            <ArrowLeft size={15} />
            Back to projects
          </Link>

          {/* Banner / Hero */}
          <div className="rounded-3xl overflow-hidden relative glass p-10 sm:p-14">
            <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-success/20 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-accent/15 blur-[120px]" />
            <div className="relative z-10">
              <span className="text-xs uppercase tracking-wider text-success font-medium">
                {cs.hero.subtitle}
              </span>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mt-3 max-w-2xl">
                {cs.hero.title}
              </h1>
              <p className="mt-5 text-text-muted max-w-xl leading-relaxed">
                {cs.hero.description}
              </p>
            </div>
          </div>

          {/* Capstone note */}
          <div className="mt-6 glass rounded-2xl p-5 flex items-start gap-3">
            <Info size={16} className="text-accent shrink-0 mt-0.5" />
            <p className="text-xs text-text-muted leading-relaxed">{cs.note}</p>
          </div>

          {/* Overview */}
          <CaseSection number="01" title="Overview">
            <p className="text-text-muted leading-relaxed max-w-3xl">{cs.overview}</p>
            <div className="grid sm:grid-cols-3 gap-4 mt-7">
              {cs.metrics.map((m) => (
                <MetricCard key={m.label} label={m.label} value={m.value} highlight />
              ))}
            </div>
          </CaseSection>

          {/* Business Problem */}
          <CaseSection number="02" title="Business Problem">
            <p className="text-text-muted leading-relaxed max-w-3xl">
              {cs.businessProblem}
            </p>
          </CaseSection>

          {/* Solution */}
          <CaseSection number="03" title="Solution">
            <p className="text-text-muted leading-relaxed max-w-3xl">{cs.solution}</p>
          </CaseSection>

          {/* Methodology */}
          <CaseSection number="04" title="Methodology">
            <ol className="space-y-4">
              {cs.methodology.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="shrink-0 h-7 w-7 rounded-full glass flex items-center justify-center text-xs text-success font-medium">
                    {i + 1}
                  </span>
                  <p className="text-sm text-text-muted leading-relaxed pt-0.5">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </CaseSection>

          {/* Business Impact */}
          <CaseSection number="05" title="Business Impact">
            <div className="grid sm:grid-cols-2 gap-4">
              {cs.businessImpact.map((impact, i) => (
                <div key={i} className="glass rounded-2xl p-5 flex gap-3">
                  <CheckCircle2 size={17} className="text-success shrink-0 mt-0.5" />
                  <p className="text-sm text-text-muted leading-relaxed">{impact}</p>
                </div>
              ))}
            </div>
          </CaseSection>

          {/* Tech Stack */}
          <CaseSection number="06" title="Technology Stack">
            <div className="grid sm:grid-cols-2 gap-3">
              {cs.techStack.map((t) => (
                <div
                  key={t.name}
                  className="glass rounded-xl px-5 py-3.5 flex items-center justify-between gap-4"
                >
                  <span className="text-sm font-medium">{t.name}</span>
                  <span className="text-xs text-text-faint text-right">
                    {t.role}
                  </span>
                </div>
              ))}
            </div>
          </CaseSection>

          {/* CTA back */}
          <div className="pt-14 border-t border-white/10 flex flex-wrap gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full glass h-11 px-6 text-sm font-medium"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
