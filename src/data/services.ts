import type { ServiceItem } from "@/types/portfolio";

export const services: ServiceItem[] = [
  {
    id: "video-editing",
    number: "01",
    title: "Professional Video Editing",
    shortDescription:
      "Create engaging, polished, and visually compelling video content for brands, creators, and social media platforms.",
    deliverables: [
      "Short-form reels & vertical edits",
      "Smooth transitions & audio sync",
      "Clean pacing & visual storytelling",
    ],
    iconName: "film",
    categoryTag: "Video Editing",
  },
  {
    id: "graphic-design",
    number: "02",
    title: "Graphic Design",
    shortDescription:
      "Design professional visual assets, social media creatives, thumbnails, promotional graphics, and marketing materials.",
    deliverables: [
      "Social media post & carousel sets",
      "Click-worthy thumbnails & banners",
      "Promotional & marketing creatives",
    ],
    iconName: "palette",
    categoryTag: "Graphic Design",
  },
  {
    id: "motion-graphics",
    number: "03",
    title: "Motion Graphics",
    shortDescription:
      "Create animated typography, audio spectrum visuals, and motion-based visual elements.",
    deliverables: [
      "Audio spectrum animations",
      "Animated title & text callouts",
      "Frame blending & visual polish",
    ],
    iconName: "sparkles",
    categoryTag: "Motion Graphics",
  },
  {
    id: "ai-solutions",
    number: "04",
    title: "AI-Powered Solutions",
    shortDescription:
      "Use modern LLMs and AI-assisted workflows to transform ideas into useful digital solutions.",
    deliverables: [
      "Structured prompt engineering",
      "LLM-assisted content & workflows",
      "Rapid concept-to-prototype builds",
    ],
    iconName: "brainCircuit",
    categoryTag: "AI Application",
  },
  {
    id: "website-development",
    number: "05",
    title: "Website Development",
    shortDescription:
      "Create modern, responsive, professional websites with attractive interfaces and functional features.",
    deliverables: [
      "Responsive React / Next.js layouts",
      "Clean UI/UX & smooth interactions",
      "GitHub & Vercel web deployment",
    ],
    iconName: "globe",
    categoryTag: "Website Development",
  },
  {
    id: "application-development",
    number: "06",
    title: "Application Development",
    shortDescription:
      "Develop end-to-end applications with frontend interfaces, backend integrations, data management, and deployment workflows.",
    deliverables: [
      "Frontend UI & form workflows",
      "Google Sheets data integration",
      "Android APK distribution prep",
    ],
    iconName: "smartphone",
    categoryTag: "Other",
  },
];
