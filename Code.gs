// Google Apps Script receiver for Operator Observation PWA
// Deploy as Web App: Execute as Me; access: Anyone (or your organization, if policy requires).
const SHEET_NAME = "Operator Observation Data";
function doPost(e) {
  try {
    const packet = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!packet.submissionId || !Array.isArray(packet.headers) || !Array.isArray(packet.rows)) throw new Error("Packet tidak lengkap");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
    // Kolom teknis untuk menandai satu paket submit dan mencegah duplikasi saat retry.
    const extraHeaders = ["SUBMISSION ID", "SUBMITTED AT"];
    const finalHeaders = [...packet.headers, ...extraHeaders];
    if (sheet.getLastRow() === 0) sheet.appendRow(finalHeaders);
    else {
      const existing = sheet.getRange(1,1,1,sheet.getLastColumn()).getValues()[0];
      if (existing.join("|") !== finalHeaders.join("|")) throw new Error("Header sheet tidak sama. Jangan mengubah header sheet secara manual.");
    }
    const ids = sheet.getLastRow() > 1 ? sheet.getRange(2, packet.headers.length + 1, sheet.getLastRow()-1, 1).getValues().flat() : [];
    if (ids.includes(packet.submissionId)) return jsonResponse({ok:true,duplicate:true,submissionId:packet.submissionId});
    const rows = packet.rows.map(row => [...row, packet.submissionId, packet.submittedAt]);
    if (rows.length) sheet.getRange(sheet.getLastRow()+1,1,rows.length,finalHeaders.length).setValues(rows);
    return jsonResponse({ok:true,rows:rows.length,submissionId:packet.submissionId});
  } catch (err) { return jsonResponse({ok:false,error:String(err)}); }
}
function jsonResponse(data) { return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON); }
