/**
 * AMZ Labs — Super Goal 2 Newsletter -> Google Sheets (Excel on Drive) + Gmail Auto-Notification
 * طريقة الربط في دقيقة واحدة:
 * 1. افتح Google Drive وأنشئ ملف Google Sheets جديد (مثلاً: Super Goal 2 Newsletter).
 * 2. من القائمة العلوية اختر: Extensions -> Apps Script.
 * 3. الصق هذا الكود بالكامل واضغط Save.
 * 4. اضغط Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. انسخ رابط Web App URL وأرسله لنا لوضعه في newsletterSheetWebhookUrl داخل التطبيق.
 */

const OWNER_EMAIL = 'c.ahmad2030@gmail.com';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['التاريخ والوقت', 'البريد الإلكتروني', 'الاسم', 'الصفة', 'الجوال', 'المصدر', 'الإصدار']);
    }

    const row = [
      data.created_at || new Date().toISOString(),
      data.email || '',
      data.name || '',
      data.role || '',
      data.phone || '',
      data.source || 'footer',
      data.app_version || 'Super Goal 2'
    ];
    sheet.appendRow(row);

    if (OWNER_EMAIL && data.email) {
      MailApp.sendEmail({
        to: OWNER_EMAIL,
        subject: '[AMZ Labs — Super Goal 2] اشتراك جديد في النشرة البريدية',
        body:
          'تم تسجيل مشترك جديد في النشرة البريدية:\n\n' +
          'البريد الإلكتروني: ' + data.email + '\n' +
          'الاسم: ' + (data.name || '—') + '\n' +
          'الصفة: ' + (data.role || '—') + '\n' +
          'المصدر: ' + (data.source || 'footer') + '\n' +
          'الإصدار: ' + (data.app_version || '') + '\n' +
          'الوقت: ' + row[0] + '\n\n' +
          'تم حفظ البريد تلقائياً في ملف Google Sheets الخاص بك.'
      });
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
