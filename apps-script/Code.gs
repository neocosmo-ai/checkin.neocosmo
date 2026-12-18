/**
 * Nhận đăng ký từ https://checkin.neocosmo.vn và ghi vào sheet đầu tiên
 * của file Google Sheets "DenEast YEP 2026 - Dang ky".
 * Cột: Thời gian | Họ tên | Bộ phận | Mã NV
 *
 * Cài đặt: Extensions > Apps Script > dán file này > Deploy > New deployment
 *   Type: Web app · Execute as: Me · Who has access: Anyone
 */

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const name = clean(d.name, 100);
    const dept = clean(d.dept, 60);
    const code = String(d.code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 30);
    if (name.length < 2 || !dept || !code) return out({ status: 'invalid' });

    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const last = sh.getLastRow();
    if (last > 1) {
      const rows = sh.getRange(2, 1, last - 1, 4).getValues();
      for (const r of rows) {
        if (String(r[3]).trim().toUpperCase() === code) {
          return out({ status: 'duplicate', name: String(r[1]), dept: String(r[2]), code: code, at: toIso(r[0]) });
        }
      }
    }
    const now = new Date();
    sh.appendRow([now, name, dept, code]);
    return out({ status: 'ok', name: name, dept: dept, code: code, at: now.toISOString() });
  } catch (err) {
    return out({ status: 'error' });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out({ status: 'alive' });
}

// Bỏ khoảng trắng thừa, chặn chuỗi bắt đầu bằng = + - @ để Sheets không hiểu là công thức.
function clean(v, max) {
  let s = String(v || '').replace(/\s+/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function toIso(v) {
  return v instanceof Date ? v.toISOString() : String(v);
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
