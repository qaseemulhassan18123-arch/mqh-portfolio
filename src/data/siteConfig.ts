export const siteConfig = {
  brandInitials: "MQH",
  fullName: "Muhammad Qaseem Ul Hassan",
  shortRoleBadge: "Creative Professional | AI Enthusiast",
  availabilityBadge: "Available for Freelance Projects",
  experienceLabel: "6 Months of Hands-on Experience",
  tagline:
    "Creative media production, visual design, and AI-assisted digital development.",
  heroSummary:
    "I'm Muhammad Qaseem Ul Hassan, a professional video editor and graphics designer with hands-on experience in creating engaging visual content, professional designs, and modern digital experiences. I also explore AI-powered workflows, prompt engineering, and full-stack application development to turn innovative ideas into practical solutions.",
  aboutIntro:
    "I work at the intersection of creative media production, visual design, and AI-assisted digital development. Over the past 6 months of hands-on practice, I have focused on turning concepts into crisp video edits, engaging social graphics, motion experiments, and modern web applications powered by thoughtful prompting and reliable workflows.",
  aboutSecondary:
    "Whether crafting short-form content in CapCut Pro, designing promotional creatives in Canva Pro, experimenting with audio spectrum motion in After Effects, or accelerating full-stack builds with modern AI platforms and Google Sheets integrations, I prioritize clarity, visual polish, and practical execution.",
  /** Personal contact details */
  personalInfo: {
    name: "Muhammad Qaseem Ul Hassan",
    experience: "6 Months (Hands-on)",
    location: "Chakwal, Pakistan",
    email: "qaseemulhassan18123@gmail.com",
    phone: "03368851296",
    whatsappUrl: "https://wa.me/923368851296",
    education: "ICS — Kalar Kahar Science College",
    availability: "Available for Freelance Projects",
    portfolioUrl: "https://mqh-portfolio.vercel.app",
    githubUrl: "https://github.com/qaseemulhassan18123-arch",
    cvUrl: "/cv/MQH-CV.pdf",
  },
  seo: {
    title:
      "Muhammad Qaseem Ul Hassan | Video Editor, Graphic Designer & AI Developer",
    description:
      "Explore the creative and technical portfolio of Muhammad Qaseem Ul Hassan, featuring professional video editing, graphic design, motion graphics, AI-powered workflows, and modern digital development.",
    keywords: [
      "Muhammad Qaseem Ul Hassan",
      "Video Editor",
      "Graphic Designer",
      "Motion Graphics",
      "Prompt Engineer",
      "AI Workflow Specialist",
      "AI-Assisted Web Development",
      "CapCut Pro",
      "Canva Pro",
      "After Effects",
    ],
  },
  professionalFocus: [
    "Video Editing",
    "Graphics Designing",
    "AI Tools & Prompt Engineering",
    "Website Development",
    "Application Development",
    "Automation and Digital Solutions",
  ],
  copyright: "© 2026 Muhammad Qaseem Ul Hassan. All Rights Reserved.",
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "ai-workflow", label: "AI & Development" },
  { id: "contact", label: "Contact" },
] as const;

export const heroFloatingCards = [
  {
    id: "video",
    title: "Creative Video Editing",
    subtitle: "CapCut Pro",
    icon: "film" as const,
  },
  {
    id: "design",
    title: "Professional Graphic Design",
    subtitle: "Canva Pro",
    icon: "palette" as const,
  },
  {
    id: "ai-dev",
    title: "AI-Powered Development",
    subtitle: "Web & Apps",
    icon: "code" as const,
  },
  {
    id: "prompt",
    title: "Prompt Engineering",
    subtitle: "LLM Workflows",
    icon: "sparkles" as const,
  },
];
