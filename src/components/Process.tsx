"use client";

import {
  Code2,
  FileText,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
} from "lucide-react";
import { workProcessSteps } from "@/data/skills";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ProcessIcon({
  name,
}: {
  name: "search" | "fileText" | "penTool" | "code2" | "shieldCheck" | "rocket";
}) {
  const cls = "h-5 w-5 text-[#00E5FF]";
  switch (name) {
    case "search":
      return <Search className={cls} />;
    case "fileText":
      return <FileText className={cls} />;
    case "penTool":
      return <PenTool className={cls} />;
    case "code2":
      return <Code2 className={cls} />;
    case "shieldCheck":
      return <ShieldCheck className={cls} />;
    case "rocket":
      return <Rocket className={cls} />;
  }
}

export function Process() {
  return (
    <section id="process" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-static rounded-3xl p-6 sm:p-10 lg:p-12">
          <SectionHeading
            eyebrow="How I Work"
            title="My Work"
            highlight="Process"
            subtitle="A clear, collaborative six-step process from initial discovery to final delivery."
            align="center"
          />

          <div className="relative mt-14">
            {/* Connected neon timeline line */}
            <div
              aria-hidden="true"
              className="animate-flow-line pointer-events-none absolute left-10 right-10 top-8 hidden h-0.5 rounded-full lg:block"
            />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
              {workProcessSteps.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.06}>
                  <div className="group flex flex-col items-center text-center">
                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-cyan-400/50 bg-[#07152B] shadow-[0_0_28px_-6px_rgba(0,229,255,0.6)] transition duration-300 group-hover:scale-110 group-hover:border-[#00E5FF]">
                      <ProcessIcon name={step.icon} />
                    </div>
                    <span className="mt-4 font-[family-name:var(--font-display)] text-sm font-extrabold text-[var(--accent-cyan)]">
                      {step.number}
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold tracking-wider text-[var(--text-main)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[190px] text-xs leading-relaxed text-[var(--text-muted)]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
