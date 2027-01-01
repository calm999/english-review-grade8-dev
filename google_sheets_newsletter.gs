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

    // 1) تسجيل تحليلات وقت الدراسة والمؤثرات في ورقة منفصلة باسم Analytics
    if (data.type === 'analytics') {
      let aSheet = ss.getSheetByName('Analytics');
      if (!aSheet) {
        aSheet = ss.insertSheet('Analytics');
        aSheet.appendRow([
          'التاريخ والوقت',
          'معرّف الجلسة',
          'الصفة',
          'الإجمالي (ثانية)',
          'الاستماع والمحادثة (ث)',
          'المفردات والنطق (ث)',
          'القواعد (ث)',
          'دروس إضافية (ث)',
          'الاختبار (ث)',
          'الرئيسية (ث)',
          'توزيع الوحدات',
          'المؤثرات',
          'الإصدار'
        ]);
      }
      const sec = data.by_section || {};
      aSheet.appendRow([
        data.created_at || new Date().toISOString(),
        data.session_id || '',
        data.role || 'طالب',
        Number(data.total_seconds || 0),
        Number(sec.conversation || 0),
        Number(sec.vocab || 0),
        Number(sec.grammar || 0),
        Number(sec.extras || 0),
        Number(sec.quiz || 0),
        Number(sec.home || 0),
        JSON.stringify(data.by_unit || {}),
        JSON.stringify(data.events || {}),
        data.app_version || 'Super Goal 2'
      ]);
      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
    }

    // 2) تسجيل النشرة البريدية كالمعتاد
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

/**
 * اختياري: أضف Trigger أسبوعي من Apps Script -> Triggers لتشغيل هذه الدالة
 * فتصلك رسالة بريد أسبوعية تلقائية بملخص وقت الطلاب وأكثر الأقسام استخداماً.
 */
function sendWeeklyAnalyticsDigest() {
  if (!OWNER_EMAIL) return;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aSheet = ss.getSheetByName('Analytics');
  if (!aSheet || aSheet.getLastRow() < 2) return;

  const rows = aSheet.getRange(2, 1, aSheet.getLastRow() - 1, 10).getValues();
  let total = 0, conv = 0, vocab = 0, grammar = 0, extras = 0, quiz = 0, home = 0;
  const sessions = {};
  rows.forEach((r) => {
    if (r[1]) sessions[r[1]] = true;
    total += Number(r[3] || 0);
    conv += Number(r[4] || 0);
    vocab += Number(r[5] || 0);
    grammar += Number(r[6] || 0);
    extras += Number(r[7] || 0);
    quiz += Number(r[8] || 0);
    home += Number(r[9] || 0);
  });

  const fmtMin = (s) => (s / 60).toFixed(1) + ' دقيقة';
  MailApp.sendEmail({
    to: OWNER_EMAIL,
    subject: '[AMZ Labs — Super Goal 2] ملخص وقت الدراسة والمؤثرات الأسبوعي',
    body:
      'ملخص استخدام الطلاب لتطبيق Super Goal 2:\n\n' +
      '• إجمالي الجلسات المسجلة: ' + Object.keys(sessions).length + '\n' +
      '• إجمالي وقت الدراسة النشط: ' + fmtMin(total) + '\n\n' +
      'توزيع الوقت حسب الأقسام:\n' +
      '1. الاستماع والمحادثة: ' + fmtMin(conv) + '\n' +
      '2. المفردات والنطق: ' + fmtMin(vocab) + '\n' +
      '3. القواعد: ' + fmtMin(grammar) + '\n' +
      '4. الاختبارات السريعة: ' + fmtMin(quiz) + '\n' +
      '5. دروس إضافية: ' + fmtMin(extras) + '\n' +
      '6. الصفحة الرئيسية: ' + fmtMin(home) + '\n'
  });
}
