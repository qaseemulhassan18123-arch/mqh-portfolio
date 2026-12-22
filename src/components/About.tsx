"use client";

import { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const [cvHint, setCvHint] = useState(false);

  const infoItems = [
    { icon: User, label: "Name", value: siteConfig.personalInfo.name },
    { icon: Briefcase, label: "Experience", value: siteConfig.personalInfo.experience },
    { icon: MapPin, label: "Location", value: siteConfig.personalInfo.location },
    { icon: Mail, label: "Email", value: siteConfig.personalInfo.email },
    { icon: Phone, label: "Phone", value: siteConfig.personalInfo.phone },
    { icon: GraduationCap, label: "Education", value: siteConfig.personalInfo.education },
  ];

  const handleDownloadCv = () => {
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
    setCvHint(true);
    window.setTimeout(() => setCvHint(false), 4500);
  };

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left bio panel */}
          <Reveal className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
              <SectionHeading
                eyebrow="About Me"
                title="Creativity Meets"
                highlight="Technology."
              />

              <p className="mt-6 text-base leading-relaxed text-[var(--text-muted)]">
                {siteConfig.aboutIntro}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                {siteConfig.aboutSecondary}
              </p>

              {/* Professional Focus pills */}
              <div className="mt-8">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--text-main)]">
                  <Sparkles className="h-4 w-4 text-[var(--accent-cyan)]" />
                  Professional Focus
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {siteConfig.professionalFocus.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-cyan-400/15 bg-[var(--bg-secondary)]/60 px-3.5 py-2.5 text-sm font-medium text-[var(--text-main)]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleDownloadCv}
                  className="btn-primary-cyan inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm"
                >
                  <Download className="h-4 w-4" />
                  Download My CV
                </button>
                <a
                  href="#contact"
                  className="btn-outline-cyan inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
                >
                  Start a Conversation
                </a>
              </div>

              {cvHint && (
                <p
                  role="status"
                  className="mt-4 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-xs text-[var(--accent-cyan)]"
                >
                  Placeholder CV action: place your PDF at{" "}
                  <code className="font-semibold">public/cv/MQH-CV.pdf</code> and update{" "}
                  <code className="font-semibold">personalInfo.cvUrl</code> in{" "}
                  <code className="font-semibold">src/data/siteConfig.ts</code>.
                </p>
              )}
            </div>
          </Reveal>

          {/* Right personal info glass card */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-cyan-400/15 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                    Personal Profile
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-main)]">
                    Quick Information
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Available
                </span>
              </div>

              <dl className="mt-6 space-y-4">
                {infoItems.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/5 bg-[var(--bg-secondary)]/55 p-3.5 transition hover:border-cyan-400/25"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-[var(--accent-cyan)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-[var(--text-muted)]">
                        {label}
                      </dt>
                      <dd className="mt-0.5 break-words text-sm font-semibold text-[var(--text-main)]">
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
