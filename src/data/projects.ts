import type { ProjectItem, ProjectFilter } from "@/types/portfolio";

export const projectFilters: ProjectFilter[] = [
  "All Projects",
  "Video Editing",
  "Graphic Design",
  "Motion Graphics",
  "Websites",
  "AI Applications",
];

/**
 * Editable Project Showcase Management
 * ------------------------------------------------------------------
 * All entries below are clearly marked `isPlaceholder: true`.
 * To add your real work:
 * 1. Drop your thumbnail image in `public/images/projects/` (or video in `public/videos/`).
 * 2. Update `thumbnail`, `title`, `description`, `tools`, `liveUrl`, or `videoUrl`.
 * 3. Set `isPlaceholder: false`.
 */
export const projects: ProjectItem[] = [
  {
    id: "project-01",
    title: "Professional Video Editing",
    category: "Video Editing",
    categoryLabel: "Video Editing",
    description:
      "Editable showcase slot for short-form social media edits, transitions, audio sync, and visual storytelling reels crafted in CapCut Pro.",
    tools: ["CapCut Pro"],
    thumbnail: "/images/projects/video-editing.jpg",
    thumbnailAlt: "Placeholder showcase visual for video editing timeline and color grading",
    isPlaceholder: true,
    liveUrl: "",
    videoUrl: "",
    statusLabel: "Editable Placeholder",
    highlights: [
      "Supports embedded MP4 video files (/videos/...) or YouTube/Vimeo links",
      "Ideal for reels, promotional videos, and creator edits",
      "Replace thumbnail & description in src/data/projects.ts",
    ],
  },
  {
    id: "project-02",
    title: "Social Media Creative Collection",
    category: "Graphic Design",
    categoryLabel: "Graphic Design",
    description:
      "Editable showcase slot for branded social posts, thumbnails, promotional banners, and marketing creatives designed in Canva Pro.",
    tools: ["Canva Pro"],
    thumbnail: "/images/projects/graphic-design.jpg",
    thumbnailAlt: "Placeholder showcase visual for social media graphic design collage",
    isPlaceholder: true,
    liveUrl: "",
    statusLabel: "Editable Placeholder",
    highlights: [
      "Showcases visual composition, typography, and layout consistency",
      "Ready for campaign galleries, thumbnails, and social sets",
      "Swap in exported PNG/JPG assets inside public/images/projects/",
    ],
  },
  {
    id: "project-03",
    title: "Animated Audio Spectrum",
    category: "Motion Graphics",
    categoryLabel: "Motion Graphics",
    description:
      "Editable showcase slot for radial audio spectrum visualizations, animated text layers, and frame-blending experiments built in Adobe After Effects.",
    tools: ["Adobe After Effects"],
    thumbnail: "/images/projects/motion-graphics.jpg",
    thumbnailAlt: "Placeholder showcase visual for neon cyan radial audio spectrum animation",
    isPlaceholder: true,
    videoUrl: "",
    statusLabel: "Editable Placeholder",
    highlights: [
      "Opens in the integrated video player modal once videoUrl is added",
      "Highlights audio-reactive visuals and animated kinetic typography",
      "Honest representation of hands-on After Effects exploration",
    ],
  },
  {
    id: "project-04",
    title: "Professional Business Website",
    category: "Websites",
    categoryLabel: "Web Development",
    description:
      "Editable showcase slot for modern, responsive business websites crafted through AI-assisted development workflows with clean UI/UX.",
    tools: ["AI-Assisted Development", "Next.js", "Tailwind CSS"],
    thumbnail: "/images/projects/business-website.jpg",
    thumbnailAlt: "Placeholder showcase visual for dark modern business website interface",
    isPlaceholder: true,
    liveUrl: "",
    repoUrl: "",
    statusLabel: "Editable Placeholder",
    highlights: [
      "Supports live URL preview button once deployed on Vercel",
      "Mobile-first responsive design with accessible semantic markup",
      "Add real repoUrl and liveUrl in src/data/projects.ts",
    ],
  },
  {
    id: "project-05",
    title: "Google Sheets Integrated Application",
    category: "AI Applications",
    categoryLabel: "Full-Stack Application",
    description:
      "Editable showcase slot for practical web applications connected to Google Sheets as a lightweight data backend and versioned via GitHub.",
    tools: ["AI", "Google Sheets", "GitHub"],
    thumbnail: "/images/projects/sheets-app.jpg",
    thumbnailAlt: "Placeholder showcase visual for Google Sheets integrated dashboard application",
    isPlaceholder: true,
    liveUrl: "",
    repoUrl: "",
    statusLabel: "Editable Placeholder",
    highlights: [
      "Structured form capture and lightweight spreadsheet-backed storage",
      "Server-side validation keeping private credentials off the client",
      "Replace with live app links and screenshots as projects ship",
    ],
  },
  {
    id: "project-06",
    title: "AI-Powered Digital Solution",
    category: "AI Applications",
    categoryLabel: "AI Application",
    description:
      "Editable showcase slot for prompt-engineered workflows and digital tools accelerated with Google Gemini Pro, ChatGPT, and Claude.",
    tools: ["Gemini", "ChatGPT", "Claude"],
    thumbnail: "/images/projects/ai-solution.jpg",
    thumbnailAlt: "Placeholder showcase visual for futuristic AI workflow node network",
    isPlaceholder: true,
    liveUrl: "",
    repoUrl: "",
    statusLabel: "Editable Placeholder",
    highlights: [
      "Combines prompt engineering with practical UI execution",
      "Designed for rapid prototyping and iterative refinement",
      "Set isPlaceholder: false when publishing real case studies",
    ],
  },
];
