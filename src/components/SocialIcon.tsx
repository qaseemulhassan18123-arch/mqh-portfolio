"use client";

import {
  Linkedin,
  Instagram,
  Facebook,
  Github,
  Youtube,
  MessageCircle,
} from "lucide-react";

export function SocialGlyph({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case "linkedin":
      return <Linkedin className={className} />;
    case "instagram":
      return <Instagram className={className} />;
    case "facebook":
      return <Facebook className={className} />;
    case "github":
      return <Github className={className} />;
    case "youtube":
      return <Youtube className={className} />;
    case "whatsapp":
      return <MessageCircle className={className} />;
    default:
      return null;
  }
}
