"use client";

import { techStack } from "@/data/skills";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const GROUPS = [
  {
    name: "Creative Tools" as const,
    caption: "Video production, visual design & motion graphics",
  },
  {
    name: "AI Tools" as const,
    caption: "Prompt engineering, planning & AI-assisted building",
  },
  {
    name: "Development & Deployment" as const,
    caption: "Frontend, version control, lightweight data & web hosting",
  },
];

export function TechStack() {
  return (
    <section
      id="tech-stack"
      className="relative border-y border-cyan-400/10 bg-[var(--bg-secondary)]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ecosystem"
          title="Technology"
          highlight="Stack"
          subtitle="Core tools and platforms powering my actual creative, AI-assisted, and web development workflow."
          align="center"
        />

        <div className="mt-14 space-y-10">
          {GROUPS.map((group, gIdx) => {
            const items = techStack.filter((t) => t.group === group.name);
            return (
              <Reveal key={group.name} delay={gIdx * 0.08}>
                <div className="glass-panel-static rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col gap-1 border-b border-cyan-400/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-main)]">
                      {group.name}
                    </h3>
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      {group.caption}
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {items.map((item) => (
                      <div
                        key={item.name}
                        className="group flex flex-col items-center rounded-2xl border border-white/10 bg-[var(--bg-primary)]/50 px-4 py-5 text-center transition duration-300 hover:-translate-y-1 hover:border-cyan-400/45 hover:bg-cyan-400/5 hover:shadow-[0_0_24px_-10px_rgba(0,229,255,0.45)]"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 p-2 transition-transform duration-300 group-hover:scale-110">
                          <img
                            src={item.icon}
                            alt={`${item.name} logo`}
                            loading="lazy"
                            className={`h-full w-full object-contain ${
                              item.invertOnLight ? "logo-invert-light" : ""
                            }`}
                          />
                        </div>
                        <p className="mt-3 text-sm font-semibold text-[var(--text-main)]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                          {item.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
