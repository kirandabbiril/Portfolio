"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  Tooltip,
  BarChart,
  Bar,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { ArrowDownToLine, FolderOpenDot, TrendingUp, ShieldCheck } from "lucide-react";
import { profile, heroDashboard } from "@/lib/content";
import { AnimatedCounter } from "@/components/animated-counter";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-grid"
    >
      {/* ambient gradient glow */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[560px] w-[560px] rounded-full bg-accent/20 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 -left-40 h-[480px] w-[480px] rounded-full bg-accent-secondary/15 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left: bio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="mb-7">
            <div className="relative h-24 w-24 rounded-full overflow-hidden ring-2 ring-accent/40 shadow-[0_8px_30px_-8px_rgba(79,123,255,0.5)]">
              <Image
                src={profile.photoUrl}
                alt={profile.name}
                fill
                sizes="96px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-text-muted mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            Open to Business / Data / Risk Analyst roles
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.1] tracking-tight">
            Hi, I&apos;m{" "}
            <span className="gradient-text">{profile.name}</span>.
          </h1>

          <p className="mt-5 text-lg text-text-muted font-medium">
            {profile.roles.join(" · ")}
          </p>

          <p className="mt-5 text-base text-text-muted leading-relaxed max-w-lg">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-secondary text-white shadow-[0_8px_30px_-8px_rgba(79,123,255,0.55)] hover:shadow-[0_12px_40px_-8px_rgba(79,123,255,0.75)] hover:-translate-y-0.5 transition-all duration-300 h-12 px-7 text-sm font-medium"
            >
              <ArrowDownToLine size={16} />
              Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full glass hover:border-card-border-hover hover:-translate-y-0.5 transition-all duration-300 h-12 px-7 text-sm font-medium"
            >
              <FolderOpenDot size={16} />
              View Projects
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 text-sm text-text-faint">
            <div>
              <div className="text-2xl font-semibold text-text">6+</div>
              Years in Analytics
            </div>
            <div className="h-8 w-px bg-card-border" />
            <div>
              <div className="text-2xl font-semibold text-text">3</div>
              Industries Served
            </div>
            <div className="h-8 w-px bg-card-border" />
            <div>
              <div className="text-2xl font-semibold text-text">200+</div>
              Branches Covered
            </div>
          </div>
        </motion.div>

        {/* Right: animated dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="glass rounded-3xl p-5 sm:p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <span className="h-2 w-2 rounded-full bg-success" />
                Risk Intelligence — Live View
              </div>
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
            </div>

            {/* KPI row */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <KpiTile
                icon={<TrendingUp size={14} className="text-success" />}
                label="Credit Approval Rate"
                value={
                  <>
                    <AnimatedCounter value={heroDashboard.creditApprovalRate} format="decimal" duration={1.8} />%
                  </>
                }
              />
              <KpiTile
                icon={<ShieldCheck size={14} className="text-accent" />}
                label="Fraud Detection AUC"
                value={
                  <>
                    <AnimatedCounter value={heroDashboard.fraudDetectionAuc} format="decimal" duration={1.8} />%
                  </>
                }
              />
            </div>

            {/* line chart */}
            <div className="glass rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-text-muted">Approval Rate Trend</span>
                <span className="text-xs text-success">+8.6%</span>
              </div>
              <div className="h-[90px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={heroDashboard.approvalTrend}>
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#6B7488", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "#0B1830",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 12,
                        fontSize: 12,
                      }}
                      labelStyle={{ color: "#9AA5B8" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="rate"
                      stroke="#4F7BFF"
                      strokeWidth={2.5}
                      dot={false}
                      animationDuration={1500}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* SHAP importance */}
              <div className="glass rounded-2xl p-4">
                <span className="text-xs text-text-muted">SHAP Feature Importance</span>
                <div className="h-[110px] mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={heroDashboard.shapImportance}
                      layout="vertical"
                      margin={{ left: 0, right: 8 }}
                    >
                      <YAxis
                        dataKey="feature"
                        type="category"
                        tick={{ fill: "#6B7488", fontSize: 9 }}
                        axisLine={false}
                        tickLine={false}
                        width={70}
                      />
                      <XAxis type="number" hide />
                      <Bar
                        dataKey="value"
                        fill="#7C5CFF"
                        radius={[0, 4, 4, 0]}
                        animationDuration={1500}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* customer segments donut */}
              <div className="glass rounded-2xl p-4">
                <span className="text-xs text-text-muted">Customer Segments</span>
                <div className="h-[110px] mt-1 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={heroDashboard.customerSegments}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={28}
                        outerRadius={44}
                        paddingAngle={3}
                        animationDuration={1500}
                      >
                        {heroDashboard.customerSegments.map((seg) => (
                          <Cell key={seg.name} fill={seg.color} stroke="none" />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* floating risk score badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="hidden sm:block absolute -right-5 -bottom-5 glass rounded-2xl px-5 py-4 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)]"
          >
            <div className="text-xs text-text-muted">Portfolio Risk Score</div>
            <div className="text-2xl font-semibold text-warning mt-1">
              <AnimatedCounter value={heroDashboard.riskScore} duration={2} /> / 100
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function KpiTile({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center gap-1.5 text-text-muted text-xs mb-1.5">
        {icon}
        {label}
      </div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}
