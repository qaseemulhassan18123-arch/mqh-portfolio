"use client";

import {
  Database,
  GitBranch,
  Info,
  Layout,
  Lightbulb,
  Rocket,
  Sparkles,
} from "lucide-react";
import { aiPlatforms, devWorkflowSteps } from "@/data/skills";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function WorkflowIcon({
  name,
}: {
  name: "lightbulb" | "sparkles" | "layout" | "database" | "gitBranch" | "rocket";
}) {
  const cls = "h-5 w-5 text-[#00E5FF]";
  switch (name) {
    case "lightbulb":
      return <Lightbulb className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "layout":
      return <Layout className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "gitBranch":
      return <GitBranch className={cls} />;
    case "rocket":
      return <Rocket className={cls} />;
  }
}

export function AIWorkflow() {
  return (
    <section id="ai-workflow" className="relative overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#168BFF]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="AI & Development"
          title="Beyond Creativity:"
          highlight="Building With AI"
          subtitle="Leveraging modern LLM platforms, structured prompt engineering, and streamlined tooling to move from idea to deployed digital product."
          align="center"
        />

        {/* 4 AI Platform Cards with authentic official logos */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aiPlatforms.map((platform, idx) => (
            <Reveal key={platform.id} delay={idx * 0.08}>
              <article className="glass-panel group flex h-full flex-col rounded-3xl p-6">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#030817]/85 p-3 transition-transform duration-300 group-hover:scale-105"
                  style={{ boxShadow: `0 0 28px -8px ${platform.glow}` }}
                >
                  <img
                    src={platform.icon}
                    alt={`${platform.name} official logo`}
                    className={`h-full w-full object-contain ${
                      platform.invertOnLight ? "logo-invert-light" : ""
                    }`}
                  />
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-main)]">
                  {platform.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[var(--accent-cyan)]">
                  {platform.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {platform.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* 6-Step Horizontal Development Workflow */}
        <div className="mt-16 glass-panel-static rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                End-to-End Execution
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-main)]">
                My Development Workflow
              </h3>
            </div>
            <span className="text-xs font-medium text-[var(--text-muted)]">
              Idea → Prompted Build → Shipped App
            </span>
          </div>

          <div className="relative mt-10">
            {/* Animated connecting rail on desktop */}
            <div
              aria-hidden="true"
              className="animate-flow-line pointer-events-none absolute left-8 right-8 top-7 hidden h-0.5 rounded-full lg:block"
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
              {devWorkflowSteps.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.06}>
                  <div className="group relative flex flex-col items-start lg:items-center lg:text-center">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/45 bg-[#07152B] shadow-[0_0_24px_-6px_rgba(0,229,255,0.55)] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#00E5FF]">
                      <WorkflowIcon name={step.icon} />
                    </div>
                    <span className="mt-4 font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.16em] text-[var(--accent-cyan)]">
                      {step.number}
                    </span>
                    <h4 className="mt-1 font-[family-name:var(--font-display)] text-xs font-bold tracking-wide text-[var(--text-main)]">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Explicit Technical Clarification */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
            <p>
              <strong className="text-[var(--text-main)]">Deployment note:</strong>{" "}
              Vercel is used for web application hosting and deployment — not native APK distribution. Android APKs are prepared separately via downloadable APK hosting or suitable Android distribution channels.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
