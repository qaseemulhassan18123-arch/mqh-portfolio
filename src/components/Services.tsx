"use client";

import {
  ArrowRight,
  BrainCircuit,
  Film,
  Globe,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { services } from "@/data/services";
import type { ServiceItem } from "@/types/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  const cls = "h-6 w-6 text-[#00E5FF]";
  switch (name) {
    case "film":
      return <Film className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "brainCircuit":
      return <BrainCircuit className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
  }
}

export function Services() {
  const handleSelectService = (categoryTag: string) => {
    window.dispatchEvent(
      new CustomEvent("mqh:select-category", { detail: categoryTag })
    );
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What I Offer"
          title="My"
          highlight="Services"
          subtitle="Practical creative and AI-assisted digital services designed to help brands, creators, and individuals bring ideas to life."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.06}>
              <article className="glass-panel group relative flex h-full flex-col overflow-hidden rounded-3xl p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-50"
                />

                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 shadow-[0_0_24px_-8px_rgba(0,229,255,0.45)] transition-transform duration-300 group-hover:scale-105 group-hover:border-cyan-300">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-cyan-400/35 transition-colors group-hover:text-cyan-400/70">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-main)]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {service.shortDescription}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-xs text-[var(--text-muted)]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => handleSelectService(service.categoryTag)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-cyan)] transition hover:gap-3"
                  >
                    Inquire About This Service
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
