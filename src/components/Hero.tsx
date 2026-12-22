"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Film,
  MessageSquare,
  Palette,
  Sparkles,
} from "lucide-react";
import { heroFloatingCards, siteConfig } from "@/data/siteConfig";
import { socialLinks } from "@/data/socialLinks";
import { isValidExternalUrl } from "@/lib/utils";
import { SocialGlyph } from "./SocialIcon";

function CardIcon({ name }: { name: "film" | "palette" | "code" | "sparkles" }) {
  const cls = "h-4 w-4 text-[#00E5FF]";
  switch (name) {
    case "film":
      return <Film className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
  }
}

export function Hero() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handlePlaceholderSocial = (name: string) => {
    setSocialNotice(
      `${name} link is currently a placeholder. Update src/data/socialLinks.ts with your profile URL.`
    );
    window.setTimeout(() => setSocialNotice(null), 4000);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pb-24"
    >
      {/* Background atmospheric glow & cyber grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#168BFF]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[480px] w-[480px] rounded-full bg-[#00E5FF]/14 blur-[125px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-primary)] to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--accent-cyan)] backdrop-blur-md sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
            {siteConfig.shortRoleBadge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.08] tracking-tight text-[var(--text-main)] sm:text-5xl xl:text-6xl"
          >
            Turning{" "}
            <span className="text-gradient-cyan glow-text-cyan">
              Creative Ideas
            </span>{" "}
            Into{" "}
            <span className="text-gradient-cyan glow-text-cyan">
              Digital Experiences.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
          >
            {siteConfig.heroSummary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="btn-primary-cyan inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm sm:text-base"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="btn-outline-cyan inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:text-base"
            >
              Let&apos;s Collaborate
              <MessageSquare className="h-4 w-4 text-[var(--accent-cyan)]" />
            </a>
          </motion.div>

          {/* Social Links (Configurable placeholders) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-8"
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Connect (Configurable Links)
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {socialLinks.map((social) => {
                const configured = isValidExternalUrl(social.url);
                if (configured) {
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-[var(--bg-card-glass)] text-[var(--text-muted)] transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-[var(--accent-cyan)] hover:shadow-[0_0_20px_-6px_rgba(0,229,255,0.6)]"
                    >
                      <SocialGlyph id={social.id} className="h-4 w-4" />
                    </a>
                  );
                }
                return (
                  <button
                    key={social.id}
                    type="button"
                    onClick={() => handlePlaceholderSocial(social.name)}
                    aria-label={`${social.name} (${social.handlePlaceholder})`}
                    title={`${social.name} — ${social.handlePlaceholder}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-[var(--bg-card-glass)] text-[var(--text-muted)] transition hover:-translate-y-0.5 hover:border-cyan-400/55 hover:text-[var(--accent-cyan)]"
                  >
                    <SocialGlyph id={social.id} className="h-4 w-4" />
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {socialNotice && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  role="status"
                  className="mt-3 max-w-md rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 text-xs text-[var(--accent-cyan)]"
                >
                  {socialNotice}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — REAL PORTRAIT COMPOSITION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center lg:col-span-6"
        >
          {/* Availability badge above portrait */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-emerald-400">{siteConfig.availabilityBadge}</span>
          </div>

          {/* Portrait frame with futuristic circular aura */}
          <div className="relative flex h-[380px] w-full max-w-[460px] items-end justify-center sm:h-[460px] lg:h-[500px]">
            {/* Outer glowing ambient circle */}
            <div
              aria-hidden="true"
              className="animate-pulse-aura absolute bottom-6 h-[290px] w-[290px] rounded-full bg-gradient-to-tr from-[#168BFF]/35 via-[#00E5FF]/25 to-transparent blur-2xl sm:h-[360px] sm:w-[360px]"
            />

            {/* Crisp futuristic circular disc backdrop */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 h-[270px] w-[270px] rounded-full border border-cyan-400/35 bg-gradient-to-b from-[#0b2a52]/90 via-[#07152b]/95 to-[#030817]/90 shadow-[0_0_80px_-15px_rgba(0,229,255,0.45),inset_0_0_50px_rgba(22,139,255,0.22)] sm:h-[340px] sm:w-[340px]"
            />

            {/* Decorative rotating orbital ring */}
            <div
              aria-hidden="true"
              className="animate-spin-slow pointer-events-none absolute bottom-1 h-[310px] w-[310px] rounded-full border border-dashed border-cyan-400/25 sm:h-[385px] sm:w-[385px]"
            >
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00E5FF] shadow-[0_0_14px_#00E5FF]" />
              <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#168BFF] shadow-[0_0_12px_#168BFF]" />
            </div>

            {/* Subtle static particles */}
            <span
              aria-hidden="true"
              className="absolute left-10 top-12 h-2 w-2 rounded-full bg-[#00E5FF]/70 blur-[1px]"
            />
            <span
              aria-hidden="true"
              className="absolute right-14 top-20 h-1.5 w-1.5 rounded-full bg-[#168BFF]/90"
            />
            <span
              aria-hidden="true"
              className="absolute left-16 bottom-24 h-1.5 w-1.5 rounded-full bg-cyan-300/60"
            />
            <span
              aria-hidden="true"
              className="absolute right-10 bottom-32 h-2 w-2 rounded-full bg-cyan-400/60 blur-[1px]"
            />

            {/* REAL USER PHOTOGRAPH (High-res cutout PNG — 100% preserved identity) */}
            <div className="relative z-10 flex h-[340px] w-[320px] items-end justify-center sm:h-[420px] sm:w-[410px] lg:h-[460px] lg:w-[450px]">
              <img
                src="/images/profile.png?v=2"
                alt="Portrait of Muhammad Qaseem Ul Hassan"
                className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_34px_rgba(0,229,255,0.22)]"
              />
            </div>

            {/* Desktop Floating Glassmorphism Info Cards */}
            <div className="animate-float-slow glass-panel-static absolute -left-2 top-16 z-20 hidden rounded-2xl px-3.5 py-2.5 sm:flex sm:items-center sm:gap-2.5 lg:-left-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/15 border border-cyan-400/30">
                <CardIcon name={heroFloatingCards[0].icon} />
              </span>
              <div>
                <p className="text-xs font-bold text-[var(--text-main)]">
                  {heroFloatingCards[0].title}
                </p>
                <p className="text-[10px] font-medium text-[var(--accent-cyan)]">
                  {heroFloatingCards[0].subtitle}
                </p>
              </div>
            </div>

            <div className="animate-float-delayed glass-panel-static absolute -right-2 top-10 z-20 hidden rounded-2xl px-3.5 py-2.5 sm:flex sm:items-center sm:gap-2.5 lg:-right-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/15 border border-cyan-400/30">
                <CardIcon name={heroFloatingCards[1].icon} />
              </span>
              <div>
                <p className="text-xs font-bold text-[var(--text-main)]">
                  {heroFloatingCards[1].title}
                </p>
                <p className="text-[10px] font-medium text-[var(--accent-cyan)]">
                  {heroFloatingCards[1].subtitle}
                </p>
              </div>
            </div>

            <div className="animate-float-delayed glass-panel-static absolute -left-2 bottom-20 z-20 hidden rounded-2xl px-3.5 py-2.5 sm:flex sm:items-center sm:gap-2.5 lg:-left-8">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/15 border border-cyan-400/30">
                <CardIcon name={heroFloatingCards[2].icon} />
              </span>
              <div>
                <p className="text-xs font-bold text-[var(--text-main)]">
                  {heroFloatingCards[2].title}
                </p>
                <p className="text-[10px] font-medium text-[var(--accent-cyan)]">
                  {heroFloatingCards[2].subtitle}
                </p>
              </div>
            </div>

            <div className="animate-float-slow glass-panel-static absolute -right-1 bottom-12 z-20 hidden rounded-2xl px-3.5 py-2.5 sm:flex sm:items-center sm:gap-2.5 lg:-right-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/15 border border-cyan-400/30">
                <CardIcon name={heroFloatingCards[3].icon} />
              </span>
              <div>
                <p className="text-xs font-bold text-[var(--text-main)]">
                  {heroFloatingCards[3].title}
                </p>
                <p className="text-[10px] font-medium text-[var(--accent-cyan)]">
                  {heroFloatingCards[3].subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile compact floating cards grid (keeps mobile spotless, zero overlap) */}
          <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-2.5 sm:hidden">
            {heroFloatingCards.map((card) => (
              <div
                key={card.id}
                className="glass-panel-static flex items-center gap-2 rounded-xl px-3 py-2"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/15">
                  <CardIcon name={card.icon} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-bold text-[var(--text-main)]">
                    {card.title}
                  </p>
                  <p className="text-[10px] text-[var(--accent-cyan)]">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
