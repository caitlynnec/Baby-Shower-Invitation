/*
 * Google Apps Script backend for the baby shower RSVP website.
 * 1. Create a Google Sheet.
 * 2. Extensions > Apps Script.
 * 3. Paste this file into Code.gs and save.
 * 4. Deploy > New deployment > Web app.
 * 5. Execute as: Me. Who has access: Anyone.
 * 6. Copy the Web app URL into CONFIG.appsScriptUrl in script.js.
 */
const SHEET_NAME = "RSVPs";

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Guest name", "Attendance", "Guest count", "Dietary restrictions", "Message"]);
  }

  const p = (e && e.parameter) ? e.parameter : {};
  const name = String(p.guestName || "").trim();
  const attendance = String(p.attendance || "").trim();

  if (!name || !attendance) {
    return ContentService.createTextOutput("Missing required fields");
  }

  sheet.appendRow([
    new Date(),
    name,
    attendance,
    Number(p.guestCount || (attendance === "Joyfully accepts" ? 1 : 0)),
    String(p.dietary || "").trim(),
    String(p.message || "").trim()
  ]);

  return ContentService.createTextOutput("RSVP received");
}
