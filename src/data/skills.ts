import type { SkillCategory, TechItem, StatHighlight } from "@/types/portfolio";

/**
 * NOTE ON PROFICIENCY VALUES:
 * `selfAssessedLevel` values are OPTIONAL editable visual indicators ONLY —
 * they are NOT third-party verified metrics or certifications.
 * Set `showSelfAssessedBars` to `false` if you prefer pure label indicators.
 */
export const skillsConfig = {
  showSelfAssessedBars: true,
  disclaimer:
    "Indicators reflect self-assessed hands-on focus areas over 6 months of practical experience (editable in src/data/skills.ts) — not third-party verified scores.",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "video-editing",
    title: "Video Editing",
    subtitle: "Engaging visual storytelling & social video edits",
    primaryTool: "CapCut Pro",
    toolIcon: "/icons/capcut.svg",
    accentColor: "#00E5FF",
    skills: [
      { name: "Professional Video Editing", selfAssessedLevel: 80, stageLabel: "Core Focus" },
      { name: "Video Transitions", selfAssessedLevel: 78, stageLabel: "Hands-on" },
      { name: "Visual Storytelling", selfAssessedLevel: 75, stageLabel: "Hands-on" },
      { name: "Audio Synchronization", selfAssessedLevel: 76, stageLabel: "Hands-on" },
      { name: "Short-Form Content Editing", selfAssessedLevel: 82, stageLabel: "Core Focus" },
      { name: "Social Media Video Production", selfAssessedLevel: 80, stageLabel: "Core Focus" },
      { name: "Basic Motion Graphics", selfAssessedLevel: 65, stageLabel: "Growing" },
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Designing",
    subtitle: "Polished digital creatives & visual compositions",
    primaryTool: "Canva Pro",
    toolIcon: "/icons/canva.svg",
    accentColor: "#168BFF",
    skills: [
      { name: "Social Media Graphics", selfAssessedLevel: 82, stageLabel: "Core Focus" },
      { name: "Marketing Creatives", selfAssessedLevel: 76, stageLabel: "Hands-on" },
      { name: "Promotional Designs", selfAssessedLevel: 78, stageLabel: "Hands-on" },
      { name: "Thumbnail Design", selfAssessedLevel: 80, stageLabel: "Core Focus" },
      { name: "Typography", selfAssessedLevel: 74, stageLabel: "Hands-on" },
      { name: "Layout Design", selfAssessedLevel: 76, stageLabel: "Hands-on" },
      { name: "Branding and Visual Composition", selfAssessedLevel: 72, stageLabel: "Hands-on" },
    ],
  },
  {
    id: "after-effects",
    title: "After Effects",
    subtitle: "Hands-on motion experiments & visual polish",
    primaryTool: "Adobe After Effects",
    toolIcon: "/icons/aftereffects.svg",
    accentColor: "#9B8CFF",
    note: "Hands-on foundational exploration matching 6 months of practical experience.",
    skills: [
      { name: "Audio Spectrum Animation", selfAssessedLevel: 60, stageLabel: "Hands-on" },
      { name: "Animated Text", selfAssessedLevel: 58, stageLabel: "Hands-on" },
      { name: "Frame Blending", selfAssessedLevel: 52, stageLabel: "Exploring" },
      { name: "Basic Motion Graphics", selfAssessedLevel: 56, stageLabel: "Hands-on" },
      { name: "Visual Effects Exploration", selfAssessedLevel: 48, stageLabel: "Exploring" },
    ],
  },
  {
    id: "ai-development",
    title: "AI & Development",
    subtitle: "Prompt engineering, workflows & web/app building",
    primaryTool: "Gemini · ChatGPT · Claude · Antigravity",
    accentColor: "#00E5FF",
    toolsList: [
      { name: "Google Gemini Pro", icon: "/icons/gemini-color.svg" },
      { name: "ChatGPT", icon: "/icons/openai.svg" },
      { name: "Claude", icon: "/icons/claude-color.svg" },
      { name: "Google Antigravity", icon: "/icons/antigravity-color.svg" },
      { name: "Git", icon: "/icons/git.svg" },
      { name: "GitHub", icon: "/icons/github.svg" },
      { name: "Google Sheets", icon: "/icons/googlesheets.svg" },
    ],
    skills: [
      { name: "Prompt Engineering", selfAssessedLevel: 80, stageLabel: "Core Focus" },
      { name: "AI-Assisted Coding", selfAssessedLevel: 78, stageLabel: "Core Focus" },
      { name: "Vibe Coding", selfAssessedLevel: 78, stageLabel: "Hands-on" },
      { name: "LLM-Based Workflows", selfAssessedLevel: 76, stageLabel: "Hands-on" },
      { name: "Website Development", selfAssessedLevel: 72, stageLabel: "Hands-on" },
      { name: "Full-Stack Application Development", selfAssessedLevel: 66, stageLabel: "Growing" },
      { name: "Google Sheets Backend Integration", selfAssessedLevel: 72, stageLabel: "Hands-on" },
      { name: "Git Version Control", selfAssessedLevel: 68, stageLabel: "Hands-on" },
      { name: "Application Deployment", selfAssessedLevel: 68, stageLabel: "Hands-on" },
    ],
  },
];

