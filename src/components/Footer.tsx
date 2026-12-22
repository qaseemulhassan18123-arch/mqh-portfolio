"use client";

import { ArrowUp } from "lucide-react";
import { navItems, siteConfig } from "@/data/siteConfig";
import { socialLinks } from "@/data/socialLinks";
import { isValidExternalUrl } from "@/lib/utils";
import { Logo } from "./Logo";
import { SocialGlyph } from "./SocialIcon";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-cyan-400/15 bg-[var(--bg-secondary)]/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              {siteConfig.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const ok = isValidExternalUrl(social.url);
                if (ok) {
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/20 bg-[var(--bg-primary)]/60 text-[var(--text-muted)] transition hover:border-cyan-400/60 hover:text-[var(--accent-cyan)]"
                    >
                      <SocialGlyph id={social.id} className="h-4 w-4" />
                    </a>
                  );
                }
                return (
                  <span
                    key={social.id}
                    title={`${social.name} — ${social.handlePlaceholder}`}
                    aria-label={`${social.name} placeholder`}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[var(--bg-primary)]/40 text-[var(--text-muted)]/60"
                  >
                    <SocialGlyph id={social.id} className="h-4 w-4" />
                  </span>
                );
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[var(--text-muted)] md:max-w-md md:justify-end">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition hover:text-[var(--accent-cyan)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-[var(--text-muted)]">{siteConfig.copyright}</p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-[var(--accent-cyan)] transition hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-cyan-400/20"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
