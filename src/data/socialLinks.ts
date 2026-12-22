import type { SocialLink } from "@/types/portfolio";

/**
 * Editable Social Media Configuration
 * Replace each empty `url` with your real profile link (e.g., "https://linkedin.com/in/your-handle").
 * Leaving `url` blank keeps the button safely non-misleading with a placeholder tooltip.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "",
    handlePlaceholder: "[Add LinkedIn URL]",
  },
  {
    id: "instagram",
    name: "Instagram",
    url: "",
    handlePlaceholder: "[Add Instagram URL]",
  },
  {
    id: "facebook",
    name: "Facebook",
    url: "",
    handlePlaceholder: "[Add Facebook URL]",
  },
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/qaseemulhassan18123-arch",
    handlePlaceholder: "qaseemulhassan18123-arch",
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "",
    handlePlaceholder: "[Add YouTube URL]",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    url: "https://wa.me/923368851296",
    handlePlaceholder: "03368851296",
  },
];