export const aiPlatforms = [
  {
    id: "gemini",
    name: "Google Gemini Pro",
    icon: "/icons/gemini-color.svg",
    role: "Research, Multimodal Reasoning & Workflow Design",
    description:
      "Used for structured planning, multimodal content exploration, coding support, and iterative problem solving.",
    glow: "rgba(66, 133, 244, 0.35)",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    icon: "/icons/openai.svg",
    role: "Ideation, Prompt Crafting & Rapid Prototyping",
    description:
      "Used to brainstorm creative concepts, refine copy and prompts, debug logic, and structure project requirements.",
    glow: "rgba(0, 229, 255, 0.28)",
    invertOnLight: true,
  },
  {
    id: "claude",
    name: "Claude",
    icon: "/icons/claude-color.svg",
    role: "Architecture, Clean Code & Long-Context Iteration",
    description:
      "Used for thoughtful code organization, component refinement, technical documentation, and clear workflow breakdowns.",
    glow: "rgba(217, 119, 87, 0.32)",
  },
  {
    id: "antigravity",
    name: "Google Antigravity",
    icon: "/icons/antigravity-color.svg",
    role: "Agentic AI-Assisted App Building",
    description:
      "Used to coordinate full project scaffolding, multi-file development, testing, and deployment-ready web workflows.",
    glow: "rgba(22, 139, 255, 0.35)",
  },
];

export const devWorkflowSteps = [
  {
    number: "01",
    title: "IDEA & PLANNING",
    description: "Understanding the problem and defining application requirements.",
    icon: "lightbulb" as const,
  },
  {
    number: "02",
    title: "AI-POWERED DEVELOPMENT",
    description: "Using LLMs and prompt engineering to accelerate development.",
    icon: "sparkles" as const,
  },
  {
    number: "03",
    title: "FRONTEND DEVELOPMENT",
    description: "Building responsive, modern, user-friendly interfaces.",
    icon: "layout" as const,
  },
  {
    number: "04",
    title: "BACKEND INTEGRATION",
    description:
      "Connecting Google Sheets as a lightweight data backend where appropriate.",
    icon: "database" as const,
  },
  {
    number: "05",
    title: "VERSION CONTROL",
    description:
      "Managing source code and development history through Git and GitHub.",
    icon: "gitBranch" as const,
  },
  {
    number: "06",
    title: "DEPLOYMENT",
    description:
      "Deploying web applications through Vercel and preparing Android APK distribution through suitable Android distribution channels.",
    icon: "rocket" as const,
  },
];

