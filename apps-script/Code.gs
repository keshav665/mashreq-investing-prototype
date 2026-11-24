/**
 * Receives comments from the Mashreq investing prototype and adds each one
 * as a row in this Google Sheet. Paste into Extensions > Apps Script.
 */
const SHEET_NAME = 'Comments';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Received', 'Name', 'Moment', 'Screen', 'Comment', 'Written at']);
      sheet.setFrozenRows(1);
    }
    const c = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    // Keep text short and stop it being read as a formula.
    const clean = v => String(v || '').slice(0, 2000).replace(/^[=+\-@]/, "'$&");
    sheet.appendRow([new Date(), clean(c.name), clean(c.moment), clean(c.screen), clean(c.text), clean(c.at)]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('The comments endpoint is running.');
}
