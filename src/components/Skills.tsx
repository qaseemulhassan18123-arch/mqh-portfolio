"use client";

import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { skillCategories, skillsConfig } from "@/data/skills";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-y border-cyan-400/10 bg-[var(--bg-secondary)]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Capabilities"
            title="My Professional"
            highlight="Skills"
            subtitle="Organized across creative media, visual design, motion exploration, and AI-assisted development."
          />
          <div className="max-w-sm rounded-2xl border border-cyan-400/20 bg-[var(--bg-card-glass)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]" />
              <span>{skillsConfig.disclaimer}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {skillCategories.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.08}>
              <article className="glass-panel flex h-full flex-col rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cyan-400/15 pb-5">
                  <div className="flex items-center gap-3.5">
                    {category.toolIcon ? (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-[#030817]/80 p-2.5 shadow-inner">
                        <img
                          src={category.toolIcon}
                          alt={category.primaryTool}
                          className={`h-full w-full object-contain ${
                            category.toolIcon.includes("capcut") ? "logo-invert-light" : ""
                          }`}
                        />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-[#00E5FF]/20 to-[#168BFF]/20 font-[family-name:var(--font-display)] text-sm font-extrabold text-[var(--accent-cyan)]">
                        AI
                      </div>
                    )}
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-main)]">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
                    {category.primaryTool}
                  </span>
                </div>

                {category.note && (
                  <p className="mt-4 rounded-xl border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-2 text-xs text-indigo-200">
                    {category.note}
                  </p>
                )}

                {category.toolsList && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.toolsList.map((tool) => (
                      <span
                        key={tool.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[var(--bg-primary)]/55 px-2.5 py-1 text-xs font-medium text-[var(--text-main)]"
                      >
                        {tool.icon && (
                          <img
                            src={tool.icon}
                            alt=""
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 object-contain ${
                              tool.icon.includes("openai") || tool.icon.includes("github")
                                ? "logo-invert-light"
                                : ""
                            }`}
                          />
                        )}
                        {tool.name}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="mt-6 space-y-4">
                  {category.skills.map((skill, sIdx) => (
                    <li key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-[var(--text-main)]">
                          {skill.name}
                        </span>
                        <span className="shrink-0 rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-cyan)]">
                          {skill.stageLabel}
                        </span>
                      </div>
                      {skillsConfig.showSelfAssessedBars &&
                        typeof skill.selfAssessedLevel === "number" && (
                          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.selfAssessedLevel}%` }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{
                                duration: 0.85,
                                delay: Math.min(sIdx * 0.05, 0.3),
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#168BFF] shadow-[0_0_12px_rgba(0,229,255,0.45)]"
                              aria-label={`${skill.name} self-assessed focus bar`}
                            />
                          </div>
                        )}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
