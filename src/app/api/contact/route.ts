import { NextRequest, NextResponse } from "next/server";
import {
  contactSubmissionSchema,
  generateSubmissionId,
  submitToGoogleSheets,
} from "@/lib/googleSheets";

/**
 * Simple in-memory sliding-window rate limiter per client IP.
 * For multi-region serverless scale, swap with Upstash Redis / Vercel KV.
 */
const rateLimitStore = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const maxRequests = Number(process.env.CONTACT_RATE_LIMIT_MAX || 5);
  const windowMs = Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS || 600000); // 10 min
  const now = Date.now();
  const cutoff = now - windowMs;

  const history = (rateLimitStore.get(ip) || []).filter((ts) => ts > cutoff);
  if (history.length >= maxRequests) {
    const oldest = history[0] || now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    rateLimitStore.set(ip, history);
    return { limited: true, retryAfterSec };
  }

  history.push(now);
  rateLimitStore.set(ip, history);
  return { limited: false, retryAfterSec: 0 };
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = isRateLimited(ip);

  if (rate.limited) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many submissions. Please wait ${rate.retryAfterSec} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot spam silently accepted without writing to Google Sheets
  if (
    typeof body === "object" &&
    body !== null &&
    "companyWebsite" in body &&
    typeof (body as Record<string, unknown>).companyWebsite === "string" &&
    ((body as Record<string, unknown>).companyWebsite as string).trim().length > 0
  ) {
    return NextResponse.json({
      ok: true,
      submissionId: generateSubmissionId(),
      message: "Thank you! Your message has been received.",
    });
  }

  const parsed = contactSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const submissionId = generateSubmissionId();
  const date = new Date().toISOString();

  const result = await submitToGoogleSheets({
    submissionId,
    date,
    name: parsed.data.fullName,
    email: parsed.data.email,
    subject: parsed.data.subject,
    projectCategory: parsed.data.projectCategory,
    message: parsed.data.projectDescription,
    status: "New",
  });

  if (!result.configured) {
    return NextResponse.json(
      {
        ok: false,
        notConfigured: true,
        submissionId,
        error:
          "The contact form backend is ready, but GOOGLE_SHEETS_WEBHOOK_URL is not configured yet on this server. Add it in .env.local or Vercel Project Settings to save submissions directly into Google Sheets.",
      },
      { status: 503 }
    );
  }

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        submissionId,
        error: result.error || "Could not save your inquiry right now.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    submissionId,
    message:
      "Thank you! Your inquiry has been received and saved successfully.",
  });
}