export const techStack: TechItem[] = [
  // Creative Tools
  { name: "CapCut", icon: "/icons/capcut.svg", group: "Creative Tools", role: "Video Editing", invertOnLight: true },
  { name: "Canva", icon: "/icons/canva.svg", group: "Creative Tools", role: "Graphic Design" },
  { name: "Adobe After Effects", icon: "/icons/aftereffects.svg", group: "Creative Tools", role: "Motion Graphics" },

  // AI Tools
  { name: "Google Gemini", icon: "/icons/gemini-color.svg", group: "AI Tools", role: "LLM Platform" },
  { name: "ChatGPT", icon: "/icons/openai.svg", group: "AI Tools", role: "LLM Platform", invertOnLight: true },
  { name: "Claude", icon: "/icons/claude-color.svg", group: "AI Tools", role: "LLM Platform" },
  { name: "Google Antigravity", icon: "/icons/antigravity-color.svg", group: "AI Tools", role: "Agentic IDE" },

  // Development & Deployment
  { name: "HTML5", icon: "/icons/html5.svg", group: "Development & Deployment", role: "Markup" },
  { name: "CSS3", icon: "/icons/css3.svg", group: "Development & Deployment", role: "Styling" },
  { name: "JavaScript", icon: "/icons/javascript.svg", group: "Development & Deployment", role: "Language" },
  { name: "React", icon: "/icons/react.svg", group: "Development & Deployment", role: "UI Library" },
  { name: "Next.js", icon: "/icons/nextjs.svg", group: "Development & Deployment", role: "Web Framework" },
  { name: "Git", icon: "/icons/git.svg", group: "Development & Deployment", role: "Version Control" },
  { name: "GitHub", icon: "/icons/github.svg", group: "Development & Deployment", role: "Code Hosting", invertOnLight: true },
  { name: "Vercel", icon: "/icons/vercel.svg", group: "Development & Deployment", role: "Web Hosting", invertOnLight: true },
  { name: "Google Sheets", icon: "/icons/googlesheets.svg", group: "Development & Deployment", role: "Lightweight Backend" },
];

export const workProcessSteps = [
  {
    number: "01",
    title: "DISCOVER",
    description: "Understand the client's goals, requirements, and vision.",
    icon: "search" as const,
  },
  {
    number: "02",
    title: "PLAN",
    description: "Create a clear strategy and define the project scope.",
    icon: "fileText" as const,
  },
  {
    number: "03",
    title: "DESIGN",
    description: "Develop creative concepts and attractive visual interfaces.",
    icon: "penTool" as const,
  },
  {
    number: "04",
    title: "DEVELOP",
    description: "Build the required creative or digital solution.",
    icon: "code2" as const,
  },
  {
    number: "05",
    title: "REVIEW",
    description: "Test the output, refine details, and ensure quality.",
    icon: "shieldCheck" as const,
  },
  {
    number: "06",
    title: "DELIVER",
    description: "Provide the completed project and relevant deliverables.",
    icon: "rocket" as const,
  },
];

/**
 * Editable Professional Highlights — Strictly verified facts only.
 * Do NOT add invented client counts, revenue, or certifications here.
 */
export const professionalHighlights: StatHighlight[] = [
  {
    id: "experience",
    value: "6 Months",
    label: "Hands-on Experience",
    detail: "Practical work across creative content & AI workflows",
  },
  {
    id: "ai-platforms",
    value: "4",
    label: "Main AI Platforms Explored",
    detail: "Gemini Pro, ChatGPT, Claude & Google Antigravity",
  },
  {
    id: "skill-areas",
    value: "Multiple",
    label: "Creative & Dev Skill Areas",
    detail: "Video, graphics, motion, web & lightweight app solutions",
  },
  {
    id: "availability",
    value: "Open",
    label: "For Freelance Projects",
    detail: "Ready to collaborate on creative & digital builds",
  },
];
