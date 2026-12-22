export const PROJECT_CATEGORIES = [
  "Video Editing",
  "Graphic Design",
  "Motion Graphics",
  "Website Development",
  "AI Application",
  "Other",
] as const;

export type ContactCategory = (typeof PROJECT_CATEGORIES)[number];
