"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageSquarePlus,
  Quote,
  TrendingUp,
} from "lucide-react";
import { professionalHighlights } from "@/data/skills";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "./Reveal";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const hasRealTestimonials = testimonials.length > 0;

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section
      id="testimonials"
      className="relative border-y border-cyan-400/10 bg-[var(--bg-secondary)]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Client Feedback / Honest Collaboration Invitation */}
          <Reveal className="lg:col-span-6">
            <div className="glass-panel flex h-full flex-col rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-[var(--accent-cyan)]">
                    <Quote className="h-4 w-4" />
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-main)]">
                    Client Feedback
                  </h2>
                </div>
                {hasRealTestimonials && testimonials.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous testimonial"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/25 text-[var(--text-main)] transition hover:border-cyan-400 hover:text-[var(--accent-cyan)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next testimonial"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/25 text-[var(--text-main)] transition hover:border-cyan-400 hover:text-[var(--accent-cyan)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {hasRealTestimonials ? (
                <div className="mt-6 flex flex-1 flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={testimonials[index].id}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.28 }}
                      className="rounded-2xl border border-white/10 bg-[var(--bg-primary)]/50 p-6"
                    >
                      <p className="text-base italic leading-relaxed text-[var(--text-main)]">
                        &ldquo;{testimonials[index].feedback}&rdquo;
                      </p>
                      <div className="mt-5 flex items-center gap-3.5">
                        {testimonials[index].avatarUrl ? (
                          <img
                            src={testimonials[index].avatarUrl}
                            alt={testimonials[index].clientName}
                            className="h-11 w-11 rounded-full object-cover border border-cyan-400/35"
                          />
                        ) : (
                          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-400/15 font-bold text-[var(--accent-cyan)]">
                            {testimonials[index].clientName.charAt(0)}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-bold text-[var(--text-main)]">
                            {testimonials[index].clientName}
                          </p>
                          <p className="text-xs text-[var(--text-muted)]">
                            {testimonials[index].clientRole} ·{" "}
                            <span className="text-[var(--accent-cyan)]">
                              {testimonials[index].projectType}
                            </span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {testimonials.length > 1 && (
                    <div className="mt-4 flex justify-center gap-2">
                      {testimonials.map((t, i) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setIndex(i)}
                          aria-label={`View testimonial ${i + 1}`}
                          className={`h-2 rounded-full transition-all ${
                            i === index
                              ? "w-7 bg-[#00E5FF]"
                              : "w-2 bg-white/25 hover:bg-white/45"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* Honest tasteful invitation when no verified client reviews exist yet */
                <div className="mt-6 flex flex-1 flex-col justify-between rounded-2xl border border-dashed border-cyan-400/30 bg-[var(--bg-primary)]/45 p-6 sm:p-7">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
                      <MessageSquarePlus className="h-3.5 w-3.5" />
                      Open for Collaborations
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-main)]">
                      Verified client stories will appear here.
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      I believe in honesty over fabricated reviews. This slider is ready for real feedback as collaborations are completed — add approved quotes inside{" "}
                      <code className="text-[var(--accent-cyan)]">
                        src/data/testimonials.ts
                      </code>
                      .
                    </p>
                  </div>

                  <div className="mt-6">
                    <a
                      href="#contact"
                      className="btn-outline-cyan inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                    >
                      Start a Project Together
                      <ArrowRight className="h-4 w-4 text-[var(--accent-cyan)]" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Right: Verified Professional Highlights ("By The Numbers") */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="glass-panel flex h-full flex-col rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-[var(--accent-cyan)]">
                  <TrendingUp className="h-4 w-4" />
                </span>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-main)]">
                  Professional Highlights
                </h2>
              </div>

              <div className="mt-6 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                {professionalHighlights.map((stat) => (
                  <div
                    key={stat.id}
                    className="flex flex-col justify-center rounded-2xl border border-cyan-400/15 bg-[var(--bg-primary)]/50 p-5 transition hover:border-cyan-400/40"
                  >
                    <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-gradient-cyan glow-text-cyan">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-sm font-bold text-[var(--text-main)]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-[var(--text-muted)]">
                Only verified facts are shown — edit inside{" "}
                <code className="text-[var(--accent-cyan)]">src/data/skills.ts</code> as milestones grow.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
