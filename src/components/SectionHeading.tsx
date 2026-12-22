"use client";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300",
            "html-light:text-sky-700"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00E5FF]" />
          <span className="text-[var(--accent-cyan)]">{eyebrow}</span>
        </div>
      )}
      <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
        {title}{" "}
        {highlight && (
          <span className="text-gradient-cyan glow-text-cyan">{highlight}</span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
