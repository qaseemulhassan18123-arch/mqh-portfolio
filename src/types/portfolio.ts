export type ProjectCategory =
  | "Video Editing"
  | "Graphic Design"
  | "Motion Graphics"
  | "Websites"
  | "AI Applications";

export type ProjectFilter = "All Projects" | ProjectCategory;

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  tools: string[];
  thumbnail: string;
  thumbnailAlt: string;
  isPlaceholder: boolean;
  /** Optional live URL for websites/apps (leave empty until real URL is ready) */
  liveUrl?: string;
  /** Optional source code URL */
  repoUrl?: string;
  /** Optional local video path (/videos/...) or embed URL (YouTube/Vimeo) */
  videoUrl?: string;
  /** Optional highlights shown in detail modal */
  highlights: string[];
  /** Editable delivery status note */
  statusLabel: string;
}

export interface SkillItem {
  name: string;
  /** Optional editable self-assessed value (0-100) for visual progress bar */
  selfAssessedLevel?: number;
  /** Human-readable focus stage — never claimed as third-party verified */
  stageLabel: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  primaryTool: string;
  toolIcon?: string;
  accentColor: string;
  note?: string;
  toolsList?: { name: string; icon?: string }[];
  skills: SkillItem[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  deliverables: string[];
  iconName:
    | "film"
    | "palette"
    | "sparkles"
    | "brainCircuit"
    | "globe"
    | "smartphone";
  categoryTag: string;
}

export interface SocialLink {
  id: string;
  name: string;
  /** Editable URL — empty string displays cleanly as "Configure Link" placeholder */
  url: string;
  handlePlaceholder: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  feedback: string;
  projectType: string;
  avatarUrl?: string;
}

export interface StatHighlight {
  id: string;
  value: string;
  label: string;
  detail: string;
  editableNote?: string;
}

export interface TechItem {
  name: string;
  icon: string;
  group: "Creative Tools" | "AI Tools" | "Development & Deployment";
  role: string;
  invertOnLight?: boolean;
}
