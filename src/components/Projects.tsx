"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Film,
  FolderGit2,
  Play,
  X,
} from "lucide-react";
import { projectFilters, projects } from "@/data/projects";
import type { ProjectFilter, ProjectItem } from "@/types/portfolio";
import { cn, getVideoEmbedUrl, isValidExternalUrl } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All Projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  const videoEmbed = selectedProject?.videoUrl
    ? getVideoEmbedUrl(selectedProject.videoUrl)
    : null;

  return (
    <section
      id="projects"
      className="relative border-y border-cyan-400/10 bg-[var(--bg-secondary)]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Portfolio Showcase"
            title="Selected"
            highlight="Projects"
            subtitle="Editable showcase slots structured for video reels, design collections, motion graphics, websites, and AI applications."
          />
          <p className="max-w-sm rounded-2xl border border-cyan-400/20 bg-[var(--bg-card-glass)] px-4 py-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
            These cards are editable placeholders ready for your real thumbnails, videos, and live URLs inside{" "}
            <code className="text-[var(--accent-cyan)]">src/data/projects.ts</code>.
          </p>
        </div>

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {projectFilters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm",
                  active
                    ? "bg-gradient-to-r from-[#00E5FF] to-[#168BFF] text-[#030817] shadow-[0_0_22px_-6px_rgba(0,229,255,0.75)]"
                    : "border border-cyan-400/20 bg-[var(--bg-card-glass)] text-[var(--text-muted)] hover:border-cyan-400/45 hover:text-[var(--text-main)]"
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project cards grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="glass-panel group flex h-full flex-col overflow-hidden rounded-3xl"
              >
                {/* Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View ${project.title}`}
                  className="relative aspect-video w-full overflow-hidden bg-[#030817] text-left focus-visible:outline-offset-[-2px]"
                >
                  <img
                    src={project.thumbnail}
                    alt={project.thumbnailAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#030817]/90 via-[#030817]/20 to-transparent"
                  />

                  <span className="absolute left-3.5 top-3.5 rounded-full border border-cyan-400/35 bg-[#030817]/80 px-3 py-1 text-[11px] font-semibold text-[#00E5FF] backdrop-blur-md">
                    {project.categoryLabel}
                  </span>

                  {project.isPlaceholder && (
                    <span className="absolute right-3.5 top-3.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-[10px] font-semibold text-amber-300 backdrop-blur-md">
                      {project.statusLabel}
                    </span>
                  )}

                  {(project.category === "Video Editing" ||
                    project.category === "Motion Graphics") && (
                    <span className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/50 bg-[#030817]/80 text-[#00E5FF] shadow-[0_0_20px_-4px_rgba(0,229,255,0.65)] transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-4 w-4 fill-current" />
                    </span>
                  )}
                </button>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-main)] transition-colors group-hover:text-[var(--accent-cyan)]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-cyan)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-main)] transition hover:text-[var(--accent-cyan)]"
                      >
                        View Project
                        <ArrowUpRight className="h-4 w-4 text-[var(--accent-cyan)]" />
                      </button>

                      {isValidExternalUrl(project.liveUrl) && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-cyan)] hover:underline"
                        >
                          Live <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* PROJECT DETAIL / VIDEO PLAYER MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#020612]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-cyan-400/35 bg-[#07152B] text-[#F5F9FF] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#030817]/80 text-white transition hover:border-cyan-400 hover:text-[#00E5FF]"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Media viewport (embedded video player OR thumbnail preview) */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#030817]">
                {videoEmbed?.type === "iframe" ? (
                  <iframe
                    src={videoEmbed.src}
                    title={selectedProject.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : videoEmbed?.type === "video" ? (
                  <video
                    src={videoEmbed.src}
                    controls
                    poster={selectedProject.thumbnail}
                    className="h-full w-full object-contain bg-black"
                  />
                ) : (
                  <>
                    <img
                      src={selectedProject.thumbnail}
                      alt={selectedProject.thumbnailAlt}
                      className="h-full w-full object-cover"
                    />
                    {(selectedProject.category === "Video Editing" ||
                      selectedProject.category === "Motion Graphics") && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#030817]/45 p-6 text-center">
                        <div className="rounded-2xl border border-cyan-400/35 bg-[#030817]/85 px-5 py-3.5 backdrop-blur-md">
                          <Film className="mx-auto h-6 w-6 text-[#00E5FF]" />
                          <p className="mt-2 text-sm font-semibold text-white">
                            Video Player Ready
                          </p>
                          <p className="mt-1 text-xs text-[#A7B5CA]">
                            Add an MP4 path or YouTube/Vimeo link to{" "}
                            <code className="text-[#00E5FF]">videoUrl</code> in{" "}
                            <code>src/data/projects.ts</code>.
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-[#00E5FF]">
                    {selectedProject.categoryLabel}
                  </span>
                  {selectedProject.isPlaceholder && (
                    <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                      Editable Placeholder — Not Claimed as Completed Client Work
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A7B5CA] sm:text-base">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00E5FF]">
                    Tools & Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00E5FF]">
                    Slot Notes
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#A7B5CA]">
                    {selectedProject.highlights.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5FF]" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  {isValidExternalUrl(selectedProject.liveUrl) && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-cyan inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm"
                    >
                      Open Live Project
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {isValidExternalUrl(selectedProject.repoUrl) && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-cyan inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                    >
                      <FolderGit2 className="h-4 w-4 text-[#00E5FF]" />
                      View Source
                    </a>
                  )}
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="btn-outline-cyan inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                  >
                    Discuss a Similar Project
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
