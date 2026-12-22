/**
 * Google Apps Script Web App for MQH Portfolio Contact Form
 * ---------------------------------------------------------
 * Setup Steps:
 * 1. Create a new Google Sheet named "MQH Portfolio Inquiries".
 * 2. Rename the first sheet tab to "Submissions".
 * 3. Add these exact header cells in Row 1 (A1:H1):
 *    Submission ID | Date | Name | Email | Subject | Project Category | Message | Status
 * 4. Click Extensions -> Apps Script, delete any default code, and paste this script.
 * 5. Optional (Recommended): In Project Settings -> Script Properties, add:
 *    Property: WEBHOOK_SECRET   Value: <your-random-secret-string>
 *    (Match the exact same value in your Next.js GOOGLE_SHEETS_WEBHOOK_SECRET env var.)
 * 6. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 7. Copy the deployed Web App URL into GOOGLE_SHEETS_WEBHOOK_URL in `.env.local` / Vercel.
 */

const SHEET_NAME = "Submissions";
const HEADERS = [
  "Submission ID",
  "Date",
  "Name",
  "Email",
  "Subject",
  "Project Category",
  "Message",
  "Status",
];

function jsonOutput(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#07152B");
    headerRange.setFontColor("#00E5FF");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonOutput({ ok: false, error: "Empty request payload." });
    }

    const data = JSON.parse(e.postData.contents);
    const expectedSecret =
      PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET") || "";

    if (expectedSecret && data.secret !== expectedSecret) {
      return jsonOutput({ ok: false, error: "Unauthorized request." });
    }

    const sanitize = (val, maxLen) => {
      const str = String(val || "").trim().slice(0, maxLen);
      // Prevent spreadsheet formula injection
      return /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
    };

    const sheet = getOrCreateSheet();
    sheet.appendRow([
      sanitize(data.submissionId, 60),
      sanitize(data.date || new Date().toISOString(), 60),
      sanitize(data.name, 120),
      sanitize(data.email, 160),
      sanitize(data.subject, 160),
      sanitize(data.projectCategory, 80),
      sanitize(data.message, 3200),
      sanitize(data.status || "New", 40),
    ]);

    return jsonOutput({ ok: true, submissionId: data.submissionId });
  } catch (err) {
    return jsonOutput({
      ok: false,
      error: err && err.message ? err.message : "Unexpected server error.",
    });
  }
}

function doGet() {
  return jsonOutput({
    ok: true,
    service: "MQH Portfolio Contact Sheet Webhook",
    status: "ready",
  });
}
