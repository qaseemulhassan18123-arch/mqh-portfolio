export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Converts standard YouTube or Vimeo links into safe embed URLs for the project modal.
 * Returns null if the link is not a recognized embeddable video URL.
 */
export function getVideoEmbedUrl(url: string): { type: "iframe" | "video"; src: string } | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  // Local or direct MP4/WebM video file
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed) || trimmed.startsWith("/videos/")) {
    return { type: "video", src: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = parsed.searchParams.get("v");
      if (id) return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}` };
      if (parsed.pathname.startsWith("/embed/")) {
        return { type: "iframe", src: `https://www.youtube-nocookie.com${parsed.pathname}` };
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        const shortId = parsed.pathname.split("/shorts/")[1]?.split("/")[0];
        if (shortId) return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${shortId}` };
      }
    }

    if (host === "youtu.be") {
      const id = parsed.pathname.replace("/", "").split("/")[0];
      if (id) return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}` };
    }

    if (host === "vimeo.com") {
      const id = parsed.pathname.replace("/", "").split("/")[0];
      if (/^\d+$/.test(id)) {
        return { type: "iframe", src: `https://player.vimeo.com/video/${id}` };
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function isValidExternalUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
