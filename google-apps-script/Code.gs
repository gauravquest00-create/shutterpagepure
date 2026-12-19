/**
 * ShutterPage Photographer — Contact Enquiry -> Google Sheets Integration
 *
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet (e.g., "ShutterPage Enquiries").
 * 2. In the menu bar, click: Extensions -> Apps Script.
 * 3. Delete any starter code and paste this entire file into Code.gs.
 * 4. Click Save (Ctrl+S / Cmd+S).
 * 5. Click Deploy -> New deployment -> Select type: Web app.
 *    - Description: "ShutterPage Contact Form v1"
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Click Deploy, authorize permissions, and copy the generated Web App URL
 *    (it ends with /exec).
 * 7. Paste that Web App URL into `src/data/site.config.json` under:
 *    `integrations.googleSheets.webAppUrl`
 *    (and paste your Google Sheet link in `integrations.googleSheets.sheetUrl`).
 */

const SHEET_NAME = "Enquiries";

const HEADERS = [
  "Timestamp",
  "Name",
  "Email",
  "Phone",
  "Wedding Date",
  "Wedding Location",
  "Event Type",
  "Message",
  "Source",
];

function getOrCreateSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function createJsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return createJsonResponse({
    ok: true,
    service: "ShutterPage Photographer Enquiry Webhook",
    status: "active",
  });
}

function doPost(e) {
  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    let data = {};

    try {
      data = JSON.parse(rawBody);
    } catch (_) {
      data = (e && e.parameter) || {};
    }

    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const weddingDate = String(data.weddingDate || "").trim();
    const weddingLocation = String(data.weddingLocation || "").trim();
    const eventType = String(data.eventType || "").trim();
    const message = String(data.message || "").trim();
    const source = String(data.source || "ShutterPage Website").trim();

    if (!name || !email || !phone) {
      return createJsonResponse({
        ok: false,
        error: "Missing required fields (name, email, phone).",
      });
    }

    const sheet = getOrCreateSheet();
    const timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || "Asia/Kolkata",
      "yyyy-MM-dd HH:mm:ss"
    );

    sheet.appendRow([
      timestamp,
      name,
      email,
      phone,
      weddingDate,
      weddingLocation,
      eventType,
      message,
      source,
    ]);

    return createJsonResponse({
      ok: true,
      message: "Enquiry saved to Google Sheets successfully.",
      timestamp: timestamp,
    });
  } catch (error) {
    return createJsonResponse({
      ok: false,
      error: error && error.message ? error.message : "Unexpected server error.",
    });
  }
}
