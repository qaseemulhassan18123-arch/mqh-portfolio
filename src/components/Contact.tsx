"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { PROJECT_CATEGORIES } from "@/lib/constants";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type FormState = {
  fullName: string;
  email: string;
  subject: string;
  projectCategory: (typeof PROJECT_CATEGORIES)[number];
  projectDescription: string;
  companyWebsite: string; // honeypot
};

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  subject: "",
  projectCategory: "Video Editing",
  projectDescription: "",
  companyWebsite: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "setup";
    message: string;
    submissionId?: string;
  } | null>(null);

  // Listen for service card pre-selection
  useEffect(() => {
    const handler = (e: Event) => {
      const cat = (e as CustomEvent<string>).detail;
      if (PROJECT_CATEGORIES.includes(cat as (typeof PROJECT_CATEGORIES)[number])) {
        setForm((prev) => ({
          ...prev,
          projectCategory: cat as (typeof PROJECT_CATEGORIES)[number],
        }));
      }
    };
    window.addEventListener("mqh:select-category", handler);
    return () => window.removeEventListener("mqh:select-category", handler);
  }, []);

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errors.subject = "Please enter a brief subject.";
    }
    if (form.projectDescription.trim().length < 12) {
      errors.projectDescription =
        "Please share at least 12 characters about your project.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        notConfigured?: boolean;
        submissionId?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (res.ok && data.ok) {
        setStatus({
          type: "success",
          message:
            data.message || "Your message has been sent and logged successfully!",
          submissionId: data.submissionId,
        });
        setForm(INITIAL_FORM);
        setFieldErrors({});
      } else if (data.notConfigured) {
        setStatus({
          type: "setup",
          message:
            data.error ||
            "Google Sheets webhook URL is not configured yet. Follow the setup guide in README.md to connect it.",
          submissionId: data.submissionId,
        });
      } else {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus({
          type: "error",
          message:
            data.error ||
            "Something went wrong while sending your message. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error — please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border border-cyan-400/20 bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]/70 transition focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-cyan-400/25";

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-static overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left info column */}
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Get In Touch"
                title="Let's Create Something"
                highlight="Amazing Together."
                subtitle="Have an idea, a creative project, or a digital solution in mind? Let's discuss how we can turn your vision into reality."
              />

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: siteConfig.personalInfo.email,
                    href: `mailto:${siteConfig.personalInfo.email}`,
                    external: false,
                  },
                  {
                    icon: MessageCircle,
                    label: "WhatsApp",
                    value: siteConfig.personalInfo.phone,
                    href: siteConfig.personalInfo.whatsappUrl,
                    external: true,
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: siteConfig.personalInfo.phone,
                    href: `tel:${siteConfig.personalInfo.phone}`,
                    external: false,
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: siteConfig.personalInfo.location,
                    href: "",
                    external: false,
                  },
                ].map(({ icon: Icon, label, value, href, external }) => {
                  const inner = (
                    <>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-[var(--accent-cyan)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-[var(--text-muted)]">{label}</p>
                        <p className="truncate text-sm font-semibold text-[var(--text-main)] transition-colors group-hover:text-[var(--accent-cyan)]">
                          {value}
                        </p>
                      </div>
                    </>
                  );
                  if (href) {
                    return (
                      <a
                        key={label}
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[var(--bg-primary)]/50 p-3.5 transition hover:border-cyan-400/40"
                      >
                        {inner}
                      </a>
                    );
                  }
                  return (
                    <div
                      key={label}
                      className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[var(--bg-primary)]/50 p-3.5"
                    >
                      {inner}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
                <strong className="text-[var(--text-main)]">
                  Google Sheets Backend:
                </strong>{" "}
                Form submissions post securely to{" "}
                <code className="text-[var(--accent-cyan)]">/api/contact</code>, which
                validates input server-side, applies rate limiting, and appends rows to your Google Sheet using environment variables (never exposed in the browser).
              </div>
            </Reveal>

            {/* Right form column */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-2xl border border-white/10 bg-[var(--bg-secondary)]/55 p-6 sm:p-8"
              >
                {/* Honeypot anti-spam field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="companyWebsite">Leave this field empty</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.companyWebsite}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, companyWebsite: e.target.value }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        setFieldErrors((prev) => ({ ...prev, fullName: "" }));
                      }}
                      className={inputBase}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        setFieldErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      className={inputBase}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]"
                    >
                      Subject *
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="Project inquiry"
                      value={form.subject}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, subject: e.target.value }));
                        setFieldErrors((prev) => ({ ...prev, subject: "" }));
                      }}
                      className={inputBase}
                    />
                    {fieldErrors.subject && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {fieldErrors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="projectCategory"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]"
                    >
                      Project Category *
                    </label>
                    <select
                      id="projectCategory"
                      name="projectCategory"
                      value={form.projectCategory}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          projectCategory: e.target
                            .value as (typeof PROJECT_CATEGORIES)[number],
                        }))
                      }
                      className={inputBase}
                    >
                      {PROJECT_CATEGORIES.map((category) => (
                        <option key={category} value={category} className="bg-[#07152B] text-white">
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="projectDescription"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="projectDescription"
                    name="projectDescription"
                    rows={5}
                    required
                    placeholder="Tell me about your goals, timeline, and what you'd like to build or create..."
                    value={form.projectDescription}
                    onChange={(e) => {
                      setForm((prev) => ({
                        ...prev,
                        projectDescription: e.target.value,
                      }));
                      setFieldErrors((prev) => ({
                        ...prev,
                        projectDescription: "",
                      }));
                    }}
                    className={`${inputBase} resize-y`}
                  />
                  {fieldErrors.projectDescription && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.projectDescription}
                    </p>
                  )}
                </div>

                {status && (
                  <div
                    role="status"
                    className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
                      status.type === "success"
                        ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
                        : status.type === "setup"
                          ? "border-amber-400/40 bg-amber-500/10 text-amber-200"
                          : "border-rose-400/40 bg-rose-500/10 text-rose-300"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div>
                      <p>{status.message}</p>
                      {status.submissionId && (
                        <p className="mt-1 text-xs opacity-80">
                          Reference ID: <code>{status.submissionId}</code>
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary-cyan inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
