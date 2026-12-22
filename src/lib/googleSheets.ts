import { z } from "zod";
import { PROJECT_CATEGORIES } from "./constants";

export { PROJECT_CATEGORIES };

export const contactSubmissionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject (at least 3 characters).")
    .max(140, "Subject must be under 140 characters."),
  projectCategory: z.enum(PROJECT_CATEGORIES, {
    errorMap: () => ({ message: "Please select a valid project category." }),
  }),
  projectDescription: z
    .string()
    .trim()
    .min(12, "Please share a few more details about your project (at least 12 characters).")
    .max(3000, "Project description must be under 3000 characters."),
  /** Honeypot anti-spam field — real users leave this empty */
  companyWebsite: z.string().max(0, "Invalid submission.").optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

export interface ContactSheetRow {
  submissionId: string;
  date: string;
  name: string;
  email: string;
  subject: string;
  projectCategory: string;
  message: string;
  status: "New";
}

export interface SheetSubmitResult {
  ok: boolean;
  configured: boolean;
  submissionId: string;
  error?: string;
}

/**
 * Generates a readable unique submission ID like MQH-20261222-A4F9
 */
export function generateSubmissionId(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MQH-${y}${m}${d}-${rand}`;
}

/**
 * Sends a validated contact submission to the configured Google Apps Script Web App URL.
 * Server-side only — never import this into Client Components.
 */
export async function submitToGoogleSheets(
  row: ContactSheetRow
): Promise<SheetSubmitResult> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const sharedSecret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim() || "";

  if (!webhookUrl) {
    return {
      ok: false,
      configured: false,
      submissionId: row.submissionId,
      error:
        "Google Sheets webhook is not configured yet. Set GOOGLE_SHEETS_WEBHOOK_URL in your environment variables (see README.md).",
    };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
    if (parsedUrl.protocol !== "https:") {
      throw new Error("Webhook URL must use HTTPS.");
    }
  } catch {
    return {
      ok: false,
      configured: true,
      submissionId: row.submissionId,
      error: "Invalid GOOGLE_SHEETS_WEBHOOK_URL configuration.",
    };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    const response = await fetch(parsedUrl.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        secret: sharedSecret,
        submissionId: row.submissionId,
        date: row.date,
        name: row.name,
        email: row.email,
        subject: row.subject,
        projectCategory: row.projectCategory,
        message: row.message,
        status: row.status,
      }),
      redirect: "follow",
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      return {
        ok: false,
        configured: true,
        submissionId: row.submissionId,
        error: `Google Sheets endpoint responded with status ${response.status}.`,
      };
    }

    // Apps Script may return JSON { ok: true } or plain text; inspect carefully
    const text = await response.text();
    try {
      const json = JSON.parse(text) as { ok?: boolean; error?: string };
      if (json.ok === false) {
        return {
          ok: false,
          configured: true,
          submissionId: row.submissionId,
          error: json.error || "Google Sheets script rejected the submission.",
        };
      }
    } catch {
      // Non-JSON 200 OK response from Google Apps Script redirect is acceptable
    }

    return {
      ok: true,
      configured: true,
      submissionId: row.submissionId,
    };
  } catch (err) {
    const message =
      err instanceof Error && err.name === "AbortError"
        ? "Request to Google Sheets timed out. Please try again."
        : "Unable to reach Google Sheets right now. Please try again later.";
    return {
      ok: false,
      configured: true,
      submissionId: row.submissionId,
      error: message,
    };
  }
}
