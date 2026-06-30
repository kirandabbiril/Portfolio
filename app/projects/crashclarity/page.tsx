import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MapPin, Lightbulb } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CaseSection, MetricCard } from "@/components/case-study/shared";
import { crashClarityCaseStudy as cs } from "@/lib/content";

export const metadata: Metadata = {
  title: "CrashClarity — Case Study",
  description: cs.hero.description,
};

export default function CrashClarityPage() {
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
            <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-accent-secondary/20 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-success/10 blur-[120px]" />
            <div className="relative z-10">
              <span className="text-xs uppercase tracking-wider text-accent-secondary font-medium">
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
                  href={cs.hero.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-secondary to-success text-white h-11 px-6 text-sm font-medium hover:-translate-y-0.5 transition-transform"
                >
                  <GithubIcon size={15} />
                  View Source
                </a>
              </div>
            </div>
          </div>

          {/* Business Problem */}
          <CaseSection number="01" title="Business Problem">
            <p className="text-text-muted leading-relaxed max-w-3xl">
              {cs.businessProblem}
            </p>
          </CaseSection>

          {/* Dataset */}
          <CaseSection number="02" title="Dataset">
            <div className="glass rounded-2xl p-6 grid sm:grid-cols-2 gap-x-10 gap-y-3 text-sm max-w-2xl">
              <Row k="File" v={cs.dataset.file} />
              <Row k="Records" v={cs.dataset.records} />
              <Row k="Period" v={cs.dataset.period} />
              <Row k="Key Variables" v={cs.dataset.variables} />
            </div>
          </CaseSection>

          {/* Exploratory Analysis */}
          <CaseSection number="03" title="Exploratory Analysis">
            <div className="grid sm:grid-cols-2 gap-5">
              {cs.exploratoryAnalysis.map((item) => (
                <div key={item.title} className="glass rounded-2xl p-6">
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="text-sm text-text-muted mt-2.5 leading-relaxed">
                    {item.insight}
                  </p>
                </div>
              ))}
            </div>
          </CaseSection>

          {/* Interactive maps note */}
          <CaseSection number="04" title="Interactive Maps">
            <div className="glass rounded-2xl p-6 flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-accent-secondary/20 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-accent-secondary" />
              </div>
              <p className="text-sm text-text-muted leading-relaxed">
                The source analysis renders an interactive Leaflet map of accident
                hotspots across the UK, layered with severity and junction-type
                filters — letting a transportation planner zoom directly to the
                highest-risk corridors instead of reading a static report. View
                the full interactive report in the GitHub repository.
              </p>
            </div>
          </CaseSection>

          {/* Model */}
          <CaseSection number="05" title="Model">
            <p className="text-text-muted leading-relaxed max-w-3xl mb-6">
              {cs.model.summary}
            </p>
            <div className="glass rounded-2xl p-6">
              <div className="space-y-2.5">
                {cs.model.results.map((r) => (
                  <div
                    key={r.model}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${
                      r.best
                        ? "bg-accent-secondary/10 border border-accent-secondary/30"
                        : "bg-white/[0.03]"
                    }`}
                  >
                    <span className={r.best ? "text-text font-medium" : "text-text-muted"}>
                      {r.model} {r.best && "⭐"}
                    </span>
                    <span className="text-right">
                      <span
                        className={
                          r.best ? "text-accent-secondary font-semibold" : "text-text-muted"
                        }
                      >
                        {r.auc}
                      </span>
                      <span className="text-text-faint text-xs ml-2">{r.type}</span>
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-text-faint mt-4 leading-relaxed">
                {cs.model.note}
              </p>
            </div>
          </CaseSection>

          {/* Business Insights */}
          <CaseSection number="06" title="Business Insights">
            <div className="grid sm:grid-cols-2 gap-4">
              {cs.insights.map((insight, i) => (
                <div key={i} className="glass rounded-2xl p-5 flex gap-3">
                  <Lightbulb size={17} className="text-warning shrink-0 mt-0.5" />
                  <p className="text-sm text-text-muted leading-relaxed">{insight}</p>
                </div>
              ))}
            </div>
          </CaseSection>

          {/* Policy Recommendations */}
          <CaseSection number="07" title="Policy Recommendations">
            <ol className="space-y-4">
              {cs.policyRecommendations.map((rec, i) => (
                <li key={i} className="flex gap-4">
                  <span className="shrink-0 h-7 w-7 rounded-full glass flex items-center justify-center text-xs text-accent-secondary font-medium">
                    {i + 1}
                  </span>
                  <p className="text-sm text-text-muted leading-relaxed pt-0.5">
                    {rec}
                  </p>
                </li>
              ))}
            </ol>
          </CaseSection>

          {/* Business Value */}
          <CaseSection number="08" title="Business Value">
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <MetricCard label="Accident Records Analyzed" value="~104,000" highlight />
              <MetricCard label="Best Model AUC" value="0.612" highlight />
              <MetricCard label="EDA Visualizations Built" value="4+" />
            </div>
            <p className="text-text-muted leading-relaxed max-w-3xl">
              {cs.businessValue}
            </p>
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
              href={cs.hero.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-secondary to-success text-white h-11 px-6 text-sm font-medium"
            >
              <GithubIcon size={15} />
              View Full Report on GitHub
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
