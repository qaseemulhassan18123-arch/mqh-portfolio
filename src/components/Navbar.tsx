"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { navItems, siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { useTheme } from "./ThemeProvider";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvNotice, setCvNotice] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      let current = "home";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCvClick = () => {
    if (siteConfig.personalInfo.cvUrl) {
      const link = document.createElement("a");
      link.href = siteConfig.personalInfo.cvUrl;
      link.download = "Muhammad-Qaseem-Ul-Hassan-CV.pdf";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
    setCvNotice(true);
    window.setTimeout(() => setCvNotice(false), 4500);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-cyan-400/15 bg-[var(--navbar-bg)] shadow-[0_12px_35px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />

          {/* Desktop nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-[var(--bg-card-glass)] px-2 py-1.5 backdrop-blur-xl lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "text-[#030817]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#168BFF] shadow-[0_0_18px_-4px_rgba(0,229,255,0.75)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCvClick}
              className="hidden items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-[var(--text-main)] transition hover:border-cyan-300 hover:bg-cyan-400/20 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
              Download CV
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/25 bg-[var(--bg-card-glass)] text-[var(--text-main)] transition hover:border-cyan-300 hover:text-[var(--accent-cyan)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/25 bg-[var(--bg-card-glass)] text-[var(--text-main)] transition hover:border-cyan-300 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
              className="overflow-hidden border-b border-cyan-400/20 bg-[var(--bg-card-strong)] backdrop-blur-2xl lg:hidden"
            >
              <nav
                aria-label="Mobile Navigation"
                className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
              >
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-xl px-4 py-2.5 text-sm font-medium transition",
                        isActive
                          ? "bg-gradient-to-r from-[#00E5FF]/20 to-[#168BFF]/20 text-[var(--accent-cyan)] border border-cyan-400/35"
                          : "text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-main)]"
                      )}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleCvClick();
                  }}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl btn-primary-cyan px-4 py-2.5 text-sm"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Graceful notice toast if CV PDF is not yet uploaded */}
      <AnimatePresence>
        {cvNotice && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            role="status"
            className="fixed bottom-6 right-6 z-50 max-w-sm rounded-2xl border border-cyan-400/40 bg-[#07152B]/95 p-4 text-sm text-[#F5F9FF] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-[#00E5FF]">CV Placeholder Ready</p>
                <p className="mt-1 text-xs leading-relaxed text-[#A7B5CA]">
                  Add your PDF file to{" "}
                  <code className="rounded bg-white/10 px-1 py-0.5 text-[#F5F9FF]">
                    public/cv/MQH-CV.pdf
                  </code>{" "}
                  and set <code className="rounded bg-white/10 px-1 py-0.5 text-[#F5F9FF]">cvUrl</code> in{" "}
                  <code className="rounded bg-white/10 px-1 py-0.5 text-[#F5F9FF]">src/data/siteConfig.ts</code>.
                </p>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setCvNotice(false)}
                className="text-[#A7B5CA] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
