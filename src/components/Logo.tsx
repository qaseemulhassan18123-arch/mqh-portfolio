"use client";

import { siteConfig } from "@/data/siteConfig";

interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <a
      href="#home"
      aria-label={`${siteConfig.fullName} — Home`}
      className="group inline-flex items-center gap-3 focus-visible:outline-offset-4"
    >
      <span className="relative flex h-10 w-12 items-center justify-center rounded-xl border border-cyan-400/40 bg-[#07152B]/90 shadow-[0_0_20px_-6px_rgba(0,229,255,0.55)] transition-transform duration-300 group-hover:scale-105 group-hover:border-cyan-300">
        <span className="font-[family-name:var(--font-display)] text-sm font-extrabold tracking-tight text-gradient-cyan">
          {siteConfig.brandInitials}
        </span>
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#00E5FF]"
        />
      </span>
      {!compact && (
        <span className="hidden flex-col leading-tight sm:flex">
          <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight text-[var(--text-main)] transition-colors group-hover:text-cyan-400">
            Muhammad Qaseem
          </span>
          <span className="text-[11px] font-medium tracking-wide text-[var(--text-muted)]">
            Ul Hassan
          </span>
        </span>
      )}
    </a>
  );
}
