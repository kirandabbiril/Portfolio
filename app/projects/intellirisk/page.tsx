import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CaseSection, MetricCard } from "@/components/case-study/shared";
import { intelliriskCaseStudy as cs } from "@/lib/content";

export const metadata: Metadata = {
  title: "IntelliRisk AI — Case Study",
  description: cs.hero.description,
};

export default function IntelliRiskPage() {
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
            <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-accent/20 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-accent-secondary/15 blur-[120px]" />
            <div className="relative z-10">
              <span className="text-xs uppercase tracking-wider text-accent font-medium">
                {cs.hero.subtitle}
              </span>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mt-3 max-w-2xl">
                {cs.hero.title}
              </h1>
              <p className="mt-5 text-text-muted max-w-xl leading-relaxed">
                {cs.hero.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={cs.hero.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-secondary text-white h-11 px-6 text-sm font-medium hover:-translate-y-0.5 transition-transform"
                >
                  <ExternalLink size={15} />
                  Live Demo
                </a>
                <a
                  href={cs.hero.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full glass h-11 px-6 text-sm font-medium hover:border-card-border-hover hover:-translate-y-0.5 transition-all"
                >
                  <GithubIcon size={15} />
                  View Source
                </a>
              </div>
            </div>
          </div>

          {/* Overview */}
          <CaseSection number="01" title="Overview">
            <p className="text-text-muted leading-relaxed max-w-3xl">{cs.overview}</p>
            <div className="grid sm:grid-cols-3 gap-4 mt-7">
              <MetricCard label="Fraud Detection AUC" value="0.8115" highlight />
              <MetricCard label="Loan Approval AUC" value="0.7656" highlight />
              <MetricCard label="Real Records Trained" value="322,931" />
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

          {/* Dataset */}
          <CaseSection number="04" title="Dataset">
            <div className="grid sm:grid-cols-2 gap-5">
              {cs.dataset.map((d) => (
                <div key={d.module} className="glass rounded-2xl p-6">
                  <h3 className="font-semibold text-sm text-accent">{d.module}</h3>
                  <dl className="mt-4 space-y-2.5 text-sm">
                    <Row k="Source" v={d.source} />
                    <Row k="Records" v={d.records} />
                    <Row k="Features" v={d.features} />
                    <Row k="Context" v={d.context} />
                  </dl>
                </div>
              ))}
            </div>
          </CaseSection>

          {/* Methodology */}
          <CaseSection number="05" title="Methodology">
            <ol className="space-y-4">
              {cs.methodology.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="shrink-0 h-7 w-7 rounded-full glass flex items-center justify-center text-xs text-accent font-medium">
                    {i + 1}
                  </span>
                  <p className="text-sm text-text-muted leading-relaxed pt-0.5">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </CaseSection>

          {/* Workflow diagram */}
          <CaseSection number="06" title="Workflow">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0">
              {cs.workflow.map((step, i) => (
                <div key={step} className="flex items-center">
                  <div className="glass rounded-2xl px-5 py-4 text-sm text-text-muted max-w-[200px]">
                    {step}
                  </div>
                  {i < cs.workflow.length - 1 && (
                    <div className="hidden sm:block w-8 h-px bg-gradient-to-r from-accent/60 to-accent-secondary/60 mx-2" />
                  )}
                </div>
              ))}
            </div>
          </CaseSection>

          {/* Model Performance */}
          <CaseSection number="07" title="Model Performance">
            <div className="grid sm:grid-cols-2 gap-6">
              <PerformanceTable title="Loan Approval Module" rows={cs.modelPerformance.loan} />
              <PerformanceTable title="Fraud Detection Module" rows={cs.modelPerformance.fraud} />
            </div>
          </CaseSection>

          {/* Business Impact */}
          <CaseSection number="08" title="Business Impact">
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
          <CaseSection number="09" title="Technology Stack">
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
            <a
              href={cs.hero.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-secondary text-white h-11 px-6 text-sm font-medium"
            >
              <ExternalLink size={15} />
              Try the Live Demo
            </a>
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

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-text-faint">{k}</dt>
      <dd className="text-text-muted text-right">{v}</dd>
    </div>
  );
}

function PerformanceTable({
  title,
  rows,
}: {
  title: string;
  rows: { model: string; auc: number; accuracy: string; best: boolean }[];
}) {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="font-semibold text-sm mb-4">{title}</h3>
      <div className="space-y-2.5">
        {rows.map((r) => (
          <div
            key={r.model}
            className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${
              r.best ? "bg-accent/10 border border-accent/30" : "bg-white/[0.03]"
            }`}
          >
            <span className={r.best ? "text-text font-medium" : "text-text-muted"}>
              {r.model} {r.best && "⭐"}
            </span>
            <span className="text-right">
              <span className={r.best ? "text-accent font-semibold" : "text-text-muted"}>
                {r.auc.toFixed(4)}
              </span>
              <span className="text-text-faint text-xs ml-2">{r.accuracy}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
