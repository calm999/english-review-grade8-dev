/**
 * تطبيق مراجعة الإنجليزية والنطق — الصف الثاني المتوسط (الوحدات 1 إلى 6)
 * يقرأ البيانات ديناميكياً من units_data.json ويحفظ تقدم الطالب في LocalStorage.
 */

const STORAGE_KEY = 'en_review_g8_dev_progress_v2';
const DATA_URL = './units_data.json?v=37-dev';
const TTS_MANIFEST_URL = './assets/tts/tts_manifest.json?v=37-dev';
const OFFLINE_CORE_CACHE = 'en-review-g8-dev-v37';
const OFFLINE_MEDIA_CACHE = 'en-review-g8-dev-media-v1';
const OFFLINE_CORE_ASSETS = [
  './',
  './index.html',
  './styles.css?v=37-dev',
  './app.js?v=37-dev',
  './units_data.json?v=37-dev',
  './assets/tts/tts_manifest.json?v=37-dev',
  './vendor/pdf.min.js',
  './vendor/pdf.worker.min.js',
  './manifest.json',
  './icon.svg'
];

/* مجموعة أيقونات SVG أحادية اللون موحّدة (بديل نظيف للرموز التعبيرية المتباينة) */
function uiIcon(name, cls = 'ui-ico ui-ico-sm') {
  const paths = {
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
    scroll: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    zoom: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    video: '<rect width="18" height="14" x="3" y="5" rx="2"/><polygon points="10 9 15 12 10 15 10 9"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    rewind: '<polygon points="11 19 2 12 11 5 11 19"/><polygon points="22 19 13 12 22 5 22 19"/>'
  };
  const d = paths[name] || '';
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}

/* عزل الكلمات والعبارات الإنجليزية داخل النص العربي لمنع انقلاب النقاط وعلامات الترقيم */
function escapeBiDiHtml(text) {
  const raw = String(text || '');
  return raw
    .split(/([A-Za-z][A-Za-z0-9\s/'\-&?]*[A-Za-z0-9]|[A-Za-z]{2,})/g)
    .map((part, idx) => {
      if (!part) return '';
      if (idx % 2 === 1) {
        return `<span class="ltr" dir="ltr">${escapeHtml(part.trim())}</span>${part.endsWith(' ') ? ' ' : ''}`;
      }
      return escapeHtml(part);
    })
    .join('')
    .replace(/<\/span>([:؛.!؟])/g, '</span>\u200F$1');
}

/* تمييز الكلمات والعبارات النحوية بلون واضح ومختلف داخل الشرح العربي */
function highlightGrammarExplanationAr(text) {
  const escaped = escapeHtml(text || '');
  // تمييز العبارات الإنجليزية داخل الأقواس مثل (too much) و(too many) و(enough) وإزالة الأقواس الزائدة حولها
  let out = escaped.replace(
    /\(([A-Za-z][A-Za-z0-9\s/'\-+&?.,!]*)\)/g,
    (_, inner) => `<mark class="grammar-kw" dir="ltr">${inner.trim()}</mark>`
  );
  // تمييز أي كلمات إنجليزية متبقية خارج الأقواس داخل نص الشرح
  out = out.replace(
    /(<mark class="grammar-kw"[^>]*>[\s\S]*?<\/mark>)|([A-Za-z][A-Za-z0-9'\-]*(?:\s+[A-Za-z][A-Za-z0-9'\-]*)*)/g,
    (full, markTag, plainEn) => {
      if (markTag) return markTag;
      return `<mark class="grammar-kw" dir="ltr">${plainEn.trim()}</mark>`;
    }
  );
  return out.replace(/<\/mark>([:؛.!؟])/g, '</mark>\u200F$1');
}

/* تمييز الكلمات المفتاحية للقاعدة داخل الأمثلة الإنجليزية والتركيب النحوي */
function highlightGrammarKeywordsEn(text, keywords = []) {
  const escaped = escapeHtml(text || '');
  if (!keywords || !keywords.length) return escaped;
  const sorted = [...new Set(keywords.map((k) => String(k || '').trim()).filter(Boolean))].sort(
    (a, b) => b.length - a.length
  );
  if (!sorted.length) return escaped;
  const pattern = sorted
    .map((k) => {
      const esc = escapeHtml(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const startBound = /^[A-Za-z0-9]/.test(k) ? '(?<![A-Za-z0-9])' : '';
      const endBound = /[A-Za-z0-9]$/.test(k) ? '(?![A-Za-z0-9])' : '';
      return `${startBound}${esc}${endBound}`;
    })
    .join('|');
  try {
    const regex = new RegExp(`(${pattern})`, 'gi');
    return escaped.replace(regex, '<mark class="grammar-kw">$1</mark>');
  } catch {
    return escaped;
  }
}

const SpeechRecognitionAPI =
  window.SpeechRecognition || window.webkitSpeechRecognition || null;

const AUDIO_CACHE_KEY = 'en_review_g8_dev_human_audio_v2';
const ARABIC_VOICE_KEY = 'en_review_g8_dev_ar_voice_v2';
const RATING_STORAGE_KEY = 'en_review_g8_dev_rating_v2';
const FEEDBACK_LOG_KEY = 'en_review_g8_dev_feedback_log_v2';
const REGISTER_STORAGE_KEY = 'en_review_g8_dev_registrations_v2';
const MY_PROFILE_KEY = 'en_review_g8_dev_my_profile_v2';
const NEWSLETTER_STORAGE_KEY = 'en_review_g8_dev_newsletter_v2';
const LOCAL_VISITS_KEY = 'en_review_g8_dev_local_visits_v2';
const SESSION_VISIT_KEY = 'en_review_g8_dev_session_counted_v2';
const STUDY_ANALYTICS_KEY = 'en_review_g8_dev_study_analytics_v2';
const DEVICE_ID_KEY = 'en_review_g8_dev_device_id_v2';
const COUNTER_NAMESPACE = 'amzlabs-sg2-g8-dev';
const GAME_KEY = 'en_review_g8_dev_game_v2';
const APP_MODE_KEY = 'en_review_g8_dev_app_mode_v2';
const APP_DEFAULT_MODE = 'interactive';
const DAILY_GOAL_XP = 50;

// حالة التطبيق المركزية
const state = {
  data: null,
  ttsManifest: null,
  appMode: 'interactive',
  progress: loadProgress(),
  currentUnitId: null,
  currentTab: 'conversation',
  convSubTab: 'listen_discuss',
  activeSceneFilter: '0',
  activeSceneScope: null,
  showArabicInSync: true,
  autoScrollSync: true,
  roleplayMode: false,
  pickedEndings: {},
  lineMicFeedback: {},
  activeLineMicKey: null,
  syncSliceStopAt: null,
  syncDockObserver: null,
  vocabFilter: 'all',
  vocabPosFilter: 'all',
  vocabSearch: '',
  hideVocabArabic: false,
  accent: loadSavedAccent(),
  dialogueRate: loadSavedDialogueRate(),
  arabicVoiceURI: loadSavedArabicVoiceURI(),
  humanAudioCache: loadHumanAudioCache(),
  playbackToken: 0,
  localBookMeta: null, // { name, size }
  localBookBlobUrl: null,
  activeAudio: null,
  activeAudioAbort: null,
  activeRecognition: null,
  listeningWordId: null,
  pronunciationFeedback: {}, // { [wordId]: { status, heard, message } }
  quizState: null,
  toastTimer: null,
  // حالة نافذة الملاحظات والتسجيل الصوتي والتقييم
  feedbackRecorder: null,
  feedbackStream: null,
  feedbackChunks: [],
  feedbackAudioBlob: null,
  feedbackAudioUrl: null,
  feedbackRecordTimer: null,
  feedbackRecordSeconds: 0,
  feedbackDictation: null,
  selectedRating: 0,
  selectedRole: 'طالب',
  ownerBadgeTaps: 0,
  ownerBadgeTapTimer: null,
  renderedVocabAudioUnitId: null,
  quizHistoryByUnit: {},
  quizAttemptCountByUnit: {},
  micSessionId: 0,
  micWatchdogTimer: null,
  offline: {
    supported: typeof window !== 'undefined' && 'caches' in window && /^https?:$/i.test(window.location.protocol),
    urls: [],
    total: 0,
    cached: 0,
    downloading: false,
    abortController: null
  }
};

// عناصر DOM الرئيسية
const el = {
  loadingState: document.getElementById('loadingState'),
  errorState: document.getElementById('errorState'),
  errorMessage: document.getElementById('errorMessage'),
  retryLoadBtn: document.getElementById('retryLoadBtn'),

  backHomeBtn: document.getElementById('backHomeBtn'),
  headerBrand: document.getElementById('headerBrand'),
  brandTitle: document.getElementById('brandTitle'),
  brandBookName: document.getElementById('brandBookName'),
  brandEditionBadge: document.getElementById('brandEditionBadge'),
  brandGrade: document.getElementById('brandGrade'),
  openResourcesBtn: document.getElementById('openResourcesBtn'),

  homeView: document.getElementById('homeView'),
  heroSubtitle: document.getElementById('heroSubtitle'),
  overallPercentText: document.getElementById('overallPercentText'),
  overallProgressBar: document.getElementById('overallProgressBar'),
  overallProgressFill: document.getElementById('overallProgressFill'),
  statSavedWords: document.getElementById('statSavedWords'),
  statPronouncedWords: document.getElementById('statPronouncedWords'),
  statQuizAverage: document.getElementById('statQuizAverage'),
  heroRegisterBtn: document.getElementById('heroRegisterBtn'),
  resetProgressBtn: document.getElementById('resetProgressBtn'),
  unitsGrid: document.getElementById('unitsGrid'),

  unitView: document.getElementById('unitView'),
  unitBadgeNumber: document.getElementById('unitBadgeNumber'),
  unitPageRange: document.getElementById('unitPageRange'),
  unitTitleEn: document.getElementById('unitTitleEn'),
  unitTitleAr: document.getElementById('unitTitleAr'),
  unitSummaryAr: document.getElementById('unitSummaryAr'),
  unitOpenBookBtn: document.getElementById('unitOpenBookBtn'),
  unitGuidePdfBtn: document.getElementById('unitGuidePdfBtn'),
  unitAudioBtn: document.getElementById('unitAudioBtn'),

  tabBtns: document.querySelectorAll('.tab-btn'),
  tabCountVocab: document.getElementById('tabCountVocab'),
  tabCountGrammar: document.getElementById('tabCountGrammar'),
  tabCountConversation: document.getElementById('tabCountConversation'),
  tabCountExtras: document.getElementById('tabCountExtras'),
  tabCountQuiz: document.getElementById('tabCountQuiz'),
  panelVocab: document.getElementById('panelVocab'),
  panelGrammar: document.getElementById('panelGrammar'),
  panelConversation: document.getElementById('panelConversation'),
  panelExtras: document.getElementById('panelExtras'),
  panelQuiz: document.getElementById('panelQuiz'),

  speechUnsupportedBanner: document.getElementById('speechUnsupportedBanner'),
  vocabToolbar: document.getElementById('vocabToolbar'),
  vocabSearchInput: document.getElementById('vocabSearchInput'),
  audioSourceLabel: document.getElementById('audioSourceLabel'),
  posFilterGroup: document.getElementById('posFilterGroup'),
  vocabMiniStats: document.getElementById('vocabMiniStats'),
  vocabBookAudioBox: document.getElementById('vocabBookAudioBox'),
  vocabList: document.getElementById('vocabList'),
  grammarVoiceBar: document.getElementById('grammarVoiceBar'),
  arabicVoiceSelect: document.getElementById('arabicVoiceSelect'),
  testArabicVoiceBtn: document.getElementById('testArabicVoiceBtn'),
  arabicVoiceHint: document.getElementById('arabicVoiceHint'),
  grammarBookAudioBox: document.getElementById('grammarBookAudioBox'),
  grammarList: document.getElementById('grammarList'),
  conversationContainer: document.getElementById('conversationContainer'),
  extrasContainer: document.getElementById('extrasContainer'),
  quizContainer: document.getElementById('quizContainer'),

  resourcesModal: document.getElementById('resourcesModal'),
  modalBookTitle: document.getElementById('modalBookTitle'),
  bookStatusBadge: document.getElementById('bookStatusBadge'),
  localBookFileInput: document.getElementById('localBookFileInput'),
  pickLocalBookBtn: document.getElementById('pickLocalBookBtn'),
  localBookFileMeta: document.getElementById('localBookFileMeta'),
  removeLocalBookBtn: document.getElementById('removeLocalBookBtn'),
  customBookUrlInput: document.getElementById('customBookUrlInput'),
  saveCustomBookUrlBtn: document.getElementById('saveCustomBookUrlBtn'),
  pdfPageOffsetInput: document.getElementById('pdfPageOffsetInput'),
  savePdfOffsetBtn: document.getElementById('savePdfOffsetBtn'),
  pdfOffsetHint: document.getElementById('pdfOffsetHint'),
  openBookPdfNowBtn: document.getElementById('openBookPdfNowBtn'),
  clearCustomBookUrlBtn: document.getElementById('clearCustomBookUrlBtn'),
  modalUnitAudioList: document.getElementById('modalUnitAudioList'),
  closeResourcesBtn: document.getElementById('closeResourcesBtn'),

  videoModal: document.getElementById('videoModal'),
  videoModalTitle: document.getElementById('videoModalTitle'),
  videoModalChannel: document.getElementById('videoModalChannel'),
  videoModalIframe: document.getElementById('videoModalIframe'),
  videoModalExternalLink: document.getElementById('videoModalExternalLink'),
  closeVideoModalBtn: document.getElementById('closeVideoModalBtn'),

  newsletterForm: document.getElementById('newsletterForm'),
  newsletterEmailInput: document.getElementById('newsletterEmailInput'),
  newsletterSubmitBtn: document.getElementById('newsletterSubmitBtn'),
  newsletterStatusMsg: document.getElementById('newsletterStatusMsg'),

  openFeedbackBtn: document.getElementById('openFeedbackBtn'),
  openRatingBtn: document.getElementById('openRatingBtn'),
  footerRegisterBtn: document.getElementById('footerRegisterBtn'),
  footerRatingBadge: document.getElementById('footerRatingBadge'),
  footerMetaText: document.getElementById('footerMetaText'),

  feedbackModal: document.getElementById('feedbackModal'),
  closeFeedbackBtn: document.getElementById('closeFeedbackBtn'),
  feedbackTypeSelect: document.getElementById('feedbackTypeSelect'),
  feedbackUnitSelect: document.getElementById('feedbackUnitSelect'),
  feedbackTextInput: document.getElementById('feedbackTextInput'),
  dictateFeedbackBtn: document.getElementById('dictateFeedbackBtn'),
  recordVoiceNoteBtn: document.getElementById('recordVoiceNoteBtn'),
  voiceRecordTimer: document.getElementById('voiceRecordTimer'),
  downloadVoiceNoteBtn: document.getElementById('downloadVoiceNoteBtn'),
  clearVoiceNoteBtn: document.getElementById('clearVoiceNoteBtn'),
  voiceNotePreview: document.getElementById('voiceNotePreview'),
  voiceNoteAudio: document.getElementById('voiceNoteAudio'),
  voiceNoteHint: document.getElementById('voiceNoteHint'),
  sendFeedbackEmailBtn: document.getElementById('sendFeedbackEmailBtn'),
  shareFeedbackNativeBtn: document.getElementById('shareFeedbackNativeBtn'),

  ratingModal: document.getElementById('ratingModal'),
  closeRatingBtn: document.getElementById('closeRatingBtn'),
  starRatingRow: document.getElementById('starRatingRow'),
  ratingLabelText: document.getElementById('ratingLabelText'),
  ratingCommentInput: document.getElementById('ratingCommentInput'),
  sendRatingEmailBtn: document.getElementById('sendRatingEmailBtn'),
  saveRatingOnlyBtn: document.getElementById('saveRatingOnlyBtn'),

  registerModal: document.getElementById('registerModal'),
  closeRegisterBtn: document.getElementById('closeRegisterBtn'),
  registerForm: document.getElementById('registerForm'),
  registerRoleRow: document.getElementById('registerRoleRow'),
  registerNameInput: document.getElementById('registerNameInput'),
  registerEmailInput: document.getElementById('registerEmailInput'),
  registerPhoneInput: document.getElementById('registerPhoneInput'),
  registerNewsletterCheck: document.getElementById('registerNewsletterCheck'),
  submitRegisterBtn: document.getElementById('submitRegisterBtn'),
  skipRegisterBtn: document.getElementById('skipRegisterBtn'),

  ownerStatsModal: document.getElementById('ownerStatsModal'),
  closeOwnerStatsBtn: document.getElementById('closeOwnerStatsBtn'),
  ownerTotalVisits: document.getElementById('ownerTotalVisits'),
  ownerTotalRegistrations: document.getElementById('ownerTotalRegistrations'),
  ownerTotalNewsletter: document.getElementById('ownerTotalNewsletter'),
  ownerLocalSummary: document.getElementById('ownerLocalSummary'),
  refreshOwnerStatsBtn: document.getElementById('refreshOwnerStatsBtn'),
  exportOwnerCsvBtn: document.getElementById('exportOwnerCsvBtn'),

  toast: document.getElementById('toast')
};

function loadSavedAccent() {
  try {
    const a = localStorage.getItem('en_review_g8_accent_v1');
    return a === 'uk' || a === 'us_m' ? a : 'us';
  } catch {
    return 'us';
  }
}

function loadSavedDialogueRate() {
  try {
    const r = Number(localStorage.getItem('en_review_g8_dialogue_rate_v1'));
    return [1, 0.75, 0.6].includes(r) ? r : 0.75;
  } catch {
    return 0.75;
  }
}

function loadHumanAudioCache() {
  try {
    const raw = localStorage.getItem(AUDIO_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveHumanAudioCache() {
  try {
    localStorage.setItem(AUDIO_CACHE_KEY, JSON.stringify(state.humanAudioCache));
  } catch {
    // ignore storage quota
  }
}

/* ==========================================================================
   أدوات مساعدة وإدارة LocalStorage
   ========================================================================== */

function getDefaultProgress() {
  return {
    savedWords: {},
    pronouncedWords: {},
    quizScores: {},
    customBookUrl: ''
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw);
    return {
      savedWords: parsed.savedWords || {},
      pronouncedWords: parsed.pronouncedWords || {},
      quizScores: parsed.quizScores || {},
      customBookUrl: typeof parsed.customBookUrl === 'string' ? parsed.customBookUrl : '',
      pdfPageOffset: typeof parsed.pdfPageOffset === 'number' ? parsed.pdfPageOffset : undefined
    };
  } catch {
    return getDefaultProgress();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch {
    showToast('تعذر حفظ التقدم في المتصفح (تحقق من مساحة التخزين).');
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeEnglish(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[-–—]/g, ' ')
    .replace(/[^a-z0-9\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function showToast(message) {
  if (!el.toast) return;
  el.toast.textContent = message;
  el.toast.classList.remove('hidden');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    el.toast.classList.add('hidden');
  }, 3000);
}

const LOCAL_BOOK_DB_NAME = 'en_review_g8_files_db';
const LOCAL_BOOK_STORE = 'files';
const LOCAL_BOOK_KEY = 'student_book_pdf';

function openLocalBookDb() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(LOCAL_BOOK_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(LOCAL_BOOK_STORE)) {
        db.createObjectStore(LOCAL_BOOK_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveLocalBookPdf(file) {
  const db = await openLocalBookDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(LOCAL_BOOK_STORE, 'readwrite');
    tx.objectStore(LOCAL_BOOK_STORE).put(
      { blob: file, name: file.name, size: file.size, savedAt: Date.now() },
      LOCAL_BOOK_KEY
    );
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function loadLocalBookPdf() {
  try {
    const db = await openLocalBookDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(LOCAL_BOOK_STORE, 'readonly');
      const req = tx.objectStore(LOCAL_BOOK_STORE).get(LOCAL_BOOK_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function removeLocalBookPdf() {
  try {
    const db = await openLocalBookDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(LOCAL_BOOK_STORE, 'readwrite');
      tx.objectStore(LOCAL_BOOK_STORE).delete(LOCAL_BOOK_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
  if (state.localBookBlobUrl) {
    URL.revokeObjectURL(state.localBookBlobUrl);
    state.localBookBlobUrl = null;
  }
  state.localBookMeta = null;
}

function formatFileSizeMb(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getEffectiveBookUrl() {
  return (state.progress.customBookUrl || state.data?.bookUrl || '').trim();
}

function getPdfPageOffset() {
  if (typeof state.progress.pdfPageOffset === 'number' && Number.isFinite(state.progress.pdfPageOffset)) {
    return state.progress.pdfPageOffset;
  }
  const fallback = Number(state.data?.defaultPdfPageOffset);
  return Number.isFinite(fallback) ? fallback : 6;
}

function toPdfPageNumber(bookPage) {
  const num = parseInt(bookPage, 10);
  if (!Number.isFinite(num)) return null;
  return Math.max(1, num + getPdfPageOffset());
}

/* ==========================================================================
   عارض الكتاب المدرسي المدمج داخل التطبيق (PDF.js محلي — بدون تحميل متكرر على التابلت)
   ========================================================================== */

const pdfViewerState = {
  doc: null,
  sourceKey: '',
  pageNum: 1,
  totalPages: 0,
  zoomMultiplier: 1.0,
  renderTask: null,
  renderToken: 0,
  isOpen: false,
  touchStartX: null,
  touchStartY: null,
  resizeTimer: null
};

function resetCachedPdfDocument() {
  if (pdfViewerState.doc) {
    try {
      pdfViewerState.doc.destroy();
    } catch {
      // ignore
    }
    pdfViewerState.doc = null;
    pdfViewerState.sourceKey = '';
    pdfViewerState.totalPages = 0;
  }
}

function getBookViewerEls() {
  return {
    modal: document.getElementById('bookViewerModal'),
    title: document.getElementById('bookViewerTitle'),
    meta: document.getElementById('bookViewerPageMeta'),
    extBtn: document.getElementById('bookViewerExternalBtn'),
    fallbackLink: document.getElementById('bookViewerFallbackLink'),
    closeBtn: document.getElementById('closeBookViewerBtn'),
    prevBtn: document.getElementById('bookPrevPageBtn'),
    nextBtn: document.getElementById('bookNextPageBtn'),
    jumpForm: document.getElementById('bookPageJumpForm'),
    jumpInput: document.getElementById('bookPageJumpInput'),
    totalLabel: document.getElementById('bookPageTotalLabel'),
    zoomOutBtn: document.getElementById('bookZoomOutBtn'),
    zoomInBtn: document.getElementById('bookZoomInBtn'),
    zoomFitBtn: document.getElementById('bookZoomFitBtn'),
    zoomLabel: document.getElementById('bookZoomLabel'),
    stage: document.getElementById('bookViewerStage'),
    loading: document.getElementById('bookViewerLoading'),
    loadingText: document.getElementById('bookViewerLoadingText'),
    errorBox: document.getElementById('bookViewerError'),
    errorText: document.getElementById('bookViewerErrorText'),
    canvas: document.getElementById('bookViewerCanvas')
  };
}

function setBookViewerLoading(show, text = 'جاري فتح صفحة الكتاب...') {
  const v = getBookViewerEls();
  if (v.loadingText && text) v.loadingText.textContent = text;
  if (v.loading) v.loading.classList.toggle('hidden', !show);
}

function setBookViewerError(show, text = '') {
  const v = getBookViewerEls();
  if (v.errorText && text) v.errorText.textContent = text;
  if (v.errorBox) v.errorBox.classList.toggle('hidden', !show);
}

function updateBookViewerToolbar() {
  const v = getBookViewerEls();
  const total = pdfViewerState.totalPages || 0;
  const page = pdfViewerState.pageNum || 1;
  const offset = getPdfPageOffset();
  const bookPageEst = page - offset;

  if (v.meta) {
    v.meta.textContent =
      total > 0
        ? bookPageEst >= 1
          ? `صفحة الكتاب ${bookPageEst} • صفحة PDF ${page} من ${total}`
          : `صفحة PDF ${page} من ${total}`
        : 'جاري تجهيز الكتاب...';
  }
  if (v.jumpInput) {
    v.jumpInput.value = String(page);
    if (total > 0) v.jumpInput.max = String(total);
  }
  if (v.totalLabel && total > 0) {
    v.totalLabel.textContent = `/ ${total}`;
  }
  if (v.prevBtn) v.prevBtn.disabled = page <= 1;
  if (v.nextBtn) v.nextBtn.disabled = total > 0 && page >= total;
  if (v.zoomLabel) v.zoomLabel.textContent = `${Math.round(pdfViewerState.zoomMultiplier * 100)}%`;
}

async function renderBookViewerPage(targetPage) {
  const v = getBookViewerEls();
  if (!pdfViewerState.doc || !v.canvas || !v.stage) return;

  const total = pdfViewerState.doc.numPages;
  const clamped = Math.max(1, Math.min(total, Number(targetPage) || 1));
  pdfViewerState.pageNum = clamped;
  pdfViewerState.totalPages = total;
  updateBookViewerToolbar();

  const token = ++pdfViewerState.renderToken;
  if (pdfViewerState.renderTask) {
    try {
      pdfViewerState.renderTask.cancel();
    } catch {
      // ignore
    }
    pdfViewerState.renderTask = null;
  }

  setBookViewerError(false);
  setBookViewerLoading(true, `جاري عرض الصفحة ${clamped} من ${total}...`);

  try {
    const page = await pdfViewerState.doc.getPage(clamped);
    if (token !== pdfViewerState.renderToken) return;

    const unscaledVp = page.getViewport({ scale: 1 });
    const stagePadding = window.innerWidth <= 600 ? 18 : 32;
    const availW = Math.max(260, (v.stage.clientWidth || window.innerWidth) - stagePadding);
    const maxDesktopW = Math.min(availW, 920);
    const fitScale = maxDesktopW / unscaledVp.width;
    const effectiveScale = Math.max(0.4, Math.min(4.0, fitScale * pdfViewerState.zoomMultiplier));

    const viewport = page.getViewport({ scale: effectiveScale });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    v.canvas.width = Math.floor(viewport.width * dpr);
    v.canvas.height = Math.floor(viewport.height * dpr);
    v.canvas.style.width = `${Math.floor(viewport.width)}px`;
    v.canvas.style.height = `${Math.floor(viewport.height)}px`;

    const ctx = v.canvas.getContext('2d', { alpha: false });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const renderTask = page.render({ canvasContext: ctx, viewport });
    pdfViewerState.renderTask = renderTask;
    await renderTask.promise;

    if (token !== pdfViewerState.renderToken) return;
    pdfViewerState.renderTask = null;
    setBookViewerLoading(false);
    v.stage.scrollTop = 0;
  } catch (err) {
    if (err && err.name === 'RenderingCancelledException') return;
    if (token !== pdfViewerState.renderToken) return;
    setBookViewerLoading(false);
    setBookViewerError(true, 'تعذر عرض هذه الصفحة الآن. يمكنك المحاولة مرة أخرى أو فتح الملف خارجياً.');
  }
}

function closeInAppBookViewer() {
  const v = getBookViewerEls();
  pdfViewerState.isOpen = false;
  if (pdfViewerState.renderTask) {
    try {
      pdfViewerState.renderTask.cancel();
    } catch {
      // ignore
    }
    pdfViewerState.renderTask = null;
  }
  v.modal?.classList.add('hidden');
}

async function openInAppPdfBookViewer({ url = '', localBlob = null, sourceKey = '', targetPdfPage = 1, title = '' }) {
  const v = getBookViewerEls();
  if (!v.modal || !window.pdfjsLib) {
    return false;
  }

  window.pdfjsLib.GlobalWorkerOptions.workerSrc = './vendor/pdf.worker.min.js';

  // إغلاق نافذة الموارد إذا كانت مفتوحة حتى يظهر الكتاب بملء الشاشة
  closeResourcesModal();

  pdfViewerState.isOpen = true;
  pdfViewerState.zoomMultiplier = 1.0;
  v.modal.classList.remove('hidden');

  if (v.title) v.title.textContent = title || state.data?.bookTitle || 'الكتاب المدرسي — Super Goal 2';

  const extHref = url || state.localBookBlobUrl || './assets/super_goal_2_book.pdf';
  if (v.extBtn) v.extBtn.href = extHref;
  if (v.fallbackLink) v.fallbackLink.href = extHref;

  setBookViewerError(false);

  // إذا كان نفس الكتاب مفتوحاً بالفعل في الذاكرة، نقفز فوراً للصفحة دون أي تحميل!
  if (pdfViewerState.doc && pdfViewerState.sourceKey === sourceKey) {
    await renderBookViewerPage(targetPdfPage);
    return true;
  }

  setBookViewerLoading(true, 'جاري فتح الكتاب داخل التطبيق...');
  resetCachedPdfDocument();

  try {
    let docParams = null;

    if (localBlob) {
      const buf = await localBlob.arrayBuffer();
      docParams = { data: new Uint8Array(buf) };
    } else if (url) {
      const absUrl = new URL(url, window.location.href).href;
      // إذا كان الكتاب محفوظاً مسبقاً في كاش العمل بدون اتصال ولم يكن Service Worker نشطاً بعد، نقرأه مباشرة من الكاش
      let cachedBuf = null;
      if ('caches' in window && !navigator.serviceWorker?.controller) {
        try {
          const mediaCache = await caches.open(OFFLINE_MEDIA_CACHE);
          const cachedResp = await mediaCache.match(absUrl);
          if (cachedResp) {
            cachedBuf = await cachedResp.arrayBuffer();
          }
        } catch {
          cachedBuf = null;
        }
      }

      if (cachedBuf) {
        docParams = { data: new Uint8Array(cachedBuf) };
      } else {
        // استخدام Range streaming لفتح الصفحة المطلوبة فوراً دون تنزيل كامل الملف في كل مرة
        docParams = {
          url: absUrl,
          rangeChunkSize: 262144,
          disableAutoFetch: true,
          disableStream: false
        };
      }
    }

    if (!docParams) throw new Error('No PDF source');

    const loadingTask = window.pdfjsLib.getDocument(docParams);
    const pdfDoc = await loadingTask.promise;

    if (!pdfViewerState.isOpen) {
      pdfDoc.destroy().catch(() => {});
      return true;
    }

    pdfViewerState.doc = pdfDoc;
    pdfViewerState.sourceKey = sourceKey;
    pdfViewerState.totalPages = pdfDoc.numPages;

    await renderBookViewerPage(targetPdfPage);
    return true;
  } catch (err) {
    console.error('In-app PDF viewer failed:', err);
    setBookViewerLoading(false);
    setBookViewerError(
      true,
      !navigator.onLine
        ? 'الكتاب غير محفوظ بعد للعمل بدون اتصال. اضغط «تحميل بدون اتصال» من الصفحة الرئيسية أثناء الاتصال بالإنترنت.'
        : 'تعذر فتح الكتاب داخل العارض المدمج. يمكنك المحاولة مرة أخرى أو فتحه خارجياً.'
    );
    return true;
  }
}

function bindBookViewerEvents() {
  const v = getBookViewerEls();
  if (!v.modal) return;

  v.closeBtn?.addEventListener('click', closeInAppBookViewer);
  v.modal.addEventListener('click', (e) => {
    if (e.target === v.modal) closeInAppBookViewer();
  });

  v.prevBtn?.addEventListener('click', () => {
    if (pdfViewerState.pageNum > 1) renderBookViewerPage(pdfViewerState.pageNum - 1);
  });

  v.nextBtn?.addEventListener('click', () => {
    if (pdfViewerState.pageNum < pdfViewerState.totalPages) renderBookViewerPage(pdfViewerState.pageNum + 1);
  });

  v.jumpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = parseInt(v.jumpInput?.value || '1', 10);
    if (Number.isFinite(val)) {
      renderBookViewerPage(val);
    }
  });

  v.zoomInBtn?.addEventListener('click', () => {
    pdfViewerState.zoomMultiplier = Math.min(2.6, Number((pdfViewerState.zoomMultiplier + 0.2).toFixed(2)));
    renderBookViewerPage(pdfViewerState.pageNum);
  });

  v.zoomOutBtn?.addEventListener('click', () => {
    pdfViewerState.zoomMultiplier = Math.max(0.6, Number((pdfViewerState.zoomMultiplier - 0.2).toFixed(2)));
    renderBookViewerPage(pdfViewerState.pageNum);
  });

  v.zoomFitBtn?.addEventListener('click', () => {
    pdfViewerState.zoomMultiplier = 1.0;
    renderBookViewerPage(pdfViewerState.pageNum);
  });

  // السحب بالإصبع لتقليب الصفحات على التابلت والجوال عند عدم التكبير
  v.stage?.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1 && pdfViewerState.zoomMultiplier <= 1.05) {
        pdfViewerState.touchStartX = e.touches[0].clientX;
        pdfViewerState.touchStartY = e.touches[0].clientY;
      } else {
        pdfViewerState.touchStartX = null;
      }
    },
    { passive: true }
  );

  v.stage?.addEventListener(
    'touchend',
    (e) => {
      if (pdfViewerState.touchStartX === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - pdfViewerState.touchStartX;
      const dy = e.changedTouches[0].clientY - pdfViewerState.touchStartY;
      pdfViewerState.touchStartX = null;
      pdfViewerState.touchStartY = null;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0 && pdfViewerState.pageNum < pdfViewerState.totalPages) {
          renderBookViewerPage(pdfViewerState.pageNum + 1);
        } else if (dx > 0 && pdfViewerState.pageNum > 1) {
          renderBookViewerPage(pdfViewerState.pageNum - 1);
        }
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (e) => {
    if (!pdfViewerState.isOpen) return;
    if (e.key === 'Escape') {
      closeInAppBookViewer();
    } else if (e.key === 'ArrowRight' && document.activeElement !== v.jumpInput) {
      if (pdfViewerState.pageNum < pdfViewerState.totalPages) renderBookViewerPage(pdfViewerState.pageNum + 1);
    } else if (e.key === 'ArrowLeft' && document.activeElement !== v.jumpInput) {
      if (pdfViewerState.pageNum > 1) renderBookViewerPage(pdfViewerState.pageNum - 1);
    }
  });

  window.addEventListener('resize', () => {
    if (!pdfViewerState.isOpen || !pdfViewerState.doc) return;
    clearTimeout(pdfViewerState.resizeTimer);
    pdfViewerState.resizeTimer = setTimeout(() => {
      renderBookViewerPage(pdfViewerState.pageNum);
    }, 180);
  });
}

async function openBookAtPage(pageNumber = null) {
  trackStudyEvent('bookOpens');
  const pdfPage = pageNumber ? toPdfPageNumber(pageNumber) : 1;

  // 1) إذا حفظ الطالب ملف الكتاب محلياً من جهازه (IndexedDB) نعرضه داخل العارض المدمج
  const localRecord = await loadLocalBookPdf();
  if (localRecord && localRecord.blob) {
    if (!state.localBookBlobUrl) {
      state.localBookBlobUrl = URL.createObjectURL(localRecord.blob);
    }
    const openedInApp = await openInAppPdfBookViewer({
      localBlob: localRecord.blob,
      url: state.localBookBlobUrl,
      sourceKey: `local:${localRecord.name}:${localRecord.size}:${localRecord.savedAt || ''}`,
      targetPdfPage: pdfPage,
      title: localRecord.name || state.data?.bookTitle || 'الكتاب المدرسي'
    });
    if (openedInApp) return;

    const targetUrl = pdfPage
      ? `${state.localBookBlobUrl}#page=${pdfPage}`
      : state.localBookBlobUrl;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    return;
  }

  // 2) الكتاب المدمج (super_goal_2_book.pdf) أو أي رابط PDF على نفس النطاق → فتح فوري داخل التطبيق (يحل مشكلة إعادة التحميل على التابلت!)
  const unit = getCurrentUnit();
  const url = (unit?.unitBookUrl || getEffectiveBookUrl()).trim();
  if (!url) {
    openResourcesModal();
    showToast('اختر ملف الكتاب PDF من جهازك أو الصق رابط Google Drive / PDF هنا.');
    return;
  }

  const isDirectPdf = /\.pdf(\?|$)/i.test(url);
  let isSameOriginPdf = false;
  try {
    const resolved = new URL(url, window.location.href);
    isSameOriginPdf = isDirectPdf && resolved.origin === window.location.origin;
  } catch {
    isSameOriginPdf = false;
  }

  if (isSameOriginPdf && window.pdfjsLib) {
    const openedInApp = await openInAppPdfBookViewer({
      url,
      sourceKey: `url:${url}`,
      targetPdfPage: pdfPage,
      title: state.data?.bookTitle || 'كتاب اللغة الإنجليزية — Super Goal 2'
    });
    if (openedInApp) return;
  }

  // 3) الروابط الخارجية (مثل رابط Google Drive المخصص) تُفتح في تبويب جديد
  const finalUrl = pdfPage && isDirectPdf ? `${url.split('#')[0]}#page=${pdfPage}` : url;
  window.open(finalUrl, '_blank', 'noopener,noreferrer');
}

function countSyllables(syllablesStr) {
  return String(syllablesStr || '')
    .split('/')
    .flatMap((w) => w.split('-'))
    .map((s) => s.trim())
    .filter(Boolean).length;
}

function renderSyllablePills(syllablesStr, stressedIndex = -1) {
  const words = String(syllablesStr || '')
    .split('/')
    .map((w) => w.trim())
    .filter(Boolean);

  if (!words.length) return '';

  let globalIdx = 0;
  return words
    .map((wordChunk, wIdx) => {
      const parts = wordChunk
        .split('-')
        .map((s) => s.trim())
        .filter(Boolean);

      const chunkHtml = parts
        .map((seg, idx) => {
          const isStressed = globalIdx === stressedIndex;
          globalIdx += 1;
          const pill = `<span class="syllable-seg${isStressed ? ' stressed' : ''}">${escapeHtml(seg)}</span>`;
          const sep = idx < parts.length - 1 ? '<span class="syllable-dash" aria-hidden="true">-</span>' : '';
          return pill + sep;
        })
        .join('');

      const wordSep = wIdx < words.length - 1 ? '<span class="syllable-word-sep" aria-hidden="true">/</span>' : '';
      return chunkHtml + wordSep;
    })
    .join('');
}

/* ==========================================================================
   الصوت والنطق (audioUrl مع SpeechSynthesis كخيار احتياطي + 0.75x)
   ========================================================================== */

function pauseAllBookAudio(exceptAudio = null) {
  document.querySelectorAll('audio.book-audio-player').forEach((audioEl) => {
    if (audioEl !== exceptAudio && !audioEl.paused) {
      audioEl.pause();
    }
  });
}

function stopAllPlayback(exceptBookAudio = null) {
  state.playbackToken += 1;
  if (typeof state.activeAudioAbort === 'function') {
    const abortFn = state.activeAudioAbort;
    state.activeAudioAbort = null;
    try {
      abortFn();
    } catch {
      // ignore
    }
  }
  if (state.activeAudio) {
    try {
      state.activeAudio.pause();
      state.activeAudio.currentTime = 0;
    } catch {
      // ignore
    }
    state.activeAudio = null;
  }
  pauseAllBookAudio(exceptBookAudio);
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  document.querySelectorAll('.action-btn.is-playing, .icon-btn.is-playing, .btn.is-playing, .sync-mini-btn.is-playing').forEach((btn) => {
    btn.classList.remove('is-playing');
  });
}

function getUnitAudioTracks(unit, kinds = null) {
  const tracks = unit?.audioTracks || [];
  if (!kinds) return tracks;
  return tracks.filter((t) => kinds.includes(t.kind));
}

function renderBookAudioTrackRowHtml(track) {
  return `
    <div class="book-audio-track" data-book-audio-track>
      <div class="book-audio-track-top">
        <div class="book-audio-track-info">
          <div class="book-audio-track-ar">${escapeHtml(track.titleAr)}</div>
          <div class="book-audio-track-en ltr" dir="ltr">${escapeHtml(track.titleEn)}</div>
        </div>
        <div class="book-audio-meta-row">
          ${track.cdCode ? `<span class="audio-cd-pill ltr" dir="ltr">${escapeHtml(track.cdCode)}${track.duration ? ` • ${escapeHtml(track.duration)}` : ''}</span>` : ''}
          <div class="audio-speed-row" role="group" aria-label="سرعة تشغيل الصوت">
            <button type="button" class="speed-pill active" data-audio-rate="1">1.0x</button>
            <button type="button" class="speed-pill" data-audio-rate="0.75">0.75x</button>
            <button type="button" class="speed-pill" data-audio-rate="0.6">0.6x</button>
          </div>
        </div>
      </div>
      <audio class="book-audio-player" controls preload="none" src="${escapeHtml(track.url)}"></audio>
    </div>
  `;
}

function renderBookAudioSectionHtml(tracks, titleAr, subtitleAr = '', embedded = false) {
  if (!tracks || !tracks.length) return '';
  if (embedded) {
    return `
      <div class="book-audio-card is-embedded">
        <div class="book-audio-tracks">
          ${tracks.map(renderBookAudioTrackRowHtml).join('')}
        </div>
      </div>
    `;
  }
  const cleanTitle = String(titleAr || '').replace(/^🎧\s*/, '');
  const countLabel = tracks.length === 1 ? 'مقطع صوتي 1' : `${tracks.length} مقاطع صوتية`;
  return `
    <details class="book-audio-collapsible">
      <summary>
        <span class="book-audio-summary-left">
          ${uiIcon('headphones')}
          <span>${escapeBiDiHtml(cleanTitle)}</span>
        </span>
        <span class="book-audio-summary-badge">${countLabel} ▾</span>
      </summary>
      <div class="book-audio-tracks">
        ${subtitleAr ? `<p class="book-audio-sub" style="margin:0 0 2px;">${escapeBiDiHtml(subtitleAr)}</p>` : ''}
        ${tracks.map(renderBookAudioTrackRowHtml).join('')}
      </div>
    </details>
  `;
}

function bindBookAudioPlayers(container) {
  if (!container) return;
  container.querySelectorAll('[data-book-audio-track]').forEach((wrap) => {
    const audioEl = wrap.querySelector('audio.book-audio-player');
    if (!audioEl) return;

    audioEl.addEventListener('play', () => {
      stopListening();
      stopAllPlayback(audioEl);
    });

    audioEl.addEventListener('error', () => {
      showToast(
        !navigator.onLine
          ? 'هذا الملف الصوتي غير محفوظ بعد بدون اتصال. افتح «أدوات وإعدادات» ← «تحميل بدون اتصال».'
          : 'تعذر تحميل هذا الملف الصوتي مؤقتاً، أعد المحاولة.'
      );
    });

    wrap.querySelectorAll('[data-audio-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = Number(btn.dataset.audioRate) || 1;
        audioEl.playbackRate = rate;
        if ('preservesPitch' in audioEl) audioEl.preservesPitch = true;
        if ('webkitPreservesPitch' in audioEl) audioEl.webkitPreservesPitch = true;
        wrap.querySelectorAll('[data-audio-rate]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
      });
    });
  });
}

function scoreEnglishVoice(voice, accent) {
  const name = (voice.name || '').toLowerCase();
  const lang = (voice.lang || '').toLowerCase();
  if (!lang.startsWith('en')) return -100;

  let score = 0;
  const targetLang = accent === 'uk' ? 'en-gb' : 'en-us';
  if (lang === targetLang) score += 45;
  else if (lang.startsWith(targetLang)) score += 35;
  else if (lang.startsWith('en-us') || lang.startsWith('en-gb')) score += 15;

  // تفضيل الأصوات البشرية العصبية الطبيعية (Edge Natural / Google / Apple Enhanced & Siri)
  if (/natural|neural|online/.test(name)) score += 60;
  if (/enhanced|premium|siri/.test(name)) score += 50;
  if (/google (us|uk) english/.test(name)) score += 45;
  if (/aria|jenny|guy|sonia|ryan|samantha|ava|zoe|allison|daniel|karen|moira|serena|kate/.test(name)) score += 35;
  if (accent === 'us_m' && /christopher|andrew|brian|guy|eric|steffan|david|mark|alex|daniel|male/.test(name)) score += 40;
  if (voice.localService === false) score += 10;

  // استبعاد الأصوات الآلية الرديئة
  if (/espeak|festival|compact|fred|albert|bad news|bells|boing|bubbles|cellos|whisper|zarvox/.test(name)) {
    score -= 80;
  }

  return score;
}

function pickEnglishVoice(accent = state.accent) {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  let best = null;
  let bestScore = -Infinity;
  for (const v of voices) {
    const s = scoreEnglishVoice(v, accent);
    if (s > bestScore) {
      bestScore = s;
      best = v;
    }
  }
  return bestScore > -50 ? best : null;
}

let ttsManifestPromise = null;
let sharedTtsAudio = null;
let sharedTtsAudioUnlocked = false;
const SILENT_WAV_DATA_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function getSharedTtsAudio() {
  if (!sharedTtsAudio && typeof Audio !== 'undefined') {
    sharedTtsAudio = new Audio();
    sharedTtsAudio.preload = 'auto';
  }
  return sharedTtsAudio;
}

function unlockSharedTtsAudio() {
  if (sharedTtsAudioUnlocked) return;
  const audio = getSharedTtsAudio();
  if (!audio) return;
  try {
    audio.muted = true;
    audio.src = SILENT_WAV_DATA_URI;
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        audio.pause();
        audio.muted = false;
        sharedTtsAudioUnlocked = true;
      }).catch(() => {
        audio.muted = false;
      });
    } else {
      audio.muted = false;
      sharedTtsAudioUnlocked = true;
    }
  } catch {
    audio.muted = false;
  }
}

function normalizeTtsLookupKey(text) {
  return String(text || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

async function ensureTtsManifest() {
  if (state.ttsManifest) return state.ttsManifest;
  if (!ttsManifestPromise) {
    ttsManifestPromise = fetch(TTS_MANIFEST_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json) state.ttsManifest = json;
        return state.ttsManifest;
      })
      .catch(() => null);
  }
  const result = await ttsManifestPromise;
  if (!result) ttsManifestPromise = null;
  return result;
}

function resolveNeuralTtsUrlFromManifest(manifest, text, lang = 'en', voiceOverride = '') {
  if (!manifest || !text) return '';
  if (lang === 'ar') {
    const pref = voiceOverride || state.arabicVoiceURI || 'ai:ar_m';
    if (pref && !pref.startsWith('ai:')) return '';
    const sid =
      manifest.ar?.[normalizeTtsLookupKey(text)] ||
      manifest.ar?.[normalizeTtsLookupKey(cleanArabicForSpeech(text))];
    if (!sid) return '';
    const dir = pref === 'ai:ar_f' ? 'ar_f' : 'ar_m';
    return `./assets/tts/${dir}/${sid}.mp3`;
  }
  const sid =
    manifest.en?.[normalizeTtsLookupKey(text)] ||
    manifest.en?.[normalizeTtsLookupKey(cleanEnglishForSpeech(text))];
  if (!sid) return '';
  const dir = state.accent === 'uk' ? 'uk' : state.accent === 'us_m' ? 'us_m' : 'us';
  return `./assets/tts/${dir}/${sid}.mp3`;
}

function getNeuralTtsAudioUrlSync(text, lang = 'en', voiceOverride = '') {
  return resolveNeuralTtsUrlFromManifest(state.ttsManifest, text, lang, voiceOverride);
}

async function getNeuralTtsAudioUrl(text, lang = 'en', voiceOverride = '') {
  const syncUrl = getNeuralTtsAudioUrlSync(text, lang, voiceOverride);
  if (syncUrl || state.ttsManifest) return syncUrl;
  const manifest = await ensureTtsManifest();
  return resolveNeuralTtsUrlFromManifest(manifest, text, lang, voiceOverride);
}

function speakWithBrowserTTS(text, rate = 1.0, triggerBtn = null, token = state.playbackToken) {
  if (token !== state.playbackToken) {
    if (triggerBtn) triggerBtn.classList.remove('is-playing');
    return;
  }
  if (!('speechSynthesis' in window)) {
    if (triggerBtn) triggerBtn.classList.remove('is-playing');
    showToast('تعذر تشغيل الصوت حالياً.');
    return;
  }
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = state.accent === 'uk' ? 'en-GB' : 'en-US';
  utterance.rate = rate < 1 ? 0.72 : 0.94;
  utterance.pitch = 1.0;

  const voice = pickEnglishVoice(state.accent);
  if (voice) utterance.voice = voice;

  if (triggerBtn) triggerBtn.classList.add('is-playing');
  utterance.onend = () => {
    if (triggerBtn) triggerBtn.classList.remove('is-playing');
  };
  utterance.onerror = () => {
    if (triggerBtn) triggerBtn.classList.remove('is-playing');
  };

  window.speechSynthesis.speak(utterance);
}

async function speakWithTTS(text, rate = 1.0, triggerBtn = null) {
  trackStudyEvent('audioPlays');
  const token = state.playbackToken;
  if (triggerBtn) triggerBtn.classList.add('is-playing');

  // 1) تشغيل فوري متزامن مع نقرة المستخدم إذا كان الفهرس محمّلاً مسبقاً (لمنع حظر المتصفح على الجوال)
  try {
    let aiUrl = getNeuralTtsAudioUrlSync(text, 'en');
    if (!aiUrl && !state.ttsManifest) {
      unlockSharedTtsAudio();
      aiUrl = await getNeuralTtsAudioUrl(text, 'en');
    }
    if (token !== state.playbackToken) {
      if (triggerBtn) triggerBtn.classList.remove('is-playing');
      return;
    }
    if (aiUrl) {
      const effectiveRate = rate <= 0.8 ? rate : 1.0;
      await playSingleAudioUrl(aiUrl, effectiveRate, token);
      if (triggerBtn) triggerBtn.classList.remove('is-playing');
      return;
    }
  } catch {
    // fallback إلى نطق المتصفح في حال تعذر تحميل الملف
  }

  speakWithBrowserTTS(text, rate, triggerBtn, token);
}

async function fetchHumanAudioEntry(rawWord) {
  const clean = String(rawWord || '')
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return null;

  if (Object.prototype.hasOwnProperty.call(state.humanAudioCache, clean)) {
    return state.humanAudioCache[clean];
  }

  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`
    );
    if (!res.ok) {
      state.humanAudioCache[clean] = null;
      saveHumanAudioCache();
      return null;
    }
    const entries = await res.json();
    const audioUrls = [];
    for (const entry of entries || []) {
      for (const ph of entry.phonetics || []) {
        const url = (ph.audio || '').trim();
        if (url && /^https?:\/\//i.test(url)) {
          audioUrls.push(url);
        }
      }
    }

    if (!audioUrls.length) {
      state.humanAudioCache[clean] = null;
      saveHumanAudioCache();
      return null;
    }

    const us = audioUrls.find((u) => /-us\.(mp3|ogg|wav)/i.test(u)) || '';
    const uk = audioUrls.find((u) => /-uk\.(mp3|ogg|wav)/i.test(u)) || '';
    const any = us || uk || audioUrls[0];
    const resolved = { us, uk, any };

    state.humanAudioCache[clean] = resolved;
    saveHumanAudioCache();
    return resolved;
  } catch {
    return null;
  }
}

function selectAccentUrl(entry, accent = state.accent) {
  if (!entry) return '';
  if (accent === 'uk') return entry.uk || entry.us || entry.any || '';
  return entry.us || entry.uk || entry.any || '';
}

function playSingleAudioUrl(url, rate, token) {
  return new Promise((resolve, reject) => {
    if (token !== state.playbackToken) {
      resolve(false);
      return;
    }
    const audio = getSharedTtsAudio();
    if (!audio) {
      reject(new Error('Audio API unavailable'));
      return;
    }

    if (typeof state.activeAudioAbort === 'function') {
      const prevAbort = state.activeAudioAbort;
      state.activeAudioAbort = null;
      try {
        prevAbort();
      } catch {
        // ignore
      }
    }

    let settled = false;
    let loadTimer = null;

    const cleanup = () => {
      if (loadTimer) {
        clearTimeout(loadTimer);
        loadTimer = null;
      }
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('playing', onPlaying);
      if (state.activeAudio === audio) state.activeAudio = null;
      if (state.activeAudioAbort === onAbort) state.activeAudioAbort = null;
    };

    const onEnded = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(true);
    };

    const onError = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error('Audio failed to load'));
    };

    const onPlaying = () => {
      sharedTtsAudioUnlocked = true;
      if (loadTimer) {
        clearTimeout(loadTimer);
        loadTimer = null;
      }
    };

    const onAbort = () => {
      if (settled) return;
      settled = true;
      cleanup();
      try {
        audio.pause();
      } catch {
        // ignore
      }
      resolve(false);
    };

    audio.muted = false;
    try {
      audio.pause();
    } catch {
      // ignore
    }
    if (/^https?:\/\//i.test(url) && !url.startsWith(window.location.origin)) {
      audio.crossOrigin = 'anonymous';
    } else {
      audio.removeAttribute('crossorigin');
    }

    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);
    audio.addEventListener('playing', onPlaying);

    state.activeAudio = audio;
    state.activeAudioAbort = onAbort;

    // مهلة أمان 10 ثوانٍ لمنع تعليق الزر إذا تعثر الاتصال
    loadTimer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      try {
        audio.pause();
      } catch {
        // ignore
      }
      reject(new Error('Audio load timeout'));
    }, 10000);

    audio.src = url;
    audio.playbackRate = rate;
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    if ('mozPreservesPitch' in audio) audio.mozPreservesPitch = true;
    if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          sharedTtsAudioUnlocked = true;
          // بعض متصفحات الجوال تعيد ضبط playbackRate عند بدء التشغيل
          try {
            audio.playbackRate = rate;
          } catch {
            // ignore
          }
        })
        .catch((err) => {
          if (settled) return;
          settled = true;
          cleanup();
          reject(err);
        });
    }
  });
}

async function resolveHumanAudioSequence(word) {
  const direct = await fetchHumanAudioEntry(word);
  const directUrl = selectAccentUrl(direct);
  if (directUrl) return [directUrl];

  // للكلمات المركبة مثل Space shuttle / Shake hands / Turn off نجلب التسجيل البشري لكل كلمة بالترتيب
  const parts = String(word || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length > 1) {
    const urls = [];
    for (const part of parts) {
      const entry = await fetchHumanAudioEntry(part);
      const u = selectAccentUrl(entry);
      if (!u) return [];
      urls.push(u);
    }
    return urls;
  }
  return [];
}

async function prefetchUnitHumanAudio(unit) {
  const manifest = await ensureTtsManifest();
  const vocab = (unit?.vocabulary || []).slice(0, 14);
  for (const item of vocab) {
    if (!item.audioUrl) {
      const hasBundledNeural = Boolean(manifest?.en?.[normalizeTtsLookupKey(item.word)]);
      if (!hasBundledNeural) {
        fetchHumanAudioEntry(item.word);
      }
    }
  }
}

async function playWordAudio(vocabItem, rate = 1.0, triggerBtn = null) {
  trackStudyEvent('audioPlays');
  stopListening();
  stopAllPlayback();

  const token = state.playbackToken;
  if (triggerBtn) triggerBtn.classList.add('is-playing');

  // 1) ملف صوتي مخصص من الكتاب في units_data.json
  const customUrl = (vocabItem.audioUrl || '').trim();
  if (customUrl) {
    try {
      await playSingleAudioUrl(customUrl, rate, token);
      if (triggerBtn) triggerBtn.classList.remove('is-playing');
      return;
    } catch {
      // استكمال إلى الصوت الطبيعي
    }
  }

  // 2) صوت ذكاء اصطناعي بشري طبيعي مدمج (Ava / Christopher / Sonia) بتشغيل مباشر متزامن مع اللمسة
  try {
    let aiUrl = getNeuralTtsAudioUrlSync(vocabItem.word, 'en');
    if (!aiUrl && !state.ttsManifest) {
      unlockSharedTtsAudio();
      aiUrl = await getNeuralTtsAudioUrl(vocabItem.word, 'en');
    }
    if (token !== state.playbackToken) {
      if (triggerBtn) triggerBtn.classList.remove('is-playing');
      return;
    }
    if (aiUrl) {
      await playSingleAudioUrl(aiUrl, rate, token);
      if (triggerBtn) triggerBtn.classList.remove('is-playing');
      return;
    }
  } catch {
    // استكمال إلى القاموس البشري أو نطق المتصفح في حال عدم توفر الاتصال
  }

  // 3) تسجيل استوديو بشري احتياطي عبر Free Dictionary API عند الاتصال بالإنترنت فقط
  if (navigator.onLine) {
    try {
      const urls = await resolveHumanAudioSequence(vocabItem.word);
      if (token !== state.playbackToken) {
        if (triggerBtn) triggerBtn.classList.remove('is-playing');
        return;
      }
      if (urls.length) {
        for (const u of urls) {
          await playSingleAudioUrl(u, rate, token);
          if (token !== state.playbackToken) break;
        }
        if (triggerBtn) triggerBtn.classList.remove('is-playing');
        return;
      }
    } catch {
      // fallback إلى نطق المتصفح
    }
  }

  if (token !== state.playbackToken) {
    if (triggerBtn) triggerBtn.classList.remove('is-playing');
    return;
  }

  // 4) خيار احتياطي أخير: نطق المتصفح مباشرة دون إعادة محاولة الملف الفاشل
  speakWithBrowserTTS(vocabItem.word, rate, triggerBtn, token);
}

/* ==========================================================================
   مدرب النطق عبر الميكروفون (Web Speech API - SpeechRecognition)
   ========================================================================== */

function stopListening() {
  state.micSessionId += 1;
  if (state.micWatchdogTimer) {
    clearTimeout(state.micWatchdogTimer);
    state.micWatchdogTimer = null;
  }
  if (state.activeRecognition) {
    const rec = state.activeRecognition;
    state.activeRecognition = null;
    try {
      rec.onstart = null;
      rec.onaudiostart = null;
      rec.onspeechstart = null;
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      rec.abort();
    } catch {
      // ignore
    }
  }
  state.listeningWordId = null;
  state.activeLineMicKey = null;
}

const ENGLISH_HOMOPHONE_GROUPS = [
  ['one', 'won', '1'],
  ['two', 'to', 'too', '2'],
  ['four', 'for', 'fore', '4'],
  ['eight', 'ate', '8'],
  ['sea', 'see'],
  ['meat', 'meet'],
  ['steak', 'stake'],
  ['wait', 'weight'],
  ['flour', 'flower'],
  ['mail', 'male'],
  ['plain', 'plane'],
  ['buy', 'by', 'bye'],
  ['write', 'right'],
  ['here', 'hear'],
  ['know', 'no'],
  ['new', 'knew'],
  ['read', 'red'],
  ['peace', 'piece'],
  ['sail', 'sale'],
  ['pair', 'pear'],
  ['week', 'weak'],
  ['hour', 'our'],
  ['son', 'sun'],
  ['scene', 'seen'],
  ['role', 'roll'],
  ['break', 'brake'],
  ['sweet', 'suite'],
  ['chili', 'chilly'],
  ['berry', 'bury'],
  ['night', 'knight'],
  ['wear', 'where'],
  ['whole', 'hole'],
  ['weather', 'whether'],
  ['fair', 'fare'],
  ['stair', 'stare'],
  ['tail', 'tale'],
  ['steal', 'steel'],
  ['blue', 'blew'],
  ['wood', 'would'],
  ['gym', 'jim'],
  ['chef', 'shef', 'sheff'],
  ['fries', 'frys'],
  ['check', 'cheque'],
  ['guest', 'guessed'],
  ['main', 'mane'],
  ['hostel', 'hostile']
];

const HOMOPHONE_LOOKUP = (() => {
  const map = new Map();
  for (const group of ENGLISH_HOMOPHONE_GROUPS) {
    const set = new Set(group);
    for (const w of group) map.set(w, set);
  }
  return map;
})();

function levenshteinDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array(b.length + 1);
  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
  }
  return prev[b.length];
}

function isTokenEquivalent(targetToken, heardToken) {
  if (!targetToken || !heardToken) return false;
  if (targetToken === heardToken) return true;
  const hGroup = HOMOPHONE_LOOKUP.get(targetToken);
  if (hGroup && hGroup.has(heardToken)) return true;
  // قبول اختلاف بسيط في صيغة الجمع (s/es) عند النطق المنفرد
  if (`${targetToken}s` === heardToken || `${heardToken}s` === targetToken) return true;
  if (`${targetToken}es` === heardToken || `${heardToken}es` === targetToken) return true;
  // تسامح طفيف (حرف واحد) للكلمات الطويلة >= 5 أحرف لتعويض فروق التهجئة الآلية
  if (targetToken.length >= 5 && heardToken.length >= 5 && levenshteinDistance(targetToken, heardToken) <= 1) {
    return true;
  }
  return false;
}

function matchPronunciation(targetWord, alternatives) {
  const target = normalizeEnglish(targetWord);
  const targetCompact = target.replace(/\s+/g, '');
  const targetParts = target.split(' ').filter(Boolean);

  for (const rawAlt of alternatives) {
    const heard = normalizeEnglish(rawAlt);
    if (!heard) continue;
    const heardCompact = heard.replace(/\s+/g, '');

    if (heard === target || heardCompact === targetCompact) {
      return { matched: true, matchedText: rawAlt.trim() || targetWord };
    }

    // عبارة متعددة الكلمات (مثل on vacation أو check in)
    if (targetParts.length > 1) {
      if (heard.includes(target) || heardCompact.includes(targetCompact)) {
        return { matched: true, matchedText: rawAlt.trim() || targetWord };
      }
      const heardTokens = heard.split(' ').filter(Boolean);
      const allFound = targetParts.every((tp) => heardTokens.some((ht) => isTokenEquivalent(tp, ht)));
      if (allFound) {
        return { matched: true, matchedText: rawAlt.trim() || targetWord };
      }
    } else {
      // كلمة مفردة: فحص جميع الكلمات التي التقطها الميكروفون
      const heardTokens = heard.split(' ').filter(Boolean);
      if (heardTokens.some((ht) => isTokenEquivalent(target, ht))) {
        return { matched: true, matchedText: rawAlt.trim() || targetWord };
      }
    }
  }
  return { matched: false, matchedText: (alternatives[0] || '').trim() };
}

function isPronunciationMatch(targetWord, alternatives) {
  return matchPronunciation(targetWord, alternatives).matched;
}

function updateLiveMicDom(wordId, titleText, bodyText) {
  const titleEl = document.querySelector(`[data-mic-live-title="${CSS.escape(String(wordId))}"]`);
  const msgEl = document.querySelector(`[data-mic-live-msg="${CSS.escape(String(wordId))}"]`);
  if (titleEl && titleText) titleEl.textContent = titleText;
  if (msgEl && bodyText) msgEl.textContent = bodyText;
}

function startPronunciationCheck(vocabItem) {
  if (!SpeechRecognitionAPI) {
    state.pronunciationFeedback[vocabItem.id] = {
      status: 'info',
      message:
        'متصفحك الحالي لا يدعم التعرف على الصوت (Web Speech API). يُرجى فتح التطبيق عبر Google Chrome أو Safari لتجربة تقييم النطق.'
    };
    renderVocabList();
    return;
  }

  // إذا كان يستمع لنفس الكلمة، نوقف التسجيل بلطف (ونقيّم ما التُقط إن وُجد)
  if (state.listeningWordId === vocabItem.id) {
    if (state.activeRecognition && state.activeRecognition._hasInterimSpeech) {
      try {
        state.activeRecognition.stop();
        return;
      } catch {
        // fallback to cancel
      }
    }
    stopListening();
    delete state.pronunciationFeedback[vocabItem.id];
    renderVocabList();
    return;
  }

  stopAllPlayback();
  stopListening();

  const sessionId = ++state.micSessionId;
  const recognition = new SpeechRecognitionAPI();
  recognition.lang = state.accent === 'uk' ? 'en-GB' : 'en-US';
  recognition.interimResults = true;
  recognition.maxAlternatives = 6;
  recognition.continuous = false;

  let settled = false;
  let interimAlts = [];
  let earlyStopTimer = null;

  const clearTimers = () => {
    if (earlyStopTimer) {
      clearTimeout(earlyStopTimer);
      earlyStopTimer = null;
    }
    if (state.micWatchdogTimer) {
      clearTimeout(state.micWatchdogTimer);
      state.micWatchdogTimer = null;
    }
  };

  const finalizeWithAlternatives = (alternatives) => {
    if (settled || sessionId !== state.micSessionId) return;
    settled = true;
    clearTimers();

    const cleaned = Array.from(
      new Set(
        (alternatives || [])
          .map((t) => String(t || '').trim())
          .filter(Boolean)
      )
    );

    if (state.activeRecognition === recognition) {
      state.activeRecognition = null;
    }
    if (state.listeningWordId === vocabItem.id) {
      state.listeningWordId = null;
    }

    if (!cleaned.length) {
      state.pronunciationFeedback[vocabItem.id] = {
        status: 'info',
        message: 'انتهى وقت الاستماع دون التقاط صوت واضح. تأكد من السماح للميكروفون وانطق الكلمة بعد ظهور «الميكروفون مفتوح الآن».'
      };
      renderVocabList();
      return;
    }

    const result = matchPronunciation(vocabItem.word, cleaned);
    const displayHeard = result.matchedText || cleaned[0] || vocabItem.word;
    trackStudyEvent('micAttempts');

    if (result.matched) {
      trackStudyEvent('micCorrect');
      const firstTimePronounced = !state.progress.pronouncedWords[vocabItem.id];
      if (firstTimePronounced) {
        gameAddXp(3, 'pronounce');
        gameCelebrate('small');
      }
      state.progress.pronouncedWords[vocabItem.id] = {
        transcript: displayHeard,
        updatedAt: Date.now()
      };
      saveProgress();
      state.pronunciationFeedback[vocabItem.id] = {
        status: 'correct',
        heard: displayHeard,
        message: 'صحيح ✓ نطق واضح وممتاز! تم تسجيل الكلمة ضمن الكلمات المتقن نطقها.'
      };
      updateHomeStats();
    } else {
      state.pronunciationFeedback[vocabItem.id] = {
        status: 'mismatch',
        heard: displayHeard || '—',
        message: 'قريب! قارن بين ما سمعه الميكروفون والكلمة الصحيحة، ثم ركّز على المقاطع الصوتية وحاول مجدداً.'
      };
    }

    renderVocabList();
  };

  state.activeRecognition = recognition;
  state.listeningWordId = vocabItem.id;
  state.pronunciationFeedback[vocabItem.id] = {
    status: 'listening',
    title: '🎙️ جاري فتح الميكروفون...',
    message: `انتظر لحظة حتى يفتح الميكروفون ثم انطق كلمة "${vocabItem.word}".`
  };
  renderVocabList();

  const markMicReady = () => {
    if (settled || sessionId !== state.micSessionId) return;
    const title = '🎙️ الميكروفون مفتوح الآن — تكلّم!';
    const msg = `انطق كلمة "${vocabItem.word}" بصوت واضح الآن.`;
    state.pronunciationFeedback[vocabItem.id] = { status: 'listening', title, message: msg };
    updateLiveMicDom(vocabItem.id, title, msg);
  };

  recognition.onstart = markMicReady;
  recognition.onaudiostart = markMicReady;

  recognition.onspeechstart = () => {
    if (settled || sessionId !== state.micSessionId) return;
    const title = '🎙️ أسمع صوتك الآن...';
    const msg = `استمر في نطق "${vocabItem.word}" بوضوح.`;
    state.pronunciationFeedback[vocabItem.id] = { status: 'listening', title, message: msg };
    updateLiveMicDom(vocabItem.id, title, msg);
  };

  recognition.onresult = (event) => {
    if (settled || sessionId !== state.micSessionId) return;
    const finalAlts = [];
    const currentInterim = [];
    let hasFinal = false;

    for (let i = 0; i < (event.results?.length || 0); i += 1) {
      const resList = event.results[i];
      if (!resList) continue;
      for (let j = 0; j < resList.length; j += 1) {
        const transcript = (resList[j]?.transcript || '').trim();
        if (!transcript) continue;
        if (resList.isFinal) {
          hasFinal = true;
          finalAlts.push(transcript);
        } else {
          currentInterim.push(transcript);
        }
      }
    }

    if (currentInterim.length) {
      interimAlts = [...currentInterim, ...interimAlts].slice(0, 12);
      recognition._hasInterimSpeech = true;
      const preview = currentInterim[0];
      const title = '🎙️ جاري التقاط النطق...';
      const msg = `أسمعك: "${preview}"`;
      state.pronunciationFeedback[vocabItem.id] = { status: 'listening', title, message: msg };
      updateLiveMicDom(vocabItem.id, title, msg);
    }

    if (hasFinal && finalAlts.length) {
      finalizeWithAlternatives([...finalAlts, ...interimAlts]);
      return;
    }

    // إذا تطابق النطق الفوري مبكراً مع الكلمة المستهدفة، ننهي التسجيل بلطف بعد مهلة قصيرة لسرعة الاستجابة
    if (currentInterim.length && matchPronunciation(vocabItem.word, currentInterim).matched && !earlyStopTimer) {
      earlyStopTimer = setTimeout(() => {
        if (!settled && sessionId === state.micSessionId) {
          try {
            recognition.stop();
          } catch {
            finalizeWithAlternatives(interimAlts);
          }
        }
      }, 550);
    }
  };

  recognition.onerror = (event) => {
    if (settled || sessionId !== state.micSessionId) return;
    // إذا كان الميكروفون التقط نطقاً فورياً قبل حدوث no-speech أو aborted، نقيّمه بدلاً من إهداره
    if ((event.error === 'no-speech' || event.error === 'aborted') && interimAlts.length) {
      finalizeWithAlternatives(interimAlts);
      return;
    }

    settled = true;
    clearTimers();
    if (state.activeRecognition === recognition) state.activeRecognition = null;
    if (state.listeningWordId === vocabItem.id) state.listeningWordId = null;

    let msg = 'حدث خطأ أثناء الاستماع. حاول مرة أخرى.';
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      msg = 'تم رفض إذن الميكروفون. يرجى السماح بالوصول للميكروفون من إعدادات المتصفح ثم المحاولة مجدداً.';
    } else if (event.error === 'no-speech') {
      msg = 'لم يتم التقاط صوت واضح. انتظر ظهور «الميكروفون مفتوح الآن» ثم اقترب من الميكروفون وانطق الكلمة بوضوح.';
    } else if (event.error === 'audio-capture') {
      msg = 'لم يتم العثور على ميكروفون متصل أو أن تطبيقاً آخر يستخدم الميكروفون حالياً.';
    } else if (event.error === 'network') {
      msg = 'يتطلب التعرف على النطق بالميكروفون اتصالاً مستقراً بالإنترنت في هذا المتصفح.';
    }

    state.pronunciationFeedback[vocabItem.id] = {
      status: 'info',
      message: msg
    };
    renderVocabList();
  };

  recognition.onend = () => {
    if (settled || sessionId !== state.micSessionId) return;
    // إن انتهت الجلسة بعد التقاط كلام فوري بدون نتيجة نهائية، نقيّم ما التُقط مباشرة
    if (interimAlts.length) {
      finalizeWithAlternatives(interimAlts);
      return;
    }
    settled = true;
    clearTimers();
    if (state.activeRecognition === recognition) state.activeRecognition = null;
    if (state.listeningWordId === vocabItem.id) state.listeningWordId = null;
    if (state.pronunciationFeedback[vocabItem.id]?.status === 'listening') {
      state.pronunciationFeedback[vocabItem.id] = {
        status: 'info',
        message: 'انتهى وقت الاستماع دون التقاط الكلمة. اضغط "جرّب نطقها" وتحدث بعد ظهور «الميكروفون مفتوح الآن».'
      };
    }
    renderVocabList();
  };

  // مؤقت أمان لإنهاء الجلسة بلطف (stop وليس abort) حتى لا يضيع الصوت الملتقط
  state.micWatchdogTimer = setTimeout(() => {
    if (!settled && sessionId === state.micSessionId) {
      try {
        recognition.stop();
      } catch {
        finalizeWithAlternatives(interimAlts);
      }
    }
  }, 9000);

  try {
    recognition.start();
  } catch {
    settled = true;
    clearTimers();
    if (state.activeRecognition === recognition) state.activeRecognition = null;
    if (state.listeningWordId === vocabItem.id) state.listeningWordId = null;
    state.pronunciationFeedback[vocabItem.id] = {
      status: 'info',
      message: 'تعذر تشغيل الميكروفون الآن. أعد المحاولة بعد لحظة.'
    };
    renderVocabList();
  }
}

/* ==========================================================================
   حساب الإحصائيات وعرض الصفحة الرئيسية
   ========================================================================== */

function computeOverallStats() {
  const units = state.data?.units || [];
  let totalWords = 0;
  let savedWordsCount = 0;
  let pronouncedCount = 0;

  let quizUnitsCount = 0;
  let quizPercentSum = 0;
  let attemptedQuizzes = 0;

  for (const unit of units) {
    const vocab = unit.vocabulary || [];
    totalWords += vocab.length;
    for (const item of vocab) {
      if (state.progress.savedWords[item.id]) savedWordsCount += 1;
      if (state.progress.pronouncedWords[item.id]) pronouncedCount += 1;
    }

    if ((unit.quiz || []).length > 0) {
      quizUnitsCount += 1;
      const record = state.progress.quizScores[unit.id];
      if (record && typeof record.bestPercent === 'number') {
        quizPercentSum += record.bestPercent;
        attemptedQuizzes += 1;
      }
    }
  }

  const savedRatio = totalWords ? savedWordsCount / totalWords : 0;
  const pronouncedRatio = totalWords ? pronouncedCount / totalWords : 0;
  const quizRatio = quizUnitsCount ? quizPercentSum / (quizUnitsCount * 100) : 0;

  let overallPercent = 0;
  if (totalWords > 0 && quizUnitsCount > 0) {
    overallPercent = Math.round((savedRatio * 0.4 + pronouncedRatio * 0.4 + quizRatio * 0.2) * 100);
  } else if (totalWords > 0) {
    overallPercent = Math.round((savedRatio * 0.5 + pronouncedRatio * 0.5) * 100);
  }

  const avgQuizDisplay =
    attemptedQuizzes > 0 ? `${Math.round(quizPercentSum / attemptedQuizzes)}%` : 'لم يُجرَ بعد';

  return {
    totalWords,
    savedWordsCount,
    pronouncedCount,
    overallPercent,
    avgQuizDisplay
  };
}

function updateHomeStats() {
  const stats = computeOverallStats();
  el.overallPercentText.textContent = `${stats.overallPercent}%`;
  el.overallProgressFill.style.width = `${stats.overallPercent}%`;
  el.overallProgressBar.setAttribute('aria-valuenow', String(stats.overallPercent));

  el.statSavedWords.textContent = `${stats.savedWordsCount} / ${stats.totalWords}`;
  el.statPronouncedWords.textContent = `${stats.pronouncedCount} / ${stats.totalWords}`;
  el.statQuizAverage.textContent = stats.avgQuizDisplay;
}

function getUnitProgress(unit) {
  const vocab = unit.vocabulary || [];
  const totalVocab = vocab.length;
  let saved = 0;
  let pronounced = 0;

  for (const item of vocab) {
    if (state.progress.savedWords[item.id]) saved += 1;
    if (state.progress.pronouncedWords[item.id]) pronounced += 1;
  }

  const quizRecord = state.progress.quizScores[unit.id];
  const hasContent = totalVocab > 0 || (unit.grammar || []).length > 0 || (unit.quiz || []).length > 0;

  let percent = 0;
  if (totalVocab > 0) {
    const vocabPart = ((saved + pronounced) / (totalVocab * 2)) * 80;
    const quizPart = quizRecord ? (quizRecord.bestPercent / 100) * 20 : 0;
    percent = Math.round(vocabPart + quizPart);
  }

  return { totalVocab, saved, pronounced, quizRecord, hasContent, percent };
}

function renderHomeView() {
  updateHomeStats();
  renderEngagement();

  const units = state.data?.units || [];
  el.unitsGrid.innerHTML = units
    .map((unit) => {
      const p = getUnitProgress(unit);
      const statusHtml = p.hasContent
        ? `<span class="status-pill ready">جاهز للمراجعة</span>`
        : `<span class="status-pill">هيكل جاهز للإضافة</span>`;

      const metaText = p.hasContent
        ? `<span>${p.saved}/${p.totalVocab} محفوظة • ${p.pronounced}/${p.totalVocab} نطق</span>
           <span>ص ${escapeHtml(unit.bookPageRange)}${p.quizRecord ? ` • 🏅 ${p.quizRecord.bestPercent}%` : ''}</span>`
        : `<span>صفحات الكتاب: ${escapeHtml(unit.bookPageRange)}</span>
           <span>أضف المحتوى في units_data.json</span>`;

      return `
        <button type="button" class="unit-card" data-unit-id="${unit.id}" id="unitCard_${unit.id}">
          <div class="unit-card-head">
            <span class="unit-chip ltr" dir="ltr">${escapeHtml(unit.number)}</span>
            ${statusHtml}
          </div>
          <h3 class="unit-card-title-en ltr" dir="ltr">${escapeHtml(unit.titleEn)}</h3>
          <p class="unit-card-title-ar">${escapeHtml(unit.titleAr)}</p>
          <p class="unit-card-summary">${escapeBiDiHtml(unit.summaryAr)}</p>
          ${
            p.hasContent
              ? `<div class="unit-mini-bar" aria-hidden="true">
                   <div class="unit-mini-bar-fill" style="width: ${p.percent}%"></div>
                 </div>`
              : ''
          }
          <div class="unit-card-meta">${metaText}</div>
        </button>
      `;
    })
    .join('');

  el.unitsGrid.querySelectorAll('.unit-card').forEach((card) => {
    card.addEventListener('click', () => {
      const unitId = Number(card.dataset.unitId);
      openUnit(unitId);
    });
  });
}

/* ==========================================================================
   التنقل بين الصفحة الرئيسية وصفحة الوحدة
   ========================================================================== */

function showHome() {
  stopListening();
  stopAllPlayback();
  state.currentUnitId = null;
  state.quizState = null;

  el.backHomeBtn.classList.add('hidden');
  el.headerBrand.classList.remove('hidden');
  el.unitView.classList.add('hidden');
  el.homeView.classList.remove('hidden');

  renderHomeView();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function getCurrentUnit() {
  return (state.data?.units || []).find((u) => u.id === state.currentUnitId) || null;
}

function getPosLabelAr(pos) {
  const map = {
    Noun: 'الأسماء',
    Workplace: 'أماكن العمل',
    Container: 'العبوات والكميات',
    Technology: 'التكنولوجيا',
    Verb: 'الأفعال',
    Adjective: 'الصفات',
    Adverb: 'ظروف التكرار',
    Expression: 'التعبيرات'
  };
  return map[pos] || pos;
}

function countUnitExtraResources(unit) {
  if (!unit) return 0;
  let total = 0;
  (unit.grammar || []).forEach((g) => {
    total += (g.videos || []).length;
    const links = g.searchLinks || {};
    if (links.googleAr) total += 1;
    if (links.googleEn) total += 1;
    if (links.youtube) total += 1;
  });
  total += (unit.conversation?.videos || []).length;
  return total;
}

function openUnit(unitId, tab = 'conversation') {
  const unit = (state.data?.units || []).find((u) => u.id === unitId);
  if (!unit) return;

  stopListening();
  stopAllPlayback();

  state.currentUnitId = unitId;
  state.currentTab = tab;
  gameRememberPlace(unitId, tab);
  state.convSubTab = 'listen_discuss';
  state.activeSceneFilter = '0';
  state.activeSceneScope = null;
  state.vocabFilter = 'all';
  state.vocabPosFilter = 'all';
  state.vocabSearch = '';
  state.quizState = null;

  el.backHomeBtn.classList.remove('hidden');
  el.headerBrand.classList.add('hidden');
  el.homeView.classList.add('hidden');
  el.unitView.classList.remove('hidden');

  el.unitBadgeNumber.textContent = unit.number;
  el.unitPageRange.textContent = `صفحات الكتاب: ${unit.bookPageRange || '—'}`;
  el.unitTitleEn.textContent = unit.titleEn;
  el.unitTitleAr.textContent = unit.titleAr;
  el.unitSummaryAr.textContent = unit.summaryAr || '';

  if (unit.guidePdfUrl) {
    el.unitGuidePdfBtn.href = unit.guidePdfUrl;
    el.unitGuidePdfBtn.classList.remove('hidden');
  } else {
    el.unitGuidePdfBtn.classList.add('hidden');
  }

  if (el.vocabSearchInput) el.vocabSearchInput.value = '';

  el.tabCountVocab.textContent = String((unit.vocabulary || []).length);
  el.tabCountGrammar.textContent = String((unit.grammar || []).length);
  if (el.tabCountConversation) {
    const lessonCount =
      (unit.listenDiscuss ? 1 : 0) + (unit.conversation ? 1 : 0) + (unit.reading ? 1 : 0);
    el.tabCountConversation.textContent = String(lessonCount || 1);
  }
  if (el.tabCountExtras) {
    el.tabCountExtras.textContent = String(countUnitExtraResources(unit));
  }
  const hasQuizPool = (unit.quiz || []).length > 0 || (unit.vocabulary || []).length >= 4;
  el.tabCountQuiz.textContent = String(hasQuizPool ? 8 : 0);

  if (!SpeechRecognitionAPI) {
    el.speechUnsupportedBanner.classList.remove('hidden');
  } else {
    el.speechUnsupportedBanner.classList.add('hidden');
  }

  // تحديث أزرار الفلترة واللهجة
  document.querySelectorAll('[data-filter]').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.filter === 'all');
  });
  document.querySelectorAll('[data-accent]').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.accent === state.accent);
  });

  switchUnitTab(tab);
  prefetchUnitHumanAudio(unit);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function switchUnitTab(tabName) {
  stopListening();
  stopAllPlayback();
  state.currentTab = tabName;
  gameRememberPlace(state.currentUnitId, tabName);

  el.tabBtns.forEach((btn) => {
    const isActive = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  el.panelConversation?.classList.toggle('hidden', tabName !== 'conversation');
  el.panelVocab.classList.toggle('hidden', tabName !== 'vocab');
  el.panelGrammar.classList.toggle('hidden', tabName !== 'grammar');
  el.panelExtras?.classList.toggle('hidden', tabName !== 'extras');
  el.panelQuiz.classList.toggle('hidden', tabName !== 'quiz');

  if (tabName === 'conversation') renderConversationSection();
  if (tabName === 'vocab') renderVocabList();
  if (tabName === 'grammar') renderGrammarList();
  if (tabName === 'extras') renderExtrasSection();
  if (tabName === 'quiz') renderQuizSection();
}

/* ==========================================================================
   أ) عرض قسم المفردات ومدرب النطق
   ========================================================================== */

function renderPosFilters(vocab) {
  if (!el.posFilterGroup) return;
  const distinctPos = [...new Set(vocab.map((v) => v.partOfSpeech).filter(Boolean))];
  if (distinctPos.length <= 1) {
    el.posFilterGroup.classList.add('hidden');
    return;
  }

  el.posFilterGroup.classList.remove('hidden');
  const buttons = [
    `<button type="button" class="filter-pill${state.vocabPosFilter === 'all' ? ' active' : ''}" data-pos-filter="all">جميع الأنواع</button>`,
    ...distinctPos.map(
      (pos) =>
        `<button type="button" class="filter-pill${state.vocabPosFilter === pos ? ' active' : ''}" data-pos-filter="${escapeHtml(pos)}">${escapeHtml(getPosLabelAr(pos))}</button>`
    )
  ];
  el.posFilterGroup.innerHTML = buttons.join('');

  el.posFilterGroup.querySelectorAll('[data-pos-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.vocabPosFilter = btn.dataset.posFilter;
      renderVocabList();
    });
  });
}

function renderVocabList() {
  const unit = getCurrentUnit();
  if (!unit) return;

  if (el.vocabBookAudioBox && state.renderedVocabAudioUnitId !== unit.id) {
    state.renderedVocabAudioUnitId = unit.id;
    const vocabTracks = getUnitAudioTracks(unit, ['pronunciation']);
    el.vocabBookAudioBox.innerHTML = renderBookAudioSectionHtml(
      vocabTracks,
      '🎧 الصوت الأصلي للكتاب — تدريب النطق (Pronunciation)',
      'استمع لدرس النطق الرسمي من كتاب Super Goal 2 (مع خيار الإبطاء 0.75x و 0.6x)'
    );
    bindBookAudioPlayers(el.vocabBookAudioBox);
  }

  const vocab = unit.vocabulary || [];

  if (!vocab.length) {
    el.vocabToolbar.classList.add('hidden');
    el.vocabList.innerHTML = `
      <div class="empty-template-card">
        <h3>هيكل المفردات جاهز لـ ${escapeHtml(unit.number)}</h3>
        <p>لا توجد كلمات مضافة في هذه الوحدة بعد. يمكنك إضافة الكلمات والمقاطع الصوتية وروابط الصوت مباشرة في ملف <code>units_data.json</code> داخل مصفوفة <code>vocabulary</code> للوحدة رقم ${unit.id} دون تعديل أي كود.</p>
        <div class="feedback-actions" style="justify-content: center;">
          <button type="button" class="btn btn-secondary btn-sm" id="jumpToUnit1Btn">الوحدة الأولى (Unit 1)</button>
          <button type="button" class="btn btn-primary btn-sm" id="jumpToUnit6Btn">الوحدة السادسة (Unit 6)</button>
        </div>
      </div>
    `;
    document.getElementById('jumpToUnit1Btn')?.addEventListener('click', () => openUnit(1));
    document.getElementById('jumpToUnit6Btn')?.addEventListener('click', () => openUnit(6));
    return;
  }

  el.vocabToolbar.classList.remove('hidden');
  el.vocabList.classList.toggle('hide-ar', Boolean(state.hideVocabArabic));
  renderPosFilters(vocab);

  const savedCount = vocab.filter((v) => state.progress.savedWords[v.id]).length;
  const pronouncedCount = vocab.filter((v) => state.progress.pronouncedWords[v.id]).length;
  el.vocabMiniStats.textContent = `المحفوظة: ${savedCount}/${vocab.length} • المتقن نطقها: ${pronouncedCount}/${vocab.length}`;

  const query = state.vocabSearch.trim().toLowerCase();
  const filtered = vocab.filter((item) => {
    const isSaved = Boolean(state.progress.savedWords[item.id]);
    const isPronounced = Boolean(state.progress.pronouncedWords[item.id]);
    if (state.vocabFilter === 'saved' && !isSaved) return false;
    if (state.vocabFilter === 'pronounced' && !isPronounced) return false;
    if (state.vocabFilter === 'unlearned' && isSaved && isPronounced) return false;
    if (state.vocabPosFilter !== 'all' && item.partOfSpeech !== state.vocabPosFilter) return false;
    if (query) {
      const hay = `${item.word} ${item.syllables} ${item.arabic}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    el.vocabList.innerHTML = `
      <div class="empty-template-card">
        <h3>لا توجد كلمات مطابقة للبحث أو التصنيف</h3>
        <p>جرّب مسح نص البحث أو اختيار "الكل" لعرض جميع مفردات الوحدة.</p>
      </div>
    `;
    return;
  }

  el.vocabList.innerHTML = filtered
    .map((item) => {
      const isSaved = Boolean(state.progress.savedWords[item.id]);
      const isPronounced = Boolean(state.progress.pronouncedWords[item.id]);
      const isListening = state.listeningWordId === item.id;
      const fb = state.pronunciationFeedback[item.id] || null;

      let feedbackHtml = '';
      if (fb) {
        if (fb.status === 'listening') {
          feedbackHtml = `
            <div class="pronunciation-feedback listening" role="status">
              <div class="feedback-header"><span data-mic-live-title="${item.id}">${escapeHtml(fb.title || '🎙️ جاري الاستماع...')}</span></div>
              <div data-mic-live-msg="${item.id}">${escapeHtml(fb.message)}</div>
            </div>
          `;
        } else if (fb.status === 'correct') {
          feedbackHtml = `
            <div class="pronunciation-feedback correct" role="status">
              <div class="feedback-header">
                <span>صحيح ✓ أحسنت!</span>
                <span class="ltr" dir="ltr">"${escapeHtml(fb.heard)}"</span>
              </div>
              <div>${escapeHtml(fb.message)}</div>
            </div>
          `;
        } else if (fb.status === 'mismatch') {
          feedbackHtml = `
            <div class="pronunciation-feedback mismatch" role="status">
              <div class="feedback-header"><span>تحتاج محاولة أخرى</span></div>
              <div>${escapeHtml(fb.message)}</div>
              <div class="feedback-compare">
                <div class="compare-box">
                  <span class="compare-label">ما سمعه الميكروفون:</span>
                  <span class="compare-word ltr" dir="ltr">${escapeHtml(fb.heard)}</span>
                </div>
                <div class="compare-box">
                  <span class="compare-label">الكلمة الصحيحة:</span>
                  <span class="compare-word ltr" dir="ltr">${escapeHtml(item.word)}</span>
                </div>
              </div>
              <div class="feedback-syllables-coach">
                <span class="syllables-label">قسّم النطق إلى مقاطع:</span>
                <div class="syllables-pills ltr" dir="ltr">
                  ${renderSyllablePills(item.syllables, item.stressedIndex)}
                </div>
              </div>
              <div class="feedback-actions">
                <button type="button" class="btn btn-outline btn-sm" data-action="slow" data-word-id="${item.id}">استمع ببطء (0.75x)</button>
                <button type="button" class="btn btn-primary btn-sm" data-action="mic" data-word-id="${item.id}">حاول النطق مجدداً</button>
              </div>
            </div>
          `;
        } else {
          feedbackHtml = `
            <div class="pronunciation-feedback info" role="status">
              <div>${escapeHtml(fb.message)}</div>
              <div class="feedback-actions">
                <button type="button" class="btn btn-primary btn-sm" data-action="mic" data-word-id="${item.id}">حاول النطق مجدداً</button>
              </div>
            </div>
          `;
        }
      }

      return `
        <article class="vocab-card${isSaved ? ' is-saved' : ''}" data-word-id="${item.id}">
          <div class="vocab-card-top">
            <div class="word-block">
              <div class="word-title-row">
                <h3 class="word-en ltr" dir="ltr">${escapeHtml(item.word)}</h3>
                ${item.partOfSpeech ? `<span class="pos-tag">${escapeHtml(item.partOfSpeech)}</span>` : ''}
                ${isPronounced ? `<span class="mastered-badge">✓ متقن نطقها</span>` : ''}
              </div>
            </div>

            <button
              type="button"
              class="save-toggle-btn${isSaved ? ' saved' : ''}"
              data-action="toggle-save"
              data-word-id="${item.id}"
              aria-pressed="${isSaved}"
            >
              <span>${isSaved ? '✓ تم حفظها' : 'تحديد كمحفوظة'}</span>
            </button>
          </div>

          <div class="syllables-row">
            <div class="syllables-head">
              <span class="syllables-label">المقاطع الصوتية</span>
              <span class="syllable-count-chip">${(() => {
                const n = countSyllables(item.syllables);
                return n === 1 ? 'مقطع واحد' : n === 2 ? 'مقطعان' : `${n} مقاطع`;
              })()}</span>
            </div>
            <div class="syllables-pills ltr" dir="ltr">
              ${renderSyllablePills(item.syllables, item.stressedIndex)}
            </div>
          </div>

          <p class="word-meaning-ar">${escapeHtml(item.arabic)}</p>

          <div class="example-box">
            <div class="example-box-row">
              <div class="example-box-text">
                <p class="example-en ltr" dir="ltr">${escapeHtml(item.exampleEn)}</p>
                <p class="example-ar">${escapeHtml(item.exampleAr)}</p>
              </div>
              <button type="button" class="icon-btn" data-action="listen-example" data-word-id="${item.id}" aria-label="استماع للمثال" title="استماع للمثال">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                </svg>
              </button>
            </div>
          </div>

          <div class="vocab-actions">
            <button type="button" class="action-btn" data-action="listen" data-word-id="${item.id}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
              <span>استماع</span>
            </button>

            <button type="button" class="action-btn" data-action="slow" data-word-id="${item.id}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>إبطاء 0.75x</span>
            </button>

            <button type="button" class="action-btn mic-btn${isListening ? ' is-listening' : ''}" data-action="mic" data-word-id="${item.id}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>
              </svg>
              <span>${isListening ? 'إيقاف الاستماع' : 'جرّب نطقها'}</span>
            </button>
          </div>

          ${feedbackHtml}
        </article>
      `;
    })
    .join('');

  // ربط أحداث أزرار البطاقات
  el.vocabList.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const wordId = btn.dataset.wordId;
      const item = vocab.find((v) => v.id === wordId);
      if (!item) return;

      if (action === 'listen') {
        playWordAudio(item, 1.0, btn);
      } else if (action === 'slow') {
        playWordAudio(item, 0.75, btn);
      } else if (action === 'listen-example') {
        stopListening();
        stopAllPlayback();
        speakWithTTS(item.exampleEn, 0.94, btn);
      } else if (action === 'mic') {
        startPronunciationCheck(item);
      } else if (action === 'toggle-save') {
        if (state.progress.savedWords[item.id]) {
          delete state.progress.savedWords[item.id];
          showToast(`تمت إزالة "${item.word}" من الكلمات المحفوظة`);
        } else {
          state.progress.savedWords[item.id] = true;
          gameAddXp(1, 'save');
          showToast(
            isInteractiveMode()
              ? `أحسنت! تم حفظ كلمة "${item.word}" (+1 نقطة)`
              : `أحسنت! تم حفظ كلمة "${item.word}"`
          );
        }
        saveProgress();
        updateHomeStats();
        renderVocabList();
      }
    });
  });
}

/* ==========================================================================
   ب) قسم القواعد وربط الكتاب وفيديوهات الشرح المختارة
   ========================================================================== */

function openVideoModal(video) {
  if (!video || !video.youtubeId) return;
  stopListening();
  stopAllPlayback();
  el.videoModalTitle.textContent = video.title || 'فيديو شرح القاعدة';
  el.videoModalChannel.textContent = video.channel || 'شرح منهج الصف الثاني المتوسط';
  el.videoModalIframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}?autoplay=1&rel=0`;
  el.videoModalExternalLink.href = video.url || `https://www.youtube.com/watch?v=${encodeURIComponent(video.youtubeId)}`;
  el.videoModal.classList.remove('hidden');
}

function closeVideoModal() {
  if (!el.videoModal) return;
  el.videoModalIframe.src = '';
  el.videoModal.classList.add('hidden');
}

function cleanEnglishForSpeech(text) {
  return String(text || '')
    .replace(/"/g, '')
    .replace(/\s*&\s*/g, ' and ')
    .replace(/\s*\+\s*/g, ' plus ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/[()]/g, ', ')
    .replace(/\s*•\s*/g, '. ')
    .replace(/\s+/g, ' ')
    .replace(/,\s*,/g, ',')
    .replace(/,\s*$/g, '')
    .trim();
}

function cleanArabicForSpeech(text) {
  return String(text || '')
    .replace(/\s*\/\s*/g, ' أو ')
    .replace(/[()]/g, ' ')
    .replace(/←/g, ' تصبح ')
    .replace(/\s+/g, ' ')
    .trim();
}

const BUILTIN_NEURAL_ARABIC_VOICES = [
  {
    voiceURI: 'ai:ar_m',
    lang: 'ar-SA',
    isNeuralAi: true,
    label: 'السعودية (فصحى) — حامد (صوت ذكاء اصطناعي طبيعي ✨)'
  },
  {
    voiceURI: 'ai:ar_f',
    lang: 'ar-SA',
    isNeuralAi: true,
    label: 'السعودية (فصحى) — زارية (صوت ذكاء اصطناعي طبيعي ✨)'
  }
];

function loadSavedArabicVoiceURI() {
  try {
    return localStorage.getItem(ARABIC_VOICE_KEY) || 'ai:ar_m';
  } catch {
    return 'ai:ar_m';
  }
}

function saveArabicVoiceURI(uri) {
  state.arabicVoiceURI = uri || 'ai:ar_m';
  try {
    localStorage.setItem(ARABIC_VOICE_KEY, state.arabicVoiceURI);
  } catch {
    // ignore storage errors
  }
}

function scoreArabicVoice(voice) {
  const lang = (voice.lang || '').toLowerCase();
  const id = `${voice.name || ''} ${voice.voiceURI || ''}`.toLowerCase();
  let score = 0;

  // أولوية قصوى للصوت السعودي والخليجي والفصحى
  if (/^ar-sa\b/.test(lang)) score += 120;
  else if (/^ar-(ae|kw|qa|bh|om)\b/.test(lang)) score += 85;
  else if (/^ar-(001|xa)\b/.test(lang) || lang === 'ar') score += 65;

  // أسماء الأصوات السعودية / الخليجية / الفصحى المعروفة في الأنظمة المختلفة
  if (/(zariyah|hamed|maged|majed|fatima|hamdan|amal|moaz|fahed|noura|laila|tarik|mariam)/i.test(id)) {
    score += 90;
  }

  // أصوات Google Android الفصحى المحايدة (باستثناء arz المصري)
  if (/\b(ard|arc|are|arm|arf|ene)\b|-(ard|arc|are|arm|arf)-/.test(id)) {
    score += 35;
  }

  // تفضيل الأصوات الطبيعية/العصبية
  if (/(natural|neural|online|enhanced|premium|google)/i.test(id)) {
    score += 20;
  }

  // استبعاد أو تأخير اللهجات المصرية والسورية/الشامية والشمال أفريقية تلقائياً
  if (/^ar-eg\b/.test(lang) || /(arz|salma|shakir|egypt)/i.test(id)) {
    score -= 90;
  } else if (/^ar-(sy|lb|jo|ps)\b/.test(lang) || /(amany|laith|rami|layla|sana|taim|syria|leban)/i.test(id)) {
    score -= 85;
  } else if (/^ar-(ma|dz|tn|ly|sd|iq|ye)\b/.test(lang)) {
    score -= 40;
  }

  return score;
}

function getSortedArabicVoices() {
  if (!('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  return voices
    .filter((v) => /^ar\b|^ar[-_]/i.test(v.lang || ''))
    .sort((a, b) => scoreArabicVoice(b) - scoreArabicVoice(a));
}

function formatArabicVoiceLabel(voice, index) {
  const lang = (voice.lang || '').toLowerCase();
  const id = `${voice.name || ''} ${voice.voiceURI || ''}`.toLowerCase();
  let region = 'عربي';
  if (/^ar-sa\b/.test(lang)) region = 'السعودية (فصحى)';
  else if (/^ar-ae\b/.test(lang)) region = 'الإمارات';
  else if (/^ar-kw\b/.test(lang)) region = 'الكويت';
  else if (/^ar-qa\b/.test(lang)) region = 'قطر';
  else if (/^ar-bh\b/.test(lang)) region = 'البحرين';
  else if (/^ar-om\b/.test(lang)) region = 'عُمان';
  else if (/^ar-eg\b/.test(lang) || /(arz|salma|shakir)/i.test(id)) region = 'مصري';
  else if (/^ar-sy\b/.test(lang)) region = 'سوري';
  else if (/^ar-lb\b/.test(lang)) region = 'لبناني';
  else if (/^ar-jo\b/.test(lang)) region = 'أردني';
  else if (/^ar-iq\b/.test(lang)) region = 'عراقي';
  else if (/^ar-(ma|dz|tn)\b/.test(lang)) region = 'مغاربي';
  else if (/^ar-(001|xa)\b/.test(lang) || lang === 'ar') region = 'العربية الفصحى';

  const cleanName = (voice.name || `صوت ${index + 1}`)
    .replace(/^Microsoft\s+/i, '')
    .replace(/\s+Online\s+\(Natural\)/i, ' (طبيعي)')
    .replace(/\s*-\s*Arabic.*$/i, '')
    .trim();

  return `${region} — ${cleanName || `صوت ${index + 1}`}`;
}

function pickArabicVoice() {
  const savedUri = state.arabicVoiceURI || 'ai:ar_m';
  const builtin = BUILTIN_NEURAL_ARABIC_VOICES.find((v) => v.voiceURI === savedUri);
  if (builtin) return builtin;

  const arabicVoices = getSortedArabicVoices();
  if (savedUri) {
    const saved = arabicVoices.find((v) => v.voiceURI === savedUri);
    if (saved) return saved;
  }
  return BUILTIN_NEURAL_ARABIC_VOICES[0];
}

function populateArabicVoiceSelect() {
  if (!el.grammarVoiceBar || !el.arabicVoiceSelect) return;

  el.grammarVoiceBar.classList.remove('hidden');
  el.arabicVoiceSelect.disabled = false;

  const osVoices = getSortedArabicVoices();
  const activeVoice = pickArabicVoice();

  const builtinHtml = BUILTIN_NEURAL_ARABIC_VOICES.map((v) => {
    const selected = activeVoice && v.voiceURI === activeVoice.voiceURI ? 'selected' : '';
    return `<option value="${escapeHtml(v.voiceURI)}" ${selected}>${escapeHtml(v.label)}</option>`;
  }).join('');

  const osHtml = osVoices.length
    ? `<optgroup label="أصوات الجهاز الإضافية">${osVoices
        .map((v, idx) => {
          const selected = activeVoice && v.voiceURI === activeVoice.voiceURI ? 'selected' : '';
          return `<option value="${escapeHtml(v.voiceURI)}" ${selected}>${escapeHtml(formatArabicVoiceLabel(v, idx))}</option>`;
        })
        .join('')}</optgroup>`
    : '';

  el.arabicVoiceSelect.innerHTML = `<optgroup label="أصوات الذكاء الاصطناعي المدمجة (طبيعية)">${builtinHtml}</optgroup>${osHtml}`;

  if (el.arabicVoiceHint) {
    el.arabicVoiceHint.textContent =
      'تم تفعيل أصوات الذكاء الاصطناعي السعودية الطبيعية (حامد وزارية) لشرح القواعد بوضوح وبدون صوت إلكتروني آلي على جميع الأجهزة.';
  }
}

function testSelectedArabicVoice() {
  stopListening();
  stopAllPlayback();
  unlockSharedTtsAudio();
  const token = state.playbackToken;
  const arVoice = pickArabicVoice();
  if (el.testArabicVoiceBtn) el.testArabicVoiceBtn.classList.add('is-playing');
  speakUtterancePromise(
    'مرحباً، هذا صوت شرح القواعد باللغة العربية الفصحى.',
    arVoice?.lang || 'ar-SA',
    1.0,
    arVoice,
    token
  ).then(() => {
    if (el.testArabicVoiceBtn) el.testArabicVoiceBtn.classList.remove('is-playing');
  });
}

async function speakUtterancePromise(text, lang, rate, voice, token) {
  if (token !== state.playbackToken || !text) return;

  const isAr = /^ar/i.test(lang || '');
  const voiceUri = voice?.voiceURI || (isAr ? state.arabicVoiceURI || 'ai:ar_m' : '');

  try {
    let aiUrl = getNeuralTtsAudioUrlSync(text, isAr ? 'ar' : 'en', voiceUri);
    if (!aiUrl && !state.ttsManifest) {
      aiUrl = await getNeuralTtsAudioUrl(text, isAr ? 'ar' : 'en', voiceUri);
    }
    if (token !== state.playbackToken) return;
    if (aiUrl) {
      const effectiveRate = rate <= 0.8 ? rate : 1.0;
      await playSingleAudioUrl(aiUrl, effectiveRate, token);
      return;
    }
  } catch {
    // fallback إلى نطق المتصفح عند تعذر تحميل الملف
  }

  if (token !== state.playbackToken || !('speechSynthesis' in window)) return;

  await new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    u.pitch = 1.0;
    if (voice && !voice.isNeuralAi) u.voice = voice;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

async function playGrammarLesson(grammarItem, triggerBtn = null) {
  trackStudyEvent('audioPlays');
  stopListening();
  stopAllPlayback();
  unlockSharedTtsAudio();

  const token = state.playbackToken;
  if (triggerBtn) triggerBtn.classList.add('is-playing');

  const enLang = state.accent === 'uk' ? 'en-GB' : 'en-US';
  const enVoice = pickEnglishVoice(state.accent);
  const arVoice = pickArabicVoice();

  // 1) نطق عنوان القاعدة بالإنجليزية بصوت ذكاء اصطناعي طبيعي
  await speakUtterancePromise(cleanEnglishForSpeech(grammarItem.titleEn), enLang, 1.0, enVoice, token);
  if (token !== state.playbackToken) return;
  await waitMs(340);

  // 2) قراءة الشرح بالعربية السعودية الفصحى بصوت طبيعي (حامد أو زارية)
  if (grammarItem.explanationAr) {
    await speakUtterancePromise(
      cleanArabicForSpeech(grammarItem.explanationAr),
      arVoice?.lang || 'ar-SA',
      1.0,
      arVoice,
      token
    );
    if (token !== state.playbackToken) return;
    await waitMs(300);
  }

  // 3) قراءة الأمثلة الإنجليزية بصوت طبيعي واضح
  for (const ex of grammarItem.examples || []) {
    if (token !== state.playbackToken) break;
    await speakUtterancePromise(cleanEnglishForSpeech(ex.en), enLang, 1.0, enVoice, token);
    if (token !== state.playbackToken) break;
    await waitMs(260);
  }

  if (triggerBtn) triggerBtn.classList.remove('is-playing');
}

function renderGrammarList() {
  const unit = getCurrentUnit();
  if (!unit) return;
  populateArabicVoiceSelect();

  if (el.grammarBookAudioBox) {
    const grammarTracks = getUnitAudioTracks(unit, ['pair_work', 'listening']);
    el.grammarBookAudioBox.innerHTML = renderBookAudioSectionHtml(
      grammarTracks,
      '🎧 الصوتيات الأصلية للكتاب — التطبيق والاستماع للقواعد',
      'استمع للتطبيق الثنائي (Pair Work) والاستماع الرسمي للوحدة مباشرة'
    );
    bindBookAudioPlayers(el.grammarBookAudioBox);
  }

  const grammarItems = unit.grammar || [];

  if (!grammarItems.length) {
    el.grammarList.innerHTML = `
      <div class="empty-template-card">
        <h3>هيكل القواعد جاهز لـ ${escapeHtml(unit.number)}</h3>
        <p>أضف قواعد الوحدة وأرقام الصفحات في مصفوفة <code>grammar</code> داخل ملف <code>units_data.json</code> وستظهر هنا تلقائياً.</p>
      </div>
    `;
    return;
  }

  el.grammarList.innerHTML = grammarItems
    .map((g, gIdx) => {
      const kws = g.highlightKeywords || [];
      const examplesHtml = (g.examples || [])
        .map(
          (ex, idx) => `
            <div class="grammar-example-row">
              <div class="grammar-example-text">
                <p class="example-en ltr" dir="ltr">${highlightGrammarKeywordsEn(ex.en, kws)}</p>
                <p class="example-ar">${escapeHtml(ex.ar)}</p>
              </div>
              <button
                type="button"
                class="icon-btn"
                data-speak-text="${escapeHtml(ex.en)}"
                aria-label="استماع للمثال رقم ${idx + 1}"
                title="استماع للمثال"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                </svg>
              </button>
            </div>
          `
        )
        .join('');

      return `
        <article class="grammar-card">
          <div class="grammar-head">
            <div class="grammar-title-col">
              <h3 class="grammar-title-ar">${escapeHtml(g.titleAr)}</h3>
              <div class="grammar-title-en-row">
                <p class="grammar-title-en ltr" dir="ltr">${escapeHtml(g.titleEn)}</p>
                <button
                  type="button"
                  class="icon-btn rule-speak-btn"
                  data-speak-rule-title="${gIdx}"
                  aria-label="استماع لنطق عنوان القاعدة بالإنجليزية"
                  title="استماع لعنوان القاعدة"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                  </svg>
                </button>
              </div>
            </div>
            <div class="grammar-page-bar">
              <span class="page-chip">صفحة الكتاب: ص ${escapeHtml(g.bookPage)}</span>
              <button type="button" class="btn btn-secondary btn-sm" data-open-book-page="${escapeHtml(g.bookPage)}">
                فتح الكتاب (PDF)
              </button>
            </div>
          </div>

          ${g.formula ? `<div class="grammar-formula ltr" dir="ltr">${highlightGrammarKeywordsEn(g.formula, kws)}</div>` : ''}

          <div class="grammar-explain-head">
            <span class="grammar-explain-label">شرح القاعدة</span>
            <button type="button" class="btn btn-outline btn-sm" data-play-grammar-lesson="${gIdx}">
              ${uiIcon('volume')}
              <span>استماع للقاعدة والشرح</span>
            </button>
          </div>
          <p class="grammar-explanation">${highlightGrammarExplanationAr(g.explanationAr)}</p>

          <div class="grammar-examples">${examplesHtml}</div>
        </article>
      `;
    })
    .join('');

  el.grammarList.querySelectorAll('[data-open-book-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openBookAtPage(btn.dataset.openBookPage);
    });
  });

  el.grammarList.querySelectorAll('[data-speak-rule-title]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = grammarItems[Number(btn.dataset.speakRuleTitle)];
      if (!g) return;
      if (btn.classList.contains('is-playing')) {
        stopAllPlayback();
        return;
      }
      stopListening();
      stopAllPlayback();
      speakWithTTS(cleanEnglishForSpeech(g.titleEn), 0.9, btn);
    });
  });

  el.grammarList.querySelectorAll('[data-play-grammar-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = grammarItems[Number(btn.dataset.playGrammarLesson)];
      if (!g) return;
      if (btn.classList.contains('is-playing')) {
        stopAllPlayback();
        return;
      }
      playGrammarLesson(g, btn);
    });
  });

  el.grammarList.querySelectorAll('[data-speak-text]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopListening();
      stopAllPlayback();
      speakWithTTS(btn.dataset.speakText, 0.94, btn);
    });
  });
}

/* ==========================================================================
   ب-2) قسم المحادثة التفاعلي وفيديوهات الناطقين الأصليين
   ========================================================================== */

function pickDialogueVoices(accent = state.accent) {
  if (!('speechSynthesis' in window)) {
    return [
      { voice: null, pitch: 1.05 },
      { voice: null, pitch: 0.85 }
    ];
  }
  const voices = (window.speechSynthesis.getVoices() || [])
    .filter((v) => /^en/i.test(v.lang))
    .map((v) => ({ v, score: scoreEnglishVoice(v, accent) }))
    .filter((x) => x.score > -50)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.v);

  if (!voices.length) {
    return [
      { voice: null, pitch: 1.06 },
      { voice: null, pitch: 0.84 }
    ];
  }

  const isMaleName = (name) =>
    /\b(male|guy|ryan|daniel|alex|david|mark|george|andrew|brian|christopher|eric|roger|steffan|oliver|thomas|aaron|fred|gordon|rishi)\b/i.test(
      name || ''
    );
  const isFemaleName = (name) =>
    /\b(female|jenny|aria|sonia|samantha|ava|zoe|allison|karen|moira|serena|kate|libby|maisie|michelle|emma|ana|victoria|tessa|fiona|susan|zira)\b/i.test(
      name || ''
    );

  const first = voices[0];
  let second = null;

  if (isFemaleName(first.name)) {
    second = voices.find((v) => v.name !== first.name && isMaleName(v.name));
  } else if (isMaleName(first.name)) {
    second = voices.find((v) => v.name !== first.name && isFemaleName(v.name));
  }
  if (!second) {
    second = voices.find((v) => v.name !== first.name) || first;
  }

  const sameVoice = second.name === first.name;
  return [
    { voice: first, pitch: sameVoice ? 1.08 : 1.02 },
    { voice: second, pitch: sameVoice ? 0.82 : 0.94 }
  ];
}

function getEffectiveSpeechRate(speedChoice) {
  if (speedChoice <= 0.6) return 0.56; // بطيء جداً للتدريب والـ Shadowing
  if (speedChoice <= 0.75) return 0.74; // بطيء وواضح
  return 0.95; // سرعة طبيعية
}

function speakDialogueLine(text, speakerSlot, speedChoice, token, triggerBtn = null) {
  return new Promise((resolve) => {
    if (token !== state.playbackToken || !('speechSynthesis' in window)) {
      resolve();
      return;
    }
    const pair = pickDialogueVoices(state.accent);
    const chosen = pair[speakerSlot % 2] || pair[0];

    const u = new SpeechSynthesisUtterance(text);
    u.lang = chosen.voice?.lang || (state.accent === 'uk' ? 'en-GB' : 'en-US');
    u.rate = getEffectiveSpeechRate(speedChoice);
    u.pitch = chosen.pitch;
    if (chosen.voice) u.voice = chosen.voice;

    if (triggerBtn) triggerBtn.classList.add('is-playing');
    u.onend = () => {
      if (triggerBtn) triggerBtn.classList.remove('is-playing');
      resolve();
    };
    u.onerror = () => {
      if (triggerBtn) triggerBtn.classList.remove('is-playing');
      resolve();
    };
    window.speechSynthesis.speak(u);
  });
}

function waitMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function playDialogueSequence(lines, speakers, speedChoice = state.dialogueRate) {
  stopListening();
  stopAllPlayback();
  const token = state.playbackToken;

  for (let i = 0; i < lines.length; i += 1) {
    if (token !== state.playbackToken) break;
    document.querySelectorAll('.dialogue-line.is-active').forEach((elLine) => elLine.classList.remove('is-active'));
    const lineEl = document.getElementById(`dialogueLine_${i}`);
    if (lineEl) {
      lineEl.classList.add('is-active');
      lineEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    const speakerSlot = speakers.indexOf(lines[i].speaker) % 2;
    await speakDialogueLine(lines[i].en, speakerSlot, speedChoice, token);
    if (token !== state.playbackToken) break;
    await waitMs(speedChoice <= 0.6 ? 520 : 340);
  }

  document.querySelectorAll('.dialogue-line.is-active').forEach((elLine) => elLine.classList.remove('is-active'));
}

function formatClockSec(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function openImageLightbox(src, caption = '') {
  const lb = document.getElementById('imageLightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!lb || !img) return;
  img.src = src;
  img.alt = caption || 'صورة من كتاب Super Goal 2';
  if (cap) cap.textContent = caption || '';
  lb.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeImageLightbox() {
  const lb = document.getElementById('imageLightbox');
  const img = document.getElementById('lightboxImg');
  if (!lb) return;
  lb.classList.add('hidden');
  if (img) img.src = '';
  document.body.style.overflow = '';
}

function scoreSentenceMatch(targetText, heardText) {
  const clean = (t) =>
    String(t || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  const targetWords = clean(targetText).split(' ').filter((w) => w.length > 1);
  const heardWords = new Set(clean(heardText).split(' ').filter(Boolean));
  if (!targetWords.length) return 0;
  let hits = 0;
  for (const w of targetWords) {
    if (heardWords.has(w)) hits += 1;
  }
  return Math.round((hits / targetWords.length) * 100);
}

function startSyncLineMicPractice(lineKey, targetText, feedbackContainerEl, micBtnEl) {
  if (!SpeechRecognitionAPI) {
    showToast('متصفحك لا يدعم التعرف على الصوت. استخدم Google Chrome أو Safari.');
    return;
  }
  if (state.activeLineMicKey === lineKey) {
    if (state.activeRecognition && state.activeRecognition._hasInterimSpeech) {
      try {
        state.activeRecognition.stop();
        return;
      } catch {
        // fallback to cancel
      }
    }
    stopListening();
    if (micBtnEl) micBtnEl.classList.remove('is-active-tool');
    if (feedbackContainerEl) feedbackContainerEl.innerHTML = '';
    return;
  }

  stopListening();
  stopAllPlayback();

  const sessionId = ++state.micSessionId;
  const recognition = new SpeechRecognitionAPI();
  recognition.lang = state.accent === 'uk' ? 'en-GB' : 'en-US';
  recognition.interimResults = true;
  recognition.maxAlternatives = 5;
  recognition.continuous = false;

  let settled = false;
  let interimAlts = [];

  const clearWatchdog = () => {
    if (state.micWatchdogTimer) {
      clearTimeout(state.micWatchdogTimer);
      state.micWatchdogTimer = null;
    }
  };

  const finalizeLineMic = (alts) => {
    if (settled || sessionId !== state.micSessionId) return;
    settled = true;
    clearWatchdog();

    const cleaned = Array.from(
      new Set(
        (alts || [])
          .map((t) => String(t || '').trim())
          .filter(Boolean)
      )
    );

    if (state.activeRecognition === recognition) state.activeRecognition = null;
    if (state.activeLineMicKey === lineKey) state.activeLineMicKey = null;
    if (micBtnEl) micBtnEl.classList.remove('is-active-tool');

    if (!cleaned.length) {
      if (feedbackContainerEl) {
        feedbackContainerEl.innerHTML = `<div class="sync-line-mic-feedback mismatch">لم يُلتقط صوت واضح. انتظر ظهور «الميكروفون مفتوح الآن» ثم اقرأ الجملة بصوت واضح.</div>`;
      }
      return;
    }

    let bestHeard = cleaned[0];
    let bestScore = -1;
    for (const a of cleaned) {
      const sc = scoreSentenceMatch(targetText, a);
      if (sc > bestScore) {
        bestScore = sc;
        bestHeard = a;
      }
    }
    bestScore = Math.max(0, bestScore);

    if (feedbackContainerEl) {
      if (bestScore >= 65) {
        feedbackContainerEl.innerHTML = `
          <div class="sync-line-mic-feedback correct">
            ✓ رائع! تطابق نطقك بنسبة ${bestScore}% — سمعت: <span class="ltr" dir="ltr">"${escapeHtml(bestHeard)}"</span>
          </div>
        `;
      } else {
        feedbackContainerEl.innerHTML = `
          <div class="sync-line-mic-feedback mismatch">
            محاولة جيدة (${bestScore}%) — ما سمعه الميكروفون: <span class="ltr" dir="ltr">"${escapeHtml(bestHeard || '—')}"</span>. اضغط على زر الاستماع ثم حاول مجدداً!
          </div>
        `;
      }
    }
  };

  state.activeRecognition = recognition;
  state.activeLineMicKey = lineKey;
  if (micBtnEl) micBtnEl.classList.add('is-active-tool');
  if (feedbackContainerEl) {
    feedbackContainerEl.innerHTML = `<div class="sync-line-mic-feedback listening">🎙️ جاري فتح الميكروفون... انتظر لحظة.</div>`;
  }

  const markLineMicReady = () => {
    if (settled || sessionId !== state.micSessionId) return;
    if (feedbackContainerEl) {
      feedbackContainerEl.innerHTML = `<div class="sync-line-mic-feedback listening">🎙️ الميكروفون مفتوح الآن — اقرأ الجملة بصوت واضح!</div>`;
    }
  };

  recognition.onstart = markLineMicReady;
  recognition.onaudiostart = markLineMicReady;

  recognition.onspeechstart = () => {
    if (settled || sessionId !== state.micSessionId) return;
    if (feedbackContainerEl) {
      feedbackContainerEl.innerHTML = `<div class="sync-line-mic-feedback listening">🎙️ أسمع صوتك الآن... أكمل قراءة الجملة.</div>`;
    }
  };

  recognition.onresult = (event) => {
    if (settled || sessionId !== state.micSessionId) return;
    const finalAlts = [];
    const currentInterim = [];
    let hasFinal = false;

    for (let i = 0; i < (event.results?.length || 0); i += 1) {
      const list = event.results[i];
      if (!list) continue;
      for (let j = 0; j < list.length; j += 1) {
        const t = (list[j]?.transcript || '').trim();
        if (!t) continue;
        if (list.isFinal) {
          hasFinal = true;
          finalAlts.push(t);
        } else {
          currentInterim.push(t);
        }
      }
    }

    if (currentInterim.length) {
      interimAlts = [...currentInterim, ...interimAlts].slice(0, 12);
      recognition._hasInterimSpeech = true;
      if (feedbackContainerEl) {
        feedbackContainerEl.innerHTML = `<div class="sync-line-mic-feedback listening">🎙️ أسمعك: <span class="ltr" dir="ltr">"${escapeHtml(currentInterim[0])}"</span></div>`;
      }
    }

    if (hasFinal && finalAlts.length) {
      finalizeLineMic([...finalAlts, ...interimAlts]);
    }
  };

  recognition.onerror = (event) => {
    if (settled || sessionId !== state.micSessionId) return;
    if ((event.error === 'no-speech' || event.error === 'aborted') && interimAlts.length) {
      finalizeLineMic(interimAlts);
      return;
    }

    settled = true;
    clearWatchdog();
    if (state.activeRecognition === recognition) state.activeRecognition = null;
    if (state.activeLineMicKey === lineKey) state.activeLineMicKey = null;
    if (micBtnEl) micBtnEl.classList.remove('is-active-tool');

    let msg = 'تعذر التقاط الصوت. حاول مرة أخرى.';
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      msg = 'تم رفض إذن الميكروفون. فعّل الإذن من إعدادات المتصفح.';
    } else if (event.error === 'no-speech') {
      msg = 'لم يُسمع صوت واضح. انتظر ظهور «الميكروفون مفتوح الآن» وجرّب مجدداً.';
    } else if (event.error === 'network') {
      msg = 'يتطلب التعرف على النطق اتصالاً بالإنترنت في هذا المتصفح.';
    }
    if (feedbackContainerEl) {
      feedbackContainerEl.innerHTML = `<div class="sync-line-mic-feedback mismatch">${escapeHtml(msg)}</div>`;
    }
  };

  recognition.onend = () => {
    if (settled || sessionId !== state.micSessionId) return;
    if (interimAlts.length) {
      finalizeLineMic(interimAlts);
      return;
    }
    settled = true;
    clearWatchdog();
    if (state.activeRecognition === recognition) state.activeRecognition = null;
    if (state.activeLineMicKey === lineKey) state.activeLineMicKey = null;
    if (micBtnEl) micBtnEl.classList.remove('is-active-tool');
    if (feedbackContainerEl) {
      feedbackContainerEl.innerHTML = `<div class="sync-line-mic-feedback mismatch">انتهى وقت الاستماع دون التقاط صوت واضح. اضغط الميكروفون وحاول مجدداً.</div>`;
    }
  };

  state.micWatchdogTimer = setTimeout(() => {
    if (!settled && sessionId === state.micSessionId) {
      try {
        recognition.stop();
      } catch {
        finalizeLineMic(interimAlts);
      }
    }
  }, 12000);

  try {
    recognition.start();
  } catch {
    settled = true;
    clearWatchdog();
    if (state.activeRecognition === recognition) state.activeRecognition = null;
    if (state.activeLineMicKey === lineKey) state.activeLineMicKey = null;
    if (micBtnEl) micBtnEl.classList.remove('is-active-tool');
  }
}

function renderSyncAudioBarHtml({ titleAr, titleEn, bookPage, audioUrl, audioCdCode, audioDuration, showRoleplay, hasSections = false }) {
  if (hasSections) {
    return `
      <div class="sync-audio-bar is-section-mode" data-sync-audio-bar>
        <div class="sync-audio-top">
          <div class="sync-audio-heading">
            <h3>${escapeHtml(titleAr)}</h3>
            <p class="ltr" dir="ltr">${escapeHtml(titleEn)}${audioCdCode ? ` • ${escapeHtml(audioCdCode)}` : ''}</p>
          </div>
          ${
            bookPage
              ? `<button type="button" class="btn btn-secondary btn-sm" data-sync-open-page="${escapeHtml(bookPage)}">${uiIcon('book')}<span>ص ${escapeHtml(bookPage)}</span></button>`
              : ''
          }
        </div>

        <div class="sync-section-mode-row">
          <div class="dialogue-speed-bar" role="group" aria-label="سرعة الصوت">
            <button type="button" class="speed-pill${state.dialogueRate === 1 ? ' active' : ''}" data-sync-speed="1">1.0x</button>
            <button type="button" class="speed-pill${state.dialogueRate === 0.75 ? ' active' : ''}" data-sync-speed="0.75">0.75x</button>
            <button type="button" class="speed-pill${state.dialogueRate === 0.6 ? ' active' : ''}" data-sync-speed="0.6">0.6x</button>
          </div>
          <button type="button" class="sync-full-track-btn" id="syncFullTrackBtn" title="تشغيل التسجيل الصوتي للدرس كاملاً دون توقف">
            ${uiIcon('play')}<span>تشغيل الدرس كاملاً${audioDuration ? ` (${escapeHtml(audioDuration)})` : ''}</span>
          </button>
        </div>

        <audio
          id="syncReaderAudio"
          class="book-audio-player sync-audio-element is-custom-player"
          preload="metadata"
          src="${escapeHtml(audioUrl)}"
        ></audio>

        <div class="sync-full-track-panel hidden" id="syncFullTrackPanel">
          <div class="sync-custom-progress-row">
            <div class="sync-custom-track" id="syncCustomTrack" dir="ltr" role="slider" aria-label="شريط تقدم التسجيل الكامل" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <div class="sync-custom-fill" id="syncCustomFill"></div>
            </div>
            <span class="sync-custom-time ltr" dir="ltr" id="syncCustomTime">0:00${audioDuration ? ` / ${escapeHtml(audioDuration)}` : ''}</span>
          </div>
          <span class="sync-now-status" id="syncNowStatus">
            <span class="sync-now-dot" aria-hidden="true"></span>
            <span id="syncNowText">تشغيل الدرس كاملاً</span>
          </span>
        </div>

        <div class="sync-study-toggles">
          <button type="button" class="sync-toggle-pill${!state.showArabicInSync ? ' active' : ''}" id="toggleArabicSyncBtn" aria-pressed="${!state.showArabicInSync}">
            ${uiIcon(state.showArabicInSync ? 'eyeOff' : 'eye')}
            <span>${state.showArabicInSync ? 'إخفاء الترجمة' : 'إظهار الترجمة'}</span>
          </button>
          <button type="button" class="sync-toggle-pill${state.autoScrollSync ? ' active' : ''}" id="toggleAutoScrollBtn">
            ${uiIcon('scroll')}
            <span>تتبع تلقائي: ${state.autoScrollSync ? 'مفعّل' : 'متوقف'}</span>
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="sync-audio-bar" data-sync-audio-bar>
      <div class="sync-audio-top">
        <div class="sync-audio-heading">
          <h3>${escapeHtml(titleAr)}</h3>
          <p class="ltr" dir="ltr">${escapeHtml(titleEn)}${audioCdCode ? ` • ${escapeHtml(audioCdCode)}` : ''}${audioDuration ? ` (${escapeHtml(audioDuration)})` : ''}</p>
        </div>
        ${
          bookPage
            ? `<button type="button" class="btn btn-secondary btn-sm" data-sync-open-page="${escapeHtml(bookPage)}">${uiIcon('book')}<span>ص ${escapeHtml(bookPage)}</span></button>`
            : ''
        }
      </div>

      <div class="sync-audio-controls-row">
        <button type="button" class="btn btn-primary sync-main-play-btn" id="syncMainPlayBtn">${uiIcon('play')}<span>تشغيل مع التحديد</span></button>
        <div class="dialogue-speed-bar" role="group" aria-label="سرعة الصوت">
          <button type="button" class="speed-pill${state.dialogueRate === 1 ? ' active' : ''}" data-sync-speed="1">1.0x</button>
          <button type="button" class="speed-pill${state.dialogueRate === 0.75 ? ' active' : ''}" data-sync-speed="0.75">0.75x</button>
          <button type="button" class="speed-pill${state.dialogueRate === 0.6 ? ' active' : ''}" data-sync-speed="0.6">0.6x</button>
        </div>
        <span class="sync-now-status" id="syncNowStatus">
          <span class="sync-now-dot" aria-hidden="true"></span>
          <span id="syncNowText">اضغط تشغيل أو أي جملة</span>
        </span>
      </div>

      <audio
        id="syncReaderAudio"
        class="book-audio-player sync-audio-element is-custom-player"
        preload="metadata"
        src="${escapeHtml(audioUrl)}"
      ></audio>

      <div class="sync-custom-progress-row">
        <div class="sync-custom-track" id="syncCustomTrack" dir="ltr" role="slider" aria-label="شريط تقدم التسجيل الصوتي" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="sync-custom-fill" id="syncCustomFill"></div>
        </div>
        <span class="sync-custom-time ltr" dir="ltr" id="syncCustomTime">0:00${audioDuration ? ` / ${escapeHtml(audioDuration)}` : ''}</span>
      </div>

      <div class="sync-study-toggles">
        <button type="button" class="sync-toggle-pill${!state.showArabicInSync ? ' active' : ''}" id="toggleArabicSyncBtn" aria-pressed="${!state.showArabicInSync}">
          ${uiIcon(state.showArabicInSync ? 'eyeOff' : 'eye')}
          <span>${state.showArabicInSync ? 'إخفاء الترجمة' : 'إظهار الترجمة'}</span>
        </button>
        <button type="button" class="sync-toggle-pill${state.autoScrollSync ? ' active' : ''}" id="toggleAutoScrollBtn">
          ${uiIcon('scroll')}
          <span>تتبع تلقائي: ${state.autoScrollSync ? 'مفعّل' : 'متوقف'}</span>
        </button>
        ${
          showRoleplay
            ? `<button type="button" class="sync-toggle-pill${state.roleplayMode ? ' roleplay-on' : ''}" id="toggleRoleplayBtn">
                ${uiIcon('users')}
                <span>وضع التمثيل: ${state.roleplayMode ? 'مفعّل' : 'إيقاف'}</span>
              </button>`
            : ''
        }
      </div>
    </div>
  `;
}

function renderQaRevealCardHtml(titleAr, titleEn, iconName, items) {
  if (!items || !items.length) return '';
  return `
    <article class="interactive-extra-card">
      <h4 class="interactive-extra-title">
        ${uiIcon(iconName || 'check')}
        <span>${escapeHtml(titleAr)}</span>
        ${titleEn ? `<span class="ltr" dir="ltr" style="font-size:0.82rem;color:var(--ink-muted);font-weight:700;">(${escapeHtml(titleEn)})</span>` : ''}
      </h4>
      <div class="qa-reveal-list">
        ${items
          .map(
            (item, idx) => `
              <div class="qa-reveal-item">
                <button type="button" class="qa-reveal-btn" data-qa-toggle="${idx}" aria-expanded="false">
                  <span class="ltr" dir="ltr">${escapeHtml(item.q)}</span>
                  <span class="qa-reveal-pill">إظهار الإجابة</span>
                </button>
                <div class="qa-answer-box hidden" id="qaAnswer_${idx}">
                  <div class="ltr" dir="ltr">${escapeHtml(item.answerEn)}</div>
                  <div class="qa-answer-ar">${escapeHtml(item.answerAr)}</div>
                </div>
              </div>
            `
          )
          .join('')}
      </div>
    </article>
  `;
}

function resolveActiveSceneFilter(itemsLength) {
  if (!itemsLength || itemsLength < 2) return 'all';
  const raw = String(state.activeSceneFilter ?? '0');
  if (raw === 'all') return 'all';
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 0 || num >= itemsLength) return '0';
  return String(num);
}

function renderScenePickerHtml(items, titleField, labelAr = 'اختر الفقرة أو المحادثة لتعمل بصوتها المستقل:') {
  if (!items || items.length < 2) return '';
  const active = resolveActiveSceneFilter(items.length);
  const pillsHtml = items
    .map((item, idx) => {
      const title = item[titleField] || `فقرة ${idx + 1}`;
      const isAct = active === String(idx);
      return `<button type="button" class="scene-picker-pill${isAct ? ' active' : ''}" data-scene-filter="${idx}" aria-pressed="${isAct}">${idx + 1}. ${escapeHtml(title)}</button>`;
    })
    .join('');
  return `
    <div class="scene-picker-card" role="group" aria-label="اختيار فقرة مستقلة">
      <span class="scene-picker-label">${uiIcon('filter')}<span>${escapeHtml(labelAr)}</span></span>
      <div class="scene-picker-pills">
        ${pillsHtml}
        <button type="button" class="scene-picker-pill${active === 'all' ? ' active' : ''}" data-scene-filter="all" aria-pressed="${active === 'all'}">عرض الكل (${items.length})</button>
      </div>
    </div>
  `;
}

function renderSceneNavFooterHtml(sIdx, totalCount, isAllMode) {
  if (totalCount < 2) return '';
  return `
    <div class="scene-nav-footer${isAllMode ? ' hidden' : ''}" data-scene-nav-footer>
      <button type="button" class="scene-nav-btn" data-scene-step="${sIdx - 1}" ${sIdx === 0 ? 'disabled' : ''}>→ الفقرة السابقة</button>
      <span class="scene-nav-counter">فقرة ${sIdx + 1} من ${totalCount}</span>
      <button type="button" class="scene-nav-btn" data-scene-step="${sIdx + 1}" ${sIdx >= totalCount - 1 ? 'disabled' : ''}>الفقرة التالية ←</button>
    </div>
  `;
}

function renderScenePlayerStripHtml(sIdx, start, end) {
  const dur = Math.max(1, Math.round((Number(end) || 0) - (Number(start) || 0)));
  const rateLabel = state.dialogueRate === 0.6 ? '0.6x' : state.dialogueRate === 0.75 ? '0.75x' : '1.0x';
  return `
    <div class="scene-player-strip" data-scene-player="${sIdx}">
      <div class="scene-player-row">
        <button type="button" class="scene-play-btn" data-scene-play-toggle="${sIdx}">${uiIcon('play')}<span>تشغيل هذه الفقرة</span></button>
        <button type="button" class="scene-ctrl-btn" data-scene-replay="${sIdx}" title="إعادة تشغيل هذه الفقرة من البداية">${uiIcon('repeat')}<span>إعادة</span></button>
        <button type="button" class="scene-ctrl-btn ltr" dir="ltr" data-scene-speed="${sIdx}" title="تغيير سرعة الصوت">${rateLabel}</button>
        <span class="scene-time-label ltr" dir="ltr" data-scene-time="${sIdx}">0:00 / ${formatClockSec(dur)}</span>
      </div>
      <div class="scene-progress-track" dir="ltr" data-scene-track="${sIdx}" role="slider" aria-label="شريط تقدم هذه الفقرة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <div class="scene-progress-fill" data-scene-fill="${sIdx}"></div>
      </div>
    </div>
  `;
}

function renderListenDiscussViewHtml(ld) {
  const spreadsHtml =
    ld.spreadImages && ld.spreadImages.length
      ? `
        <details class="book-spread-details">
          <summary>
            <span style="display:inline-flex;align-items:center;gap:6px;">${uiIcon('image')}<span>عرض صفحتي الكتاب كاملتين (ص ${escapeHtml(ld.bookPage)})</span></span>
            <span>▾</span>
          </summary>
          <div class="book-spread-grid">
            ${ld.spreadImages
              .map(
                (img, idx) => `
                  <img
                    src="${escapeHtml(img)}"
                    alt="صفحة الكتاب ${idx + 1}"
                    class="book-spread-thumb"
                    loading="lazy"
                    data-lightbox-src="${escapeHtml(img)}"
                    data-lightbox-caption="${escapeHtml(ld.titleAr)} — صفحة ${idx + 1}"
                  />
                `
              )
              .join('')}
          </div>
        </details>
      `
      : '';

  const scenes = ld.scenes || [];
  const activeFilter = resolveActiveSceneFilter(scenes.length);
  state.activeSceneFilter = activeFilter;
  let globalLineIndex = 0;
  const scenesHtml = scenes
    .map((scene, sIdx) => {
      const isHidden = activeFilter !== 'all' && activeFilter !== String(sIdx);
      const linesHtml = (scene.lines || [])
        .map((ln, lIdx) => {
          const idx = globalLineIndex++;
          const isSecond = lIdx % 2 === 1;
          return `
            <div
              class="sync-line ${isSecond ? 'speaker-b' : 'speaker-a'}"
              data-sync-item
              data-sync-idx="${idx}"
              data-scene-idx="${sIdx}"
              data-scene-end="${scene.end}"
              data-start="${ln.start}"
              data-end="${ln.end}"
              data-en="${escapeHtml(ln.en)}"
              tabindex="0"
              role="button"
              aria-label="القفز إلى هذه الجملة وتشغيلها"
            >
              <div class="sync-line-top-bar">
                <div class="sync-line-speaker-wrap">
                  <span class="sync-speaker-tag">
                    <span class="ltr" dir="ltr">${escapeHtml(ln.speaker)}</span>
                    ${ln.speakerAr ? `<span class="sync-speaker-ar">• ${escapeHtml(ln.speakerAr)}</span>` : ''}
                  </span>
                </div>
                <div class="sync-line-right-meta">
                  <span class="sync-reading-badge">يقرأ الآن</span>
                  <span class="sync-time-chip ltr" dir="ltr">${formatClockSec(Math.max(0, ln.start - scene.start))}</span>
                  <div class="sync-line-tools">
                    <button type="button" class="sync-mini-btn" data-repeat-slice="${idx}" title="كرر هذه الجملة فقط" aria-label="كرر هذه الجملة">${uiIcon('repeat')}</button>
                    <button type="button" class="sync-mini-btn" data-mic-line="${idx}" title="جرّب نطق هذه الجملة" aria-label="جرّب نطق هذه الجملة">${uiIcon('mic')}</button>
                  </div>
                </div>
              </div>
              <p class="sync-text-en ltr" dir="ltr">${escapeHtml(ln.en)}</p>
              <p class="sync-text-ar">${escapeHtml(ln.ar)}</p>
              <div data-mic-fb-slot="${idx}"></div>
              <div class="sync-line-progress" data-line-progress></div>
            </div>
          `;
        })
        .join('');

      return `
        <article class="sync-scene-card${isHidden ? ' hidden' : ''}" data-scene-card="${sIdx}" data-scene-start="${scene.start}" data-scene-end="${scene.end}">
          <div class="sync-scene-badge-bar">
            <div class="sync-scene-title-wrap">
              <h4 class="sync-scene-title-ar">${escapeHtml(scene.titleAr)}</h4>
              <p class="sync-scene-title-en ltr" dir="ltr">${escapeHtml(scene.titleEn)}</p>
            </div>
            <span class="scene-live-pill">تعمل الآن</span>
          </div>
          ${renderScenePlayerStripHtml(sIdx, scene.start, scene.end)}
          ${
            scene.image
              ? `
                <div class="sync-scene-media-wrap">
                  <img
                    src="${escapeHtml(scene.image)}"
                    alt="${escapeHtml(scene.titleAr)}"
                    class="sync-scene-img"
                    loading="lazy"
                    data-lightbox-src="${escapeHtml(scene.image)}"
                    data-lightbox-caption="${escapeHtml(scene.titleAr)}"
                  />
                  <span class="conv-zoom-hint">${uiIcon('zoom')}<span>اضغط للتكبير</span></span>
                </div>
              `
              : ''
          }
          <div class="sync-lines-stack">${linesHtml}</div>
          ${renderSceneNavFooterHtml(sIdx, scenes.length, activeFilter === 'all')}
        </article>
      `;
    })
    .join('');

  return `
    ${renderSyncAudioBarHtml({
      titleAr: ld.titleAr,
      titleEn: ld.titleEn,
      bookPage: ld.bookPage,
      audioUrl: ld.audioUrl,
      audioCdCode: ld.audioCdCode,
      audioDuration: ld.audioDuration,
      showRoleplay: false,
      hasSections: scenes.length > 1
    })}
    ${renderScenePickerHtml(scenes, 'titleAr', 'اختر الفقرة أو المحادثة لتعمل بصوتها المستقل:')}
    ${ld.introAr ? `<p class="grammar-explanation sync-intro-ar" style="margin:0;">${escapeBiDiHtml(ld.introAr)}</p>` : ''}
    ${spreadsHtml}
    <div class="sync-scenes-list">${scenesHtml}</div>
    ${renderQaRevealCardHtml('تحقق سريع من الفهم — اضغط لإظهار الإجابة', 'Quick Check', 'check', ld.quickCheck)}
  `;
}

function renderConversationViewHtml(unit, conv) {
  const dialogue = conv.dialogue || [];
  const avatars = conv.avatars || {};
  const speakers = [...new Set(dialogue.map((d) => d.speaker))];
  const speakerArMap = {};
  dialogue.forEach((d) => {
    if (!speakerArMap[d.speaker] && d.speakerAr) speakerArMap[d.speaker] = d.speakerAr;
  });

  const heroCardHtml = `
    <article class="conv-hero-card">
      ${
        conv.sceneImage
          ? `
            <div class="conv-hero-img-wrap">
              <img
                src="${escapeHtml(conv.sceneImage)}"
                alt="${escapeHtml(conv.titleAr)}"
                class="conv-hero-img"
                data-lightbox-src="${escapeHtml(conv.sceneImage)}"
                data-lightbox-caption="${escapeHtml(conv.titleAr)}"
              />
              <span class="conv-zoom-hint">${uiIcon('zoom')}<span>تكبير مشهد المحادثة</span></span>
            </div>
          `
          : ''
      }
      <div class="conv-speakers-strip">
        ${speakers
          .map((sp, sIdx) => {
            const av = avatars[sp] || '';
            const isB = sIdx === 1;
            return `
              <div class="conv-speaker-pill${isB ? ' speaker-b' : ''}" data-speaker-badge="${escapeHtml(sp)}">
                ${av ? `<img src="${escapeHtml(av)}" alt="${escapeHtml(sp)}" class="conv-speaker-avatar-sm" />` : ''}
                <div class="conv-speaker-meta">
                  <strong class="ltr" dir="ltr">${escapeHtml(sp)}</strong>
                  <span>${escapeHtml(speakerArMap[sp] || (isB ? 'المتحدث 2' : 'المتحدث 1'))}</span>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </article>
  `;

  const linesHtml = dialogue
    .map((ln, idx) => {
      const slot = speakers.indexOf(ln.speaker) % 2;
      const isSecond = slot === 1;
      const av = avatars[ln.speaker] || '';
      return `
        <div
          class="sync-line ${isSecond ? 'speaker-b' : 'speaker-a'}"
          data-sync-item
          data-sync-idx="${idx}"
          data-speaker-name="${escapeHtml(ln.speaker)}"
          data-start="${ln.start}"
          data-end="${ln.end}"
          data-en="${escapeHtml(ln.en)}"
          tabindex="0"
          role="button"
          aria-label="القفز إلى هذه الجملة"
        >
          <div class="sync-line-top-bar">
            <div class="sync-line-speaker-wrap">
              ${av ? `<img src="${escapeHtml(av)}" alt="${escapeHtml(ln.speaker)}" class="sync-line-avatar" loading="lazy" />` : ''}
              <span class="sync-speaker-tag">
                <span class="ltr" dir="ltr">${escapeHtml(ln.speaker)}</span>
                ${ln.speakerAr ? `<span class="sync-speaker-ar">• ${escapeHtml(ln.speakerAr)}</span>` : ''}
              </span>
            </div>
            <div class="sync-line-right-meta">
              <span class="sync-reading-badge">يتحدث الآن</span>
              <span class="sync-time-chip ltr" dir="ltr">${formatClockSec(ln.start)}</span>
              <div class="sync-line-tools">
                <button type="button" class="sync-mini-btn" data-repeat-slice="${idx}" title="كرر هذه الجملة فقط" aria-label="كرر هذه الجملة">${uiIcon('repeat')}</button>
                <button type="button" class="sync-mini-btn" data-mic-line="${idx}" title="جرّب نطق هذه الجملة" aria-label="جرّب نطق هذه الجملة">${uiIcon('mic')}</button>
              </div>
            </div>
          </div>
          ${isSecond ? `<span class="roleplay-mask-hint">دورك في التمثيل — انطقها ثم اضغط للإظهار</span>` : ''}
          <p class="sync-text-en ltr" dir="ltr">${escapeHtml(ln.en)}</p>
          <p class="sync-text-ar">${escapeHtml(ln.ar)}</p>
          <div data-mic-fb-slot="${idx}"></div>
          <div class="sync-line-progress" data-line-progress></div>
        </div>
      `;
    })
    .join('');

  let yourEndingHtml = '';
  if (conv.yourEnding && conv.yourEnding.options?.length) {
    const pickedNum = state.pickedEndings[unit.id] || 0;
    yourEndingHtml = `
      <article class="interactive-extra-card">
        <h4 class="interactive-extra-title">
          ${uiIcon('check')}
          <span>اختر النهاية</span>
          <span class="ltr" dir="ltr" style="font-size:0.82rem;color:var(--ink-muted);font-weight:700;">(Your Ending)</span>
        </h4>
        <p class="grammar-explanation" style="margin:0;">
          <strong class="ltr" dir="ltr" style="display:block;color:var(--ink-primary);text-align:left;">${escapeHtml(conv.yourEnding.promptEn)}</strong>
          <span class="sync-ending-prompt-ar">${escapeHtml(conv.yourEnding.promptAr)}</span>
        </p>
        <div class="ending-options-list">
          ${conv.yourEnding.options
            .map(
              (opt, oIdx) => `
                <div
                  class="ending-option-card${pickedNum === opt.num ? ' is-picked' : ''}"
                  data-sync-item
                  data-sync-idx="end_${oIdx}"
                  data-start="${opt.start}"
                  data-end="${opt.end}"
                  data-pick-ending="${opt.num}"
                  role="button"
                  tabindex="0"
                >
                  <span class="ending-num-badge">${opt.num}</span>
                  <div style="flex:1;min-width:0;">
                    <p class="sync-text-en ltr" dir="ltr" style="font-size:0.94rem;">${escapeHtml(opt.en)}</p>
                    <p class="sync-text-ar" style="font-size:0.84rem;border-top:none;padding-top:2px;">${escapeHtml(opt.ar)}</p>
                  </div>
                  <span class="qa-reveal-pill">${pickedNum === opt.num ? '✓ اختيارك' : 'استمع'}</span>
                  <div class="sync-line-progress" data-line-progress></div>
                </div>
              `
            )
            .join('')}
        </div>
      </article>
    `;
  }

  const realTalkHtml =
    conv.realTalk && conv.realTalk.length
      ? `
        <article class="interactive-extra-card">
          <h4 class="interactive-extra-title">
            ${uiIcon('message')}
            <span>تعبيرات شائعة في المحادثة</span>
            <span class="ltr" dir="ltr" style="font-size:0.82rem;color:var(--ink-muted);font-weight:700;">(Real Talk)</span>
          </h4>
          <div class="realtalk-grid">
            ${conv.realTalk
              .map(
                (rt) => `
                  <div class="realtalk-item">
                    <div style="min-width:0;flex:1;">
                      <div class="realtalk-expr ltr" dir="ltr">${escapeHtml(rt.expr)}</div>
                      <p class="realtalk-meaning-en ltr" dir="ltr">${escapeHtml(rt.meaningEn)}</p>
                      <p class="realtalk-meaning-ar">${escapeHtml(rt.meaningAr)}</p>
                    </div>
                    <button type="button" class="sync-mini-btn" data-realtalk-speak="${escapeHtml(rt.expr)}" title="استماع للنطق" aria-label="استماع للتعبير">${uiIcon('volume')}</button>
                  </div>
                `
              )
              .join('')}
          </div>
        </article>
      `
      : '';

  return `
    ${renderSyncAudioBarHtml({
      titleAr: conv.titleAr,
      titleEn: conv.titleEn,
      bookPage: conv.bookPage,
      audioUrl: conv.audioUrl,
      audioCdCode: conv.audioCdCode,
      audioDuration: conv.audioDuration,
      showRoleplay: true
    })}
    ${heroCardHtml}
    <article class="dialogue-card" style="padding:12px;">
      <div class="sync-lines-stack" style="padding:0;">${linesHtml}</div>
    </article>
    ${yourEndingHtml}
    ${realTalkHtml}
    ${renderQaRevealCardHtml('أسئلة حول المحادثة — اضغط للإجابة', 'About the Conversation', 'help', conv.aboutQuestions)}
  `;
}

function renderReadingViewHtml(reading) {
  const sections = reading.sections || [];
  const activeFilter = resolveActiveSceneFilter(sections.length);
  state.activeSceneFilter = activeFilter;
  let sentIdx = 0;
  const sectionsHtml = sections
    .map((sec, sIdx) => {
      const isHidden = activeFilter !== 'all' && activeFilter !== String(sIdx);
      const hasTwo = Boolean(sec.image && sec.secondaryImage);
      const mediaHtml = sec.image
        ? `
          <div class="sync-scene-media-wrap">
            <div class="sync-scene-photo-grid${hasTwo ? ' has-two' : ''}">
              <img
                src="${escapeHtml(sec.image)}"
                alt="${escapeHtml(sec.headingAr)}"
                class="sync-scene-img"
                loading="lazy"
                data-lightbox-src="${escapeHtml(sec.image)}"
                data-lightbox-caption="${escapeHtml(sec.imageCaptionAr || sec.headingAr)}"
              />
              ${
                sec.secondaryImage
                  ? `<img
                      src="${escapeHtml(sec.secondaryImage)}"
                      alt="${escapeHtml(sec.headingAr)}"
                      class="sync-scene-img"
                      loading="lazy"
                      data-lightbox-src="${escapeHtml(sec.secondaryImage)}"
                      data-lightbox-caption="${escapeHtml(sec.imageCaptionAr || sec.headingAr)}"
                    />`
                  : ''
              }
            </div>
            <span class="conv-zoom-hint">${uiIcon('zoom')}<span>اضغط لتكبير الصورة</span></span>
          </div>
        `
        : '';

      const sentsHtml = (sec.sentences || [])
        .map((st, idxInSec) => {
          const idx = sentIdx++;
          return `
            <div
              class="sync-line speaker-a"
              data-sync-item
              data-sync-idx="${idx}"
              data-scene-idx="${sIdx}"
              data-scene-end="${sec.end}"
              data-start="${st.start}"
              data-end="${st.end}"
              data-en="${escapeHtml(st.en)}"
              tabindex="0"
              role="button"
              aria-label="القفز إلى هذه الجملة وتشغيلها"
            >
              <div class="sync-line-top-bar">
                <div class="sync-line-speaker-wrap">
                  <span class="sync-speaker-tag">جملة ${idxInSec + 1}</span>
                </div>
                <div class="sync-line-right-meta">
                  <span class="sync-reading-badge">يقرأ الآن</span>
                  <span class="sync-time-chip ltr" dir="ltr">${formatClockSec(Math.max(0, st.start - sec.start))}</span>
                  <div class="sync-line-tools">
                    <button type="button" class="sync-mini-btn" data-repeat-slice="${idx}" title="كرر هذه الجملة فقط" aria-label="كرر هذه الجملة">${uiIcon('repeat')}</button>
                    <button type="button" class="sync-mini-btn" data-mic-line="${idx}" title="جرّب قراءة الجملة" aria-label="جرّب قراءة الجملة">${uiIcon('mic')}</button>
                  </div>
                </div>
              </div>
              <p class="sync-text-en ltr" dir="ltr">${escapeHtml(st.en)}</p>
              <p class="sync-text-ar">${escapeHtml(st.ar)}</p>
              <div data-mic-fb-slot="${idx}"></div>
              <div class="sync-line-progress" data-line-progress></div>
            </div>
          `;
        })
        .join('');

      return `
        <article class="sync-scene-card${isHidden ? ' hidden' : ''}" data-scene-card="${sIdx}" data-scene-start="${sec.start}" data-scene-end="${sec.end}">
          <div class="sync-scene-badge-bar">
            <div class="sync-scene-title-wrap">
              <h4 class="sync-scene-title-ar">${escapeHtml(sec.headingAr)}</h4>
              <p class="sync-scene-title-en ltr" dir="ltr">${escapeHtml(sec.headingEn)}</p>
            </div>
            <span class="scene-live-pill">تعمل الآن</span>
          </div>
          ${renderScenePlayerStripHtml(sIdx, sec.start, sec.end)}
          ${mediaHtml}
          <div class="sync-lines-stack">${sentsHtml}</div>
          ${renderSceneNavFooterHtml(sIdx, sections.length, activeFilter === 'all')}
        </article>
      `;
    })
    .join('');

  return `
    ${renderSyncAudioBarHtml({
      titleAr: reading.titleAr,
      titleEn: reading.titleEn,
      bookPage: reading.bookPage,
      audioUrl: reading.audioUrl,
      audioCdCode: reading.audioCdCode,
      audioDuration: reading.audioDuration,
      showRoleplay: false,
      hasSections: sections.length > 1
    })}
    ${renderScenePickerHtml(sections, 'headingAr', 'اختر فقرة القراءة لتعمل بصوتها المستقل:')}
    ${
      reading.beforeReadingEn
        ? `
          <div class="before-reading-box">
            <strong>${uiIcon('bulb')}<span>قبل القراءة</span> <span class="ltr" dir="ltr" style="font-size:0.8rem;color:var(--ink-muted);">(Before Reading)</span></strong>
            <div class="ltr" dir="ltr" style="text-align:left;">${escapeHtml(reading.beforeReadingEn)}</div>
            <p class="sync-intro-ar">${escapeHtml(reading.beforeReadingAr || '')}</p>
          </div>
        `
        : ''
    }
    <div class="sync-scenes-list">${sectionsHtml}</div>
    ${renderQaRevealCardHtml('أسئلة ما بعد القراءة — اضغط لإظهار الإجابة', 'After Reading', 'help', reading.afterReading)}
  `;
}

function renderSyncFloatingDockHtml(audioDuration = '') {
  const rateLabel = state.dialogueRate === 0.6 ? '0.6x' : state.dialogueRate === 0.75 ? '0.75x' : '1.0x';
  return `
    <div class="sync-floating-dock" id="syncFloatingDock" role="region" aria-label="التحكم السريع بالصوت">
      <button type="button" class="sync-float-play-btn" id="syncFloatPlayBtn">${uiIcon('play')}<span>تشغيل</span></button>
      <div class="sync-float-meta">
        <span class="sync-float-dot" aria-hidden="true"></span>
        <span class="sync-float-time ltr" dir="ltr" id="syncFloatTime">0:00${audioDuration ? ` / ${escapeHtml(audioDuration)}` : ''}</span>
      </div>
      <div class="sync-float-actions">
        <button type="button" class="sync-float-mini-btn" id="syncFloatBackBtn" title="رجوع 5 ثوانٍ" aria-label="رجوع 5 ثوانٍ">${uiIcon('rewind')}<span>5ث</span></button>
        <button type="button" class="sync-float-mini-btn ltr" dir="ltr" id="syncFloatSpeedBtn" title="تغيير سرعة الصوت" aria-label="تغيير سرعة الصوت">${rateLabel}</button>
      </div>
    </div>
  `;
}

function bindInteractiveSyncReader(container, unit) {
  if (state.syncDockObserver) {
    try {
      state.syncDockObserver.disconnect();
    } catch {
      // ignore
    }
    state.syncDockObserver = null;
  }

  const shell = container.querySelector('.sync-reader-shell');
  const audioBar = container.querySelector('[data-sync-audio-bar]');
  const audioEl = container.querySelector('#syncReaderAudio');
  const mainPlayBtn = container.querySelector('#syncMainPlayBtn');
  const fullTrackBtn = container.querySelector('#syncFullTrackBtn');
  const fullTrackPanel = container.querySelector('#syncFullTrackPanel');
  const fullTrackDefaultHtml = fullTrackBtn ? fullTrackBtn.innerHTML : '';
  const customTrack = container.querySelector('#syncCustomTrack');
  const customFill = container.querySelector('#syncCustomFill');
  const customTime = container.querySelector('#syncCustomTime');
  const floatingDock = container.querySelector('#syncFloatingDock');
  const floatPlayBtn = container.querySelector('#syncFloatPlayBtn');
  const floatTime = container.querySelector('#syncFloatTime');
  const floatBackBtn = container.querySelector('#syncFloatBackBtn');
  const floatSpeedBtn = container.querySelector('#syncFloatSpeedBtn');
  const nowStatus = container.querySelector('#syncNowStatus');
  const nowText = container.querySelector('#syncNowText');
  const syncItems = [...container.querySelectorAll('[data-sync-item]')];
  const sceneCards = [...container.querySelectorAll('[data-scene-card]')];
  const sceneFilterBtns = [...container.querySelectorAll('[data-scene-filter]')];
  const sceneNavFooters = [...container.querySelectorAll('[data-scene-nav-footer]')];
  const speakerBadges = [...container.querySelectorAll('[data-speaker-badge]')];
  const hasMultipleScenes = sceneCards.length > 1;

  let lastHighlightedEl = null;
  state.syncSliceStopAt = null;
  state.activeSceneScope =
    state.activeSceneFilter !== 'all' && sceneCards.some((c) => c.dataset.sceneCard === String(state.activeSceneFilter))
      ? Number(state.activeSceneFilter)
      : hasMultipleScenes
        ? 0
        : null;

  const getSceneCardByIdx = (idx) => {
    if (idx === null || idx === undefined || idx === 'full') return null;
    return sceneCards.find((c) => Number(c.dataset.sceneCard) === Number(idx)) || null;
  };

  const getSceneBounds = (card) => ({
    idx: Number(card.dataset.sceneCard),
    start: Number(card.dataset.sceneStart) || 0,
    end: Number(card.dataset.sceneEnd) || 0
  });

  const getFocusedSceneCard = () => {
    if (state.activeSceneFilter === 'all' || state.activeSceneFilter === null || state.activeSceneFilter === undefined) {
      return null;
    }
    return getSceneCardByIdx(state.activeSceneFilter);
  };

  const getActiveSectionCard = () => {
    if (state.activeSceneScope === 'full') return null;
    return getSceneCardByIdx(state.activeSceneScope) || getFocusedSceneCard() || (hasMultipleScenes ? sceneCards[0] : null);
  };

  const updateScenePlayersUI = () => {
    if (!sceneCards.length) return;
    const t = audioEl ? audioEl.currentTime || 0 : 0;
    const isPlaying = Boolean(audioEl && !audioEl.paused);

    sceneCards.forEach((card) => {
      const { idx, start, end } = getSceneBounds(card);
      const dur = Math.max(1, end - start);
      const playBtn = card.querySelector(`[data-scene-play-toggle="${idx}"]`);
      const timeEl = card.querySelector(`[data-scene-time="${idx}"]`);
      const fillEl = card.querySelector(`[data-scene-fill="${idx}"]`);
      const trackEl = card.querySelector(`[data-scene-track="${idx}"]`);

      const inRange = t >= start - 0.15 && t <= end + 0.15;
      const isThisPlaying =
        isPlaying && (state.activeSceneScope === idx || (state.activeSceneScope === 'full' && inRange));
      const isPausedMidScene =
        !isPlaying && state.activeSceneScope === idx && t > start + 0.25 && t < end - 0.25;
      const showElapsed = inRange && (isPlaying || state.activeSceneScope === idx || card.classList.contains('is-active-scene'));

      if (playBtn) {
        playBtn.classList.toggle('is-playing', isThisPlaying);
        playBtn.innerHTML = isThisPlaying
          ? `${uiIcon('pause')}<span>إيقاف الفقرة</span>`
          : isPausedMidScene
            ? `${uiIcon('play')}<span>متابعة الفقرة</span>`
            : `${uiIcon('play')}<span>تشغيل هذه الفقرة</span>`;
      }

      const elapsed = showElapsed ? Math.min(dur, Math.max(0, t - start)) : 0;
      const pct = showElapsed ? Math.min(100, Math.max(0, (elapsed / dur) * 100)) : 0;
      if (timeEl) {
        timeEl.textContent = `${formatClockSec(elapsed)} / ${formatClockSec(Math.round(dur))}`;
      }
      if (fillEl) {
        fillEl.style.width = `${pct.toFixed(1)}%`;
      }
      if (trackEl) {
        trackEl.setAttribute('aria-valuenow', String(Math.round(pct)));
      }
    });
  };

  const updateFloatTimeDisplay = () => {
    if (!audioEl) return;
    const activeSec = getActiveSectionCard();
    if (activeSec) {
      const { start, end } = getSceneBounds(activeSec);
      const dur = Math.max(1, end - start);
      const t = audioEl.currentTime || 0;
      const elapsed = t >= start - 0.15 && t <= end + 0.25 ? Math.min(dur, Math.max(0, t - start)) : 0;
      const pct = Math.min(100, Math.max(0, (elapsed / dur) * 100));
      const label = `${formatClockSec(elapsed)} / ${formatClockSec(Math.round(dur))}`;
      if (floatTime) floatTime.textContent = label;
      if (!fullTrackBtn) {
        if (customTime) customTime.textContent = label;
        if (customFill) customFill.style.width = `${pct.toFixed(1)}%`;
        if (customTrack) customTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
      }
      return;
    }
    const curSec = audioEl.currentTime || 0;
    const durSec = Number.isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.duration : 0;
    const cur = formatClockSec(curSec);
    const dur = durSec ? formatClockSec(durSec) : '';
    const label = dur ? `${cur} / ${dur}` : cur;
    const pct = durSec ? Math.min(100, Math.max(0, (curSec / durSec) * 100)) : 0;
    if (floatTime) floatTime.textContent = label;
    if (customTime) customTime.textContent = label;
    if (customFill) customFill.style.width = `${pct.toFixed(1)}%`;
    if (customTrack) customTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
  };

  const syncPlayButtonsUI = (isPlaying, ended = false) => {
    const focused = getFocusedSceneCard();
    const isFullPlaying = isPlaying && state.activeSceneScope === 'full';
    if (fullTrackBtn) {
      fullTrackBtn.classList.toggle('is-playing', isFullPlaying);
      fullTrackBtn.innerHTML = isFullPlaying
        ? `${uiIcon('pause')}<span>إيقاف التشغيل الكامل</span>`
        : fullTrackDefaultHtml;
    }
    if (fullTrackPanel) {
      fullTrackPanel.classList.toggle('hidden', state.activeSceneScope !== 'full');
    }
    if (mainPlayBtn) {
      mainPlayBtn.classList.toggle('is-playing', isPlaying);
      if (focused) {
        mainPlayBtn.innerHTML = isPlaying
          ? `${uiIcon('pause')}<span>إيقاف الفقرة</span>`
          : ended
            ? `${uiIcon('play')}<span>إعادة الفقرة</span>`
            : `${uiIcon('play')}<span>تشغيل هذه الفقرة</span>`;
      } else {
        mainPlayBtn.innerHTML = isPlaying
          ? `${uiIcon('pause')}<span>إيقاف مؤقت</span>`
          : ended
            ? `${uiIcon('play')}<span>إعادة التشغيل</span>`
            : `${uiIcon('play')}<span>متابعة مع التحديد</span>`;
      }
    }
    if (floatPlayBtn) {
      floatPlayBtn.classList.toggle('is-playing', isPlaying);
      floatPlayBtn.innerHTML = isPlaying
        ? `${uiIcon('pause')}<span>إيقاف</span>`
        : ended
          ? `${uiIcon('play')}<span>إعادة</span>`
          : `${uiIcon('play')}<span>تشغيل</span>`;
    }
    if (floatingDock) {
      floatingDock.classList.toggle('is-playing', isPlaying);
    }
    if (nowStatus) nowStatus.classList.toggle('is-live', isPlaying);
    updateScenePlayersUI();
  };

  const applyRate = (rate) => {
    state.dialogueRate = rate;
    try {
      localStorage.setItem('en_review_g8_dialogue_rate_v1', String(rate));
    } catch {
      // ignore
    }
    const rateLabel = rate === 0.6 ? '0.6x' : rate === 0.75 ? '0.75x' : '1.0x';
    if (audioEl) {
      audioEl.playbackRate = rate;
      if ('preservesPitch' in audioEl) audioEl.preservesPitch = true;
      if ('webkitPreservesPitch' in audioEl) audioEl.webkitPreservesPitch = true;
    }
    container.querySelectorAll('[data-sync-speed]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.syncSpeed) === rate);
    });
    container.querySelectorAll('[data-scene-speed]').forEach((b) => {
      b.textContent = rateLabel;
    });
    if (floatSpeedBtn) {
      floatSpeedBtn.textContent = rateLabel;
    }
  };

  const clearSyncVisualHighlights = () => {
    lastHighlightedEl = null;
    syncItems.forEach((it) => {
      it.classList.remove('is-reading');
      const bar = it.querySelector('[data-line-progress]');
      if (bar) bar.style.width = '0%';
    });
    sceneCards.forEach((c) => c.classList.remove('is-active-scene'));
    speakerBadges.forEach((b) => b.classList.remove('is-speaking-speaker'));
  };

  // إظهار الزر العائم تلقائياً فور اختفاء زر التشغيل العلوي أثناء النزول في الصفحة
  const observeTarget = mainPlayBtn || audioBar;
  if (floatingDock && observeTarget && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        floatingDock.classList.toggle('is-visible', scrolledPast);
      },
      { threshold: 0.05 }
    );
    observer.observe(observeTarget);
    state.syncDockObserver = observer;
  }

  if (audioEl) {
    applyRate(state.dialogueRate);

    let pendingSeekTarget = null;
    let pendingSeekCleanup = null;

    const clearPendingSeek = () => {
      if (pendingSeekCleanup) {
        try {
          pendingSeekCleanup();
        } catch {
          // ignore
        }
        pendingSeekCleanup = null;
      }
      pendingSeekTarget = null;
    };

    const showAudioLoadError = () => {
      clearPendingSeek();
      state.syncSliceStopAt = null;
      syncPlayButtonsUI(false, false);
      if (nowText) nowText.textContent = 'تعذر تحميل الصوت';
      showToast(
        !navigator.onLine
          ? 'هذا الملف الصوتي غير محفوظ بعد بدون اتصال. افتح «أدوات وإعدادات» ← «تحميل بدون اتصال».'
          : 'تعذر تشغيل الملف الصوتي حالياً، أعد المحاولة.'
      );
    };

    const highlightByTime = (t) => {
      let activeItem = null;
      for (const item of syncItems) {
        const start = Number(item.dataset.start);
        const end = Number(item.dataset.end);
        const bar = item.querySelector('[data-line-progress]');
        if (t >= start && t < end) {
          activeItem = item;
          item.classList.add('is-reading');
          if (bar && end > start) {
            const pct = Math.min(100, Math.max(0, ((t - start) / (end - start)) * 100));
            bar.style.width = `${pct.toFixed(1)}%`;
          }
        } else {
          item.classList.remove('is-reading');
          if (bar) bar.style.width = '0%';
        }
      }

      const activeSceneIdx = activeItem?.dataset.sceneIdx;
      sceneCards.forEach((card) => {
        const sStart = Number(card.dataset.sceneStart);
        const sEnd = Number(card.dataset.sceneEnd);
        const isAct =
          (activeSceneIdx !== undefined && card.dataset.sceneCard === activeSceneIdx) ||
          (t >= sStart && t < sEnd);
        card.classList.toggle('is-active-scene', isAct);
      });

      const activeSpeaker = activeItem?.dataset.speakerName || '';
      speakerBadges.forEach((badge) => {
        badge.classList.toggle('is-speaking-speaker', Boolean(activeSpeaker) && badge.dataset.speakerBadge === activeSpeaker);
      });

      return activeItem;
    };

    const updateHighlight = () => {
      const t = audioEl.currentTime || 0;
      if (pendingSeekTarget !== null && !audioEl.seeking && Math.abs(t - pendingSeekTarget) < 1.5) {
        pendingSeekTarget = null;
      }
      updateFloatTimeDisplay();

      // إيقاف تلقائي عند انتهاء الفقرة المستقلة أو تكرار جملة واحدة (مع حماية من الإيقاف المبكر أثناء القفز للخلف)
      if (
        state.syncSliceStopAt !== null &&
        !audioEl.seeking &&
        pendingSeekTarget === null &&
        t >= state.syncSliceStopAt
      ) {
        const wasSceneScoped = state.activeSceneScope !== null;
        audioEl.pause();
        state.syncSliceStopAt = null;
        clearSyncVisualHighlights();
        syncPlayButtonsUI(false, true);
        if (nowText) {
          nowText.textContent = wasSceneScoped ? 'انتهت هذه الفقرة ✓' : 'انتهت الجملة ✓';
        }
        return;
      }

      const activeItem = highlightByTime(t);
      updateScenePlayersUI();

      if (activeItem && activeItem !== lastHighlightedEl) {
        lastHighlightedEl = activeItem;
        if (state.autoScrollSync && !audioEl.paused) {
          activeItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }

      if (nowText && !audioEl.paused) {
        const scopeCard = state.activeSceneScope !== null ? getSceneCardByIdx(state.activeSceneScope) : null;
        const displaySec = scopeCard ? Math.max(0, t - getSceneBounds(scopeCard).start) : t;
        nowText.textContent = activeItem
          ? `جاري القراءة • ${formatClockSec(displaySec)}`
          : `جاري التشغيل • ${formatClockSec(displaySec)}`;
      }
    };

    const jumpAndPlay = (startSec, stopAtSec = null, sceneScopeIdx = null) => {
      stopListening();
      stopAllPlayback(audioEl);
      clearPendingSeek();

      const targetSec = Math.max(0, Number(startSec) || 0);
      pendingSeekTarget = targetSec;
      state.syncSliceStopAt = stopAtSec;
      state.activeSceneScope = sceneScopeIdx;
      audioEl.playbackRate = state.dialogueRate;

      // تفعيل التحديد فوراً لحظة الضغط حتى قبل اكتمال تحميل الصوت
      highlightByTime(targetSec + 0.05);
      const scopeCard = sceneScopeIdx !== null ? getSceneCardByIdx(sceneScopeIdx) : null;
      const displaySec = scopeCard ? Math.max(0, targetSec - getSceneBounds(scopeCard).start) : targetSec;
      if (nowText) nowText.textContent = `جاري التشغيل • ${formatClockSec(displaySec)}`;
      updateFloatTimeDisplay();
      updateScenePlayersUI();

      const applySeek = () => {
        try {
          if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
            audioEl.currentTime = Math.min(targetSec, Math.max(0, audioEl.duration - 0.1));
          } else {
            audioEl.currentTime = targetSec;
          }
        } catch {
          // ignore
        }
        try {
          audioEl.playbackRate = state.dialogueRate;
        } catch {
          // ignore
        }
        highlightByTime(targetSec + 0.05);
        updateFloatTimeDisplay();
        updateScenePlayersUI();
      };

      const startPlay = () => {
        const p = audioEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err) => {
            if (err && err.name === 'AbortError') return;
            showAudioLoadError();
          });
        }
      };

      if (audioEl.readyState >= 1) {
        applySeek();
        startPlay();
      } else {
        // استدعاء play() مباشرة داخل نقرة المستخدم لحفظ إذن التشغيل على الجوال ثم القفز للثانية المطلوبة فور جهوزية البيانات
        const onReady = () => {
          if (pendingSeekCleanup) {
            const c = pendingSeekCleanup;
            pendingSeekCleanup = null;
            c();
          }
          applySeek();
          if (audioEl.paused) startPlay();
        };
        audioEl.addEventListener('loadedmetadata', onReady);
        audioEl.addEventListener('canplay', onReady);
        pendingSeekCleanup = () => {
          audioEl.removeEventListener('loadedmetadata', onReady);
          audioEl.removeEventListener('canplay', onReady);
        };
        startPlay();
      }
    };

    const toggleMainPlayback = () => {
      if (!audioEl.paused) {
        audioEl.pause();
        return;
      }
      // في الدروس متعددة الفقرات: لا نشغّل التسجيل الطويل إلا إذا اختاره المستخدم صراحةً
      const activeSec = getActiveSectionCard();
      if (activeSec) {
        const { idx, start, end } = getSceneBounds(activeSec);
        const t = audioEl.currentTime || 0;
        if (state.activeSceneScope === idx && t >= start && t < end - 0.15) {
          stopListening();
          stopAllPlayback(audioEl);
          clearPendingSeek();
          state.syncSliceStopAt = end;
          audioEl.playbackRate = state.dialogueRate;
          audioEl.play().catch((err) => {
            if (err && err.name === 'AbortError') return;
            showAudioLoadError();
          });
        } else {
          jumpAndPlay(start, end, idx);
        }
        return;
      }
      clearPendingSeek();
      state.syncSliceStopAt = null;
      state.activeSceneScope = hasMultipleScenes ? 'full' : null;
      stopListening();
      stopAllPlayback(audioEl);
      audioEl.playbackRate = state.dialogueRate;
      audioEl.play().catch((err) => {
        if (err && err.name === 'AbortError') return;
        showAudioLoadError();
      });
    };

    const toggleFullTrackPlayback = () => {
      if (!audioEl.paused && state.activeSceneScope === 'full') {
        audioEl.pause();
        return;
      }
      if (state.activeSceneFilter !== 'all') {
        applySceneFilter('all', false);
      }
      clearPendingSeek();
      state.syncSliceStopAt = null;
      state.activeSceneScope = 'full';
      if (fullTrackPanel) fullTrackPanel.classList.remove('hidden');
      stopListening();
      stopAllPlayback(audioEl);
      audioEl.playbackRate = state.dialogueRate;
      if (audioEl.ended || (Number.isFinite(audioEl.duration) && audioEl.duration > 0 && (audioEl.currentTime || 0) >= audioEl.duration - 0.5)) {
        try {
          audioEl.currentTime = 0;
        } catch {
          // ignore
        }
      }
      audioEl.play().catch((err) => {
        if (err && err.name === 'AbortError') return;
        showAudioLoadError();
      });
      syncPlayButtonsUI(true, false);
    };

    const cycleAudioSpeed = () => {
      const order = [1, 0.75, 0.6];
      const nextIdx = (order.indexOf(state.dialogueRate) + 1) % order.length;
      const rate = order[nextIdx];
      applyRate(rate);
      const label = rate === 0.6 ? 'بطيء جداً (0.6x)' : rate === 0.75 ? 'بطيء (0.75x)' : 'عادي (1.0x)';
      showToast(`سرعة الصوت: ${label}`);
    };

    audioEl.addEventListener('loadedmetadata', () => {
      updateFloatTimeDisplay();
      updateScenePlayersUI();
    });

    audioEl.addEventListener('play', () => {
      stopListening();
      stopAllPlayback(audioEl);
      audioEl.playbackRate = state.dialogueRate;
      syncPlayButtonsUI(true, false);
      updateHighlight();
    });

    audioEl.addEventListener('pause', () => {
      syncPlayButtonsUI(false, false);
      const scopeCard = getSceneCardByIdx(state.activeSceneScope);
      const t = audioEl.currentTime || 0;
      const displaySec = scopeCard ? Math.max(0, t - getSceneBounds(scopeCard).start) : t;
      if (nowText && !nowText.textContent.includes('✓')) {
        nowText.textContent = `متوقف • ${formatClockSec(displaySec)}`;
      }
      updateFloatTimeDisplay();
    });

    audioEl.addEventListener('ended', () => {
      clearPendingSeek();
      state.syncSliceStopAt = null;
      clearSyncVisualHighlights();
      syncPlayButtonsUI(false, true);
      if (nowText) nowText.textContent = 'انتهى التسجيل ✓';
    });

    audioEl.addEventListener('error', () => {
      showAudioLoadError();
    });

    audioEl.addEventListener('timeupdate', updateHighlight);
    audioEl.addEventListener('seeked', () => {
      pendingSeekTarget = null;
      updateHighlight();
    });

    mainPlayBtn?.addEventListener('click', toggleMainPlayback);
    floatPlayBtn?.addEventListener('click', toggleMainPlayback);
    fullTrackBtn?.addEventListener('click', toggleFullTrackPlayback);

    floatBackBtn?.addEventListener('click', () => {
      const scopeCard = getActiveSectionCard();
      const minStart = scopeCard ? getSceneBounds(scopeCard).start : 0;
      const nextTime = Math.max(minStart, (audioEl.currentTime || 0) - 5);
      pendingSeekTarget = nextTime;
      try {
        audioEl.currentTime = nextTime;
      } catch {
        // ignore
      }
      updateHighlight();
    });

    floatSpeedBtn?.addEventListener('click', cycleAudioSpeed);

    const applySceneFilter = (val, scrollToCard = false) => {
      const strVal = String(val);
      clearPendingSeek();
      state.activeSceneFilter = strVal;
      state.activeSceneScope = strVal === 'all' ? (hasMultipleScenes ? 0 : null) : Number(strVal);
      state.syncSliceStopAt = null;
      if (!audioEl.paused) audioEl.pause();

      sceneFilterBtns.forEach((p) => {
        const isAct = p.dataset.sceneFilter === strVal;
        p.classList.toggle('active', isAct);
        p.setAttribute('aria-pressed', String(isAct));
      });

      sceneCards.forEach((card) => {
        const hide = strVal !== 'all' && card.dataset.sceneCard !== strVal;
        card.classList.toggle('hidden', hide);
      });

      sceneNavFooters.forEach((ft) => {
        ft.classList.toggle('hidden', strVal === 'all');
      });

      clearSyncVisualHighlights();
      syncPlayButtonsUI(false, false);
      updateFloatTimeDisplay();

      if (nowText) {
        nowText.textContent =
          strVal === 'all' ? 'كل الفقرات معروضة — اضغط تشغيل داخل أي فقرة' : `جاهز لتشغيل الفقرة ${Number(strVal) + 1} وحدها`;
      }

      if (scrollToCard && strVal !== 'all') {
        const card = getSceneCardByIdx(strVal);
        card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    // أزرار اختيار فقرة مستقلة (قائمة الطعام وحدها / المحادثة 1 وحدها / المحادثة 2 وحدها...)
    sceneFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applySceneFilter(btn.dataset.sceneFilter, false);
      });
    });

    // أزرار التنقل أسفل الفقرة (الفقرة السابقة / الفقرة التالية)
    container.querySelectorAll('[data-scene-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetIdx = Number(btn.dataset.sceneStep);
        if (targetIdx < 0 || targetIdx >= sceneCards.length) return;
        applySceneFilter(String(targetIdx), true);
      });
    });

    // أزرار التشغيل المستقلة داخل كل فقرة ومحادثة
    container.querySelectorAll('[data-scene-play-toggle]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sIdx = Number(btn.dataset.scenePlayToggle);
        const card = getSceneCardByIdx(sIdx);
        if (!card) return;
        const { start, end } = getSceneBounds(card);
        const t = audioEl.currentTime || 0;
        const isPlayingThis =
          !audioEl.paused && (state.activeSceneScope === sIdx || (state.activeSceneScope === 'full' && t >= start - 0.15 && t < end));

        if (isPlayingThis) {
          audioEl.pause();
        } else if (state.activeSceneScope === sIdx && t >= start && t < end - 0.15) {
          stopListening();
          stopAllPlayback(audioEl);
          clearPendingSeek();
          state.syncSliceStopAt = end;
          audioEl.playbackRate = state.dialogueRate;
          audioEl.play().catch((err) => {
            if (err && err.name === 'AbortError') return;
            showAudioLoadError();
          });
        } else {
          jumpAndPlay(start, end, sIdx);
        }
      });
    });

    container.querySelectorAll('[data-scene-replay]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sIdx = Number(btn.dataset.sceneReplay);
        const card = getSceneCardByIdx(sIdx);
        if (!card) return;
        const { start, end } = getSceneBounds(card);
        jumpAndPlay(start, end, sIdx);
      });
    });

    container.querySelectorAll('[data-scene-speed]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        cycleAudioSpeed();
      });
    });

    container.querySelectorAll('[data-scene-track]').forEach((track) => {
      track.addEventListener('click', (e) => {
        e.stopPropagation();
        const sIdx = Number(track.dataset.sceneTrack);
        const card = getSceneCardByIdx(sIdx);
        if (!card) return;
        const { start, end } = getSceneBounds(card);
        const rect = track.getBoundingClientRect();
        if (!rect.width) return;
        const isRtl = getComputedStyle(track).direction === 'rtl';
        const rawRatio = isRtl ? (rect.right - e.clientX) / rect.width : (e.clientX - rect.left) / rect.width;
        const ratio = Math.min(0.98, Math.max(0, rawRatio));
        const target = start + ratio * Math.max(1, end - start);
        jumpAndPlay(target, end, sIdx);
      });
    });

    container.querySelectorAll('[data-jump-sec]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        jumpAndPlay(Number(btn.dataset.jumpSec), null, null);
      });
    });

    syncItems.forEach((item) => {
      const triggerJump = () => {
        if (state.roleplayMode && item.classList.contains('speaker-b') && !item.classList.contains('roleplay-revealed')) {
          item.classList.add('roleplay-revealed');
        }
        if (item.dataset.pickEnding) {
          const num = Number(item.dataset.pickEnding);
          state.pickedEndings[unit.id] = num;
          container.querySelectorAll('[data-pick-ending]').forEach((c) => {
            const isPicked = Number(c.dataset.pickEnding) === num;
            c.classList.toggle('is-picked', isPicked);
            const pill = c.querySelector('.qa-reveal-pill');
            if (pill) pill.textContent = isPicked ? '✓ اختيارك' : '▶ استمع';
          });
        }
        if (state.activeSceneScope === 'full') {
          jumpAndPlay(Number(item.dataset.start), null, 'full');
          return;
        }
        const hasSceneBound = item.dataset.sceneEnd !== undefined && item.dataset.sceneEnd !== '';
        const sceneEnd = hasSceneBound ? Number(item.dataset.sceneEnd) : null;
        const sceneIdx =
          hasSceneBound && item.dataset.sceneIdx !== undefined ? Number(item.dataset.sceneIdx) : null;
        jumpAndPlay(Number(item.dataset.start), sceneEnd, sceneIdx);
      };

      item.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        triggerJump();
      });
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerJump();
        }
      });
    });

    container.querySelectorAll('[data-repeat-slice]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = btn.closest('[data-sync-item]');
        if (!item) return;
        const start = Number(item.dataset.start);
        const end = Number(item.dataset.end);
        const sceneIdx = item.dataset.sceneIdx !== undefined ? Number(item.dataset.sceneIdx) : null;
        jumpAndPlay(start, end, sceneIdx);
        showToast('🔁 تكرار هذه الجملة فقط');
      });
    });

    container.querySelectorAll('[data-mic-line]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = btn.closest('[data-sync-item]');
        if (!item) return;
        const idx = btn.dataset.micLine;
        const slot = item.querySelector(`[data-mic-fb-slot="${idx}"]`);
        const key = `${unit.id}_${state.convSubTab}_${idx}`;
        startSyncLineMicPractice(key, item.dataset.en || '', slot, btn);
      });
    });

    customTrack?.addEventListener('click', (e) => {
      const rect = customTrack.getBoundingClientRect();
      if (!rect.width) return;
      const isRtl = getComputedStyle(customTrack).direction === 'rtl';
      const rawRatio = isRtl ? (rect.right - e.clientX) / rect.width : (e.clientX - rect.left) / rect.width;
      const ratio = Math.min(0.98, Math.max(0, rawRatio));
      const focused = getFocusedSceneCard();
      if (focused && state.activeSceneScope !== 'full') {
        const { idx, start, end } = getSceneBounds(focused);
        jumpAndPlay(start + ratio * Math.max(1, end - start), end, idx);
      } else if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        jumpAndPlay(ratio * audioEl.duration, null, hasMultipleScenes ? 'full' : null);
      }
    });

    syncPlayButtonsUI(false, false);
    updateFloatTimeDisplay();
  }

  container.querySelectorAll('[data-sync-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rate = Number(btn.dataset.syncSpeed);
      applyRate(rate);
      const label = rate === 0.6 ? 'بطيء جداً (0.6x)' : rate === 0.75 ? 'بطيء (0.75x)' : 'عادي (1.0x)';
      showToast(`سرعة الصوت: ${label}`);
    });
  });

  container.querySelector('#toggleArabicSyncBtn')?.addEventListener('click', (e) => {
    state.showArabicInSync = !state.showArabicInSync;
    shell?.classList.toggle('hide-ar', !state.showArabicInSync);
    e.currentTarget.classList.toggle('active', !state.showArabicInSync);
    e.currentTarget.setAttribute('aria-pressed', String(!state.showArabicInSync));
    e.currentTarget.innerHTML = `${uiIcon(state.showArabicInSync ? 'eyeOff' : 'eye')}<span>${state.showArabicInSync ? 'إخفاء الترجمة' : 'إظهار الترجمة'}</span>`;
    showToast(state.showArabicInSync ? 'تم إظهار الترجمة العربية' : 'تم إخفاء الترجمة العربية ✓');
  });

  container.querySelector('#toggleAutoScrollBtn')?.addEventListener('click', (e) => {
    state.autoScrollSync = !state.autoScrollSync;
    e.currentTarget.classList.toggle('active', state.autoScrollSync);
    e.currentTarget.innerHTML = `${uiIcon('scroll')}<span>تتبع تلقائي: ${state.autoScrollSync ? 'مفعّل' : 'متوقف'}</span>`;
  });

  container.querySelector('#toggleRoleplayBtn')?.addEventListener('click', (e) => {
    state.roleplayMode = !state.roleplayMode;
    shell?.classList.toggle('roleplay-mode', state.roleplayMode);
    if (!state.roleplayMode) {
      container.querySelectorAll('.roleplay-revealed').forEach((n) => n.classList.remove('roleplay-revealed'));
    }
    e.currentTarget.classList.toggle('roleplay-on', state.roleplayMode);
    e.currentTarget.innerHTML = `${uiIcon('users')}<span>وضع التمثيل: ${state.roleplayMode ? 'مفعّل' : 'إيقاف'}</span>`;
    showToast(state.roleplayMode ? 'وضع التمثيل مفعّل: انطق دور المتحدث الثاني ثم اضغط لإظهاره!' : 'تم إيقاف وضع التمثيل');
  });

  container.querySelectorAll('[data-sync-open-page]').forEach((btn) => {
    btn.addEventListener('click', () => openBookAtPage(btn.dataset.syncOpenPage));
  });

  container.querySelectorAll('[data-lightbox-src]').forEach((imgEl) => {
    imgEl.addEventListener('click', () => {
      openImageLightbox(imgEl.dataset.lightboxSrc, imgEl.dataset.lightboxCaption || '');
    });
  });

  container.querySelectorAll('[data-realtalk-speak]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopListening();
      stopAllPlayback();
      speakWithTTS(btn.dataset.realtalkSpeak, 0.9, btn);
    });
  });

  container.querySelectorAll('[data-qa-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.qaToggle;
      const box = container.querySelector(`#qaAnswer_${idx}`);
      if (!box) return;
      const isHidden = box.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', String(!isHidden));
      const pill = btn.querySelector('.qa-reveal-pill');
      if (pill) pill.textContent = isHidden ? 'إظهار الإجابة' : 'إخفاء الإجابة';
    });
  });

  container.querySelectorAll('[data-play-conv-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const video = unit.conversation?.videos?.[Number(btn.dataset.playConvVideo)];
      if (video) openVideoModal(video);
    });
  });
}

function renderConversationSection() {
  const unit = getCurrentUnit();
  if (!unit || !el.conversationContainer) return;

  const hasLd = Boolean(unit.listenDiscuss);
  const hasConv = Boolean(unit.conversation);
  const hasRead = Boolean(unit.reading);

  if (!hasLd && !hasConv && !hasRead) {
    el.conversationContainer.innerHTML = `
      <div class="empty-template-card">
        <h3>هيكل الاستماع والمحادثة جاهز لـ ${escapeHtml(unit.number)}</h3>
        <p>المحتوى الصوتي والتفاعلي لهذه الوحدة سيظهر هنا فور إضافته.</p>
      </div>
    `;
    return;
  }

  if (state.convSubTab === 'listen_discuss' && !hasLd) state.convSubTab = 'conversation';
  if (state.convSubTab === 'reading' && !hasRead) state.convSubTab = 'conversation';
  if (state.convSubTab === 'conversation' && !hasConv) state.convSubTab = 'listen_discuss';

  const switcherHtml = `
    <div class="subtab-switcher" role="tablist" aria-label="أقسام الاستماع والمحادثة والقراءة">
      <button type="button" role="tab" class="subtab-btn${state.convSubTab === 'listen_discuss' ? ' active' : ''}" data-conv-subtab="listen_discuss" aria-selected="${state.convSubTab === 'listen_discuss'}">
        <span class="subtab-label-row">${uiIcon('headphones')}<span>1. الاستماع</span></span>
        <span class="subtab-en ltr" dir="ltr">Listen &amp; Discuss</span>
      </button>
      <button type="button" role="tab" class="subtab-btn${state.convSubTab === 'conversation' ? ' active' : ''}" data-conv-subtab="conversation" aria-selected="${state.convSubTab === 'conversation'}">
        <span class="subtab-label-row">${uiIcon('message')}<span>6. المحادثة</span></span>
        <span class="subtab-en ltr" dir="ltr">Conversation</span>
      </button>
      <button type="button" role="tab" class="subtab-btn${state.convSubTab === 'reading' ? ' active' : ''}" data-conv-subtab="reading" aria-selected="${state.convSubTab === 'reading'}">
        <span class="subtab-label-row">${uiIcon('book')}<span>8. القراءة</span></span>
        <span class="subtab-en ltr" dir="ltr">Reading</span>
      </button>
    </div>
  `;

  let bodyHtml = '';
  let activeDuration = '';
  if (state.convSubTab === 'listen_discuss' && unit.listenDiscuss) {
    bodyHtml = renderListenDiscussViewHtml(unit.listenDiscuss);
    activeDuration = unit.listenDiscuss.audioDuration || '';
  } else if (state.convSubTab === 'reading' && unit.reading) {
    bodyHtml = renderReadingViewHtml(unit.reading);
    activeDuration = unit.reading.audioDuration || '';
  } else if (unit.conversation) {
    bodyHtml = renderConversationViewHtml(unit, unit.conversation);
    activeDuration = unit.conversation.audioDuration || '';
  }

  const shellClasses = [
    'sync-reader-shell',
    !state.showArabicInSync ? 'hide-ar' : '',
    state.roleplayMode && state.convSubTab === 'conversation' ? 'roleplay-mode' : ''
  ]
    .filter(Boolean)
    .join(' ');

  el.conversationContainer.innerHTML = `
    ${switcherHtml}
    <div class="${shellClasses}">
      ${bodyHtml}
      ${renderSyncFloatingDockHtml(activeDuration)}
    </div>
  `;

  el.conversationContainer.querySelectorAll('[data-conv-subtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.convSubtab;
      if (next === state.convSubTab) return;
      stopListening();
      stopAllPlayback();
      state.convSubTab = next;
      state.activeSceneFilter = '0';
      state.activeSceneScope = null;
      renderConversationSection();
    });
  });

  bindInteractiveSyncReader(el.conversationContainer, unit);
}

/* ==========================================================================
   ب-3) تبويب «دروس إضافية» — جميع المصادر الخارجية وفيديوهات الناطقين الأصليين
   ========================================================================== */

function renderExtraVideoCardHtml(v, dataKey) {
  return `
    <div class="video-card">
      <button type="button" class="video-thumb-btn" data-extra-video="${escapeHtml(dataKey)}" aria-label="تشغيل فيديو: ${escapeHtml(v.title)}">
        <img src="https://i.ytimg.com/vi/${escapeHtml(v.youtubeId)}/hqdefault.jpg" alt="" loading="lazy" />
        <span class="video-play-badge">
          <span class="video-play-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="6 4 20 12 6 20 6 4"/>
            </svg>
          </span>
        </span>
      </button>
      <div class="video-card-body">
        ${v.accent ? `<span class="video-accent-pill">${escapeHtml(v.accent)}</span>` : ''}
        <h4 class="video-card-title ltr" dir="ltr">${escapeHtml(v.title)}</h4>
        <div class="video-card-channel">${escapeHtml(v.channel || '')}</div>
        <div class="video-card-actions">
          <button type="button" class="btn btn-primary btn-sm" data-extra-video="${escapeHtml(dataKey)}">${uiIcon('play')}<span>تشغيل هنا</span></button>
          <a class="btn btn-outline btn-sm" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">يوتيوب ↗</a>
        </div>
      </div>
    </div>
  `;
}

function renderExtrasSection() {
  const unit = getCurrentUnit();
  if (!unit || !el.extrasContainer) return;

  const grammarItems = unit.grammar || [];
  const convVideos = unit.conversation?.videos || [];
  const videoLookup = {};

  // 1) فيديوهات شرح القواعد مجمّعة حسب كل قاعدة
  const grammarVideoGroups = grammarItems
    .map((g, gIdx) => {
      const vids = g.videos || [];
      if (!vids.length) return '';
      const cardsHtml = vids
        .map((v, vIdx) => {
          const key = `g:${gIdx}:${vIdx}`;
          videoLookup[key] = v;
          return renderExtraVideoCardHtml(v, key);
        })
        .join('');
      return `
        <div class="extras-rule-group">
          <div class="extras-rule-heading">
            <strong>${escapeHtml(g.titleAr)}</strong>
            <span class="ltr" dir="ltr">${escapeHtml(g.titleEn)}</span>
          </div>
          <div class="videos-grid">${cardsHtml}</div>
        </div>
      `;
    })
    .filter(Boolean)
    .join('');

  // 2) فيديوهات المحادثة والترديد
  const convVideosHtml = convVideos.length
    ? `
      <article class="extras-section-card">
        <div class="extras-section-head">
          <h3 class="extras-section-title">${uiIcon('message')}<span>فيديوهات محادثة وترديد بصوت ناطقين أصليين</span> <span class="ltr" dir="ltr" style="font-size:0.82rem;color:var(--ink-muted);">(Shadowing)</span></h3>
          <p class="extras-section-sub">استمع لمحادثات حقيقية بلهجة واضحة وكرر الجمل لتقوية الطلاقة والنطق.</p>
        </div>
        <div class="videos-grid">
          ${convVideos
            .map((v, vIdx) => {
              const key = `c:${vIdx}`;
              videoLookup[key] = v;
              return renderExtraVideoCardHtml(v, key);
            })
            .join('')}
        </div>
      </article>
    `
    : '';

  // 3) روابط البحث والشروحات المكتوبة الخارجية
  const searchLinkGroups = grammarItems
    .map((g) => {
      const links = g.searchLinks || {};
      const hasAny = links.googleAr || links.googleEn || links.youtube;
      if (!hasAny) return '';
      return `
        <div class="extras-rule-group">
          <div class="extras-rule-heading">
            <strong>${escapeHtml(g.titleAr)}</strong>
            <span class="ltr" dir="ltr">${escapeHtml(g.titleEn)}</span>
          </div>
          <div class="search-links-row">
            ${
              links.googleAr
                ? `<a class="search-link-btn" href="${escapeHtml(links.googleAr)}" target="_blank" rel="noopener noreferrer">
                    ${uiIcon('search')}<span>شرح مكتوب بالعربية</span>
                  </a>`
                : ''
            }
            ${
              links.googleEn
                ? `<a class="search-link-btn" href="${escapeHtml(links.googleEn)}" target="_blank" rel="noopener noreferrer">
                    ${uiIcon('globe')}<span>أمثلة وتمارين بالإنجليزية</span>
                  </a>`
                : ''
            }
            ${
              links.youtube
                ? `<a class="search-link-btn" href="${escapeHtml(links.youtube)}" target="_blank" rel="noopener noreferrer">
                    ${uiIcon('video')}<span>بحث يوتيوب عن القاعدة</span>
                  </a>`
                : ''
            }
          </div>
        </div>
      `;
    })
    .filter(Boolean)
    .join('');

  if (!grammarVideoGroups && !convVideosHtml && !searchLinkGroups) {
    el.extrasContainer.innerHTML = `
      <div class="empty-template-card">
        <h3>لا توجد مصادر إضافية مضافة لـ ${escapeHtml(unit.number)} حالياً</h3>
        <p>ستظهر المصادر والشروحات الإضافية لهذه الوحدة هنا فور توفرها.</p>
      </div>
    `;
    return;
  }

  el.extrasContainer.innerHTML = `
    ${
      grammarVideoGroups
        ? `
          <article class="extras-section-card">
            <div class="extras-section-head">
              <h3 class="extras-section-title">${uiIcon('video')}<span>فيديوهات شرح القواعد بصوت ناطقين أصليين</span></h3>
              <p class="extras-section-sub">شروحات مرئية مختارة بعناية لكل قاعدة في ${escapeHtml(unit.number)} — يمكنك تشغيلها مباشرة داخل التطبيق.</p>
            </div>
            ${grammarVideoGroups}
          </article>
        `
        : ''
    }
    ${convVideosHtml}
    ${
      searchLinkGroups
        ? `
          <article class="extras-section-card">
            <div class="extras-section-head">
              <h3 class="extras-section-title">${uiIcon('search')}<span>شروحات وتمارين خارجية إضافية</span></h3>
              <p class="extras-section-sub">روابط بحث موجهة بالعربية والإنجليزية لمزيد من الأمثلة والتدريبات لكل قاعدة.</p>
            </div>
            ${searchLinkGroups}
          </article>
        `
        : ''
    }
  `;

  el.extrasContainer.querySelectorAll('[data-extra-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const video = videoLookup[btn.dataset.extraVideo];
      if (video) openVideoModal(video);
    });
  });
}

/* ==========================================================================
   ج) الاختبار السريع (اختيار من متعدد + توصيل سريع مع تصحيح فوري)
   ========================================================================== */

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const DYNAMIC_QUIZ_SIZE = 8;

function shuffleMcqOptions(q) {
  const opts = Array.isArray(q.options) ? q.options : [];
  if (opts.length < 2) return { ...q };
  const tagged = opts.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
  const shuffled = shuffleArray(tagged);
  return {
    ...q,
    options: shuffled.map((o) => o.text),
    correctIndex: shuffled.findIndex((o) => o.isCorrect)
  };
}

function pickPrioritizingUnseen(items, count, getKey, recentSet) {
  if (!items.length || count <= 0) return [];
  const fresh = shuffleArray(items.filter((x) => !recentSet.has(getKey(x))));
  const seen = shuffleArray(items.filter((x) => recentSet.has(getKey(x))));
  return [...fresh, ...seen].slice(0, count);
}

function generateWrongSyllables(trueSyllables) {
  const raw = String(trueSyllables || '').trim();
  const clean = raw.replace(/-/g, '');
  if (!raw.includes('-') || clean.length < 4) return [];

  const parts = raw.split('-').filter(Boolean);
  const splitIndices = [];
  let acc = 0;
  for (let i = 0; i < parts.length - 1; i += 1) {
    acc += parts[i].length;
    splitIndices.push(acc);
  }

  const formatWithSplits = (indices) => {
    const uniq = Array.from(new Set(indices))
      .filter((n) => n >= 1 && n < clean.length)
      .sort((a, b) => a - b);
    if (!uniq.length) return '';
    let out = '';
    let prev = 0;
    for (const pos of uniq) {
      out += clean.slice(prev, pos) + '-';
      prev = pos;
    }
    out += clean.slice(prev);
    return out;
  };

  const candidates = new Set();
  const tryAdd = (s) => {
    if (s && s.toLowerCase() !== raw.toLowerCase() && s.includes('-')) {
      candidates.add(s);
    }
  };

  // 1) إزاحة أحد الفواصل بمقدار حرف يميناً أو يساراً
  for (let i = 0; i < splitIndices.length; i += 1) {
    for (const delta of [-1, 1]) {
      const shifted = [...splitIndices];
      shifted[i] += delta;
      tryAdd(formatWithSplits(shifted));
    }
  }

  // 2) دمج مقطعين متجاورين أو إضافة فاصل مختلف
  if (splitIndices.length >= 2) {
    for (let i = 0; i < splitIndices.length; i += 1) {
      const removed = splitIndices.filter((_, idx) => idx !== i);
      tryAdd(formatWithSplits(removed));
    }
  }
  for (let p = 1; p < clean.length; p += 1) {
    if (!splitIndices.includes(p)) {
      tryAdd(formatWithSplits([...splitIndices, p]));
    }
  }
  // 3) تقسيم ثنائي عشوائي احتياطي عند الحاجة
  for (let p = 2; p < clean.length - 1; p += 1) {
    tryAdd(formatWithSplits([p]));
  }

  return shuffleArray(Array.from(candidates)).slice(0, 3);
}

function buildContextBlankQuestion(vocabItem, unitVocab, attemptId) {
  const word = String(vocabItem.word || '').trim();
  const exEn = String(vocabItem.exampleEn || '').trim();
  if (!word || !exEn) return null;

  const escWord = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = new RegExp(`(?<![A-Za-z])${escWord}(?![A-Za-z])`, 'i');
  if (!rx.test(exEn)) return null;

  const blanked = exEn.replace(rx, '______');
  const samePos = unitVocab.filter(
    (v) => v.id !== vocabItem.id && v.pos === vocabItem.pos && v.word.toLowerCase() !== word.toLowerCase()
  );
  const otherPos = unitVocab.filter(
    (v) => v.id !== vocabItem.id && v.pos !== vocabItem.pos && v.word.toLowerCase() !== word.toLowerCase()
  );

  const distractorPool = [...shuffleArray(samePos), ...shuffleArray(otherPos)];
  const distractors = [];
  const usedLower = new Set([word.toLowerCase()]);
  for (const d of distractorPool) {
    const w = String(d.word || '').trim();
    if (!w || usedLower.has(w.toLowerCase())) continue;
    usedLower.add(w.toLowerCase());
    distractors.push(w);
    if (distractors.length === 3) break;
  }
  if (distractors.length < 3) return null;

  return shuffleMcqOptions({
    id: `dyn-ctx-${vocabItem.id}-${attemptId}`,
    sig: `ctx:${vocabItem.id}`,
    type: 'mcq',
    category: 'vocabulary',
    questionAr: 'أكمل الجملة التالية بالكلمة الصحيحة من مفردات الوحدة:',
    promptEn: blanked,
    contextHintAr: vocabItem.exampleAr || '',
    options: [word, ...distractors],
    correctIndex: 0,
    explanationAr: `الكلمة الصحيحة هي "${word}" وتعني (${vocabItem.arabic}).`
  });
}

function buildDynamicUnitQuiz(unit) {
  const uid = unit.id;
  const vocab = Array.isArray(unit.vocabulary) ? unit.vocabulary : [];
  const curated = Array.isArray(unit.quiz) ? unit.quiz : [];

  const attemptNum = (state.quizAttemptCountByUnit[uid] || 0) + 1;
  state.quizAttemptCountByUnit[uid] = attemptNum;

  const historyArr = state.quizHistoryByUnit[uid] || [];
  const recentSet = new Set(historyArr);
  const usedVocabIds = new Set();
  const pickedSigs = [];
  const coreQuestions = [];

  // 1) سؤال معنى كلمة (إنجليزي ← عربي)
  const enToArPick = pickPrioritizingUnseen(
    vocab.filter((v) => v.word && v.arabic),
    1,
    (v) => `v-en:${v.id}`,
    recentSet
  )[0];
  if (enToArPick) {
    const distractors = [];
    const seenAr = new Set([enToArPick.arabic.trim()]);
    for (const other of shuffleArray(vocab.filter((v) => v.id !== enToArPick.id))) {
      const ar = (other.arabic || '').trim();
      if (!ar || seenAr.has(ar)) continue;
      seenAr.add(ar);
      distractors.push(ar);
      if (distractors.length === 3) break;
    }
    if (distractors.length === 3) {
      usedVocabIds.add(enToArPick.id);
      const sig = `v-en:${enToArPick.id}`;
      pickedSigs.push(sig);
      coreQuestions.push(
        shuffleMcqOptions({
          id: `dyn-ven-${enToArPick.id}-${attemptNum}`,
          sig,
          type: 'mcq',
          category: 'vocabulary',
          questionAr: `ما معنى كلمة "${enToArPick.word}"؟`,
          promptEn: enToArPick.word,
          options: [enToArPick.arabic, ...distractors],
          correctIndex: 0,
          explanationAr: `كلمة "${enToArPick.word}" تعني: ${enToArPick.arabic}.`
        })
      );
    }
  }

  // 2) سؤال عكسي (عربي ← إنجليزي)
  const arToEnPick = pickPrioritizingUnseen(
    vocab.filter((v) => v.word && v.arabic && !usedVocabIds.has(v.id)),
    1,
    (v) => `v-ar:${v.id}`,
    recentSet
  )[0];
  if (arToEnPick) {
    const distractors = [];
    const seenEn = new Set([arToEnPick.word.trim().toLowerCase()]);
    for (const other of shuffleArray(vocab.filter((v) => v.id !== arToEnPick.id))) {
      const en = (other.word || '').trim();
      if (!en || seenEn.has(en.toLowerCase())) continue;
      seenEn.add(en.toLowerCase());
      distractors.push(en);
      if (distractors.length === 3) break;
    }
    if (distractors.length === 3) {
      usedVocabIds.add(arToEnPick.id);
      const sig = `v-ar:${arToEnPick.id}`;
      pickedSigs.push(sig);
      coreQuestions.push(
        shuffleMcqOptions({
          id: `dyn-var-${arToEnPick.id}-${attemptNum}`,
          sig,
          type: 'mcq',
          category: 'vocabulary',
          questionAr: `اختر الكلمة الإنجليزية التي تعني «${arToEnPick.arabic}»:`,
          options: [arToEnPick.word, ...distractors],
          correctIndex: 0,
          explanationAr: `المعنى «${arToEnPick.arabic}» يقابله بالإنجليزية "${arToEnPick.word}".`
        })
      );
    }
  }

  // 3) سؤال إكمال جملة من سياق الأمثلة
  const ctxPool = vocab.filter((v) => !usedVocabIds.has(v.id) && v.exampleEn && v.word);
  const ctxOrdered = pickPrioritizingUnseen(ctxPool, ctxPool.length, (v) => `ctx:${v.id}`, recentSet);
  for (const cand of ctxOrdered) {
    const ctxQ = buildContextBlankQuestion(cand, vocab, attemptNum);
    if (ctxQ) {
      usedVocabIds.add(cand.id);
      pickedSigs.push(ctxQ.sig);
      coreQuestions.push(ctxQ);
      break;
    }
  }

  // 4) سؤال تقسيم المقاطع الصوتية (Syllables)
  const sylPool = vocab.filter(
    (v) => !usedVocabIds.has(v.id) && v.syllables && v.syllables.includes('-') && !v.word.includes(' ')
  );
  const sylOrdered = pickPrioritizingUnseen(sylPool, sylPool.length, (v) => `syl:${v.id}`, recentSet);
  for (const cand of sylOrdered) {
    const wrongs = generateWrongSyllables(cand.syllables);
    if (wrongs.length === 3) {
      usedVocabIds.add(cand.id);
      const sig = `syl:${cand.id}`;
      pickedSigs.push(sig);
      coreQuestions.push(
        shuffleMcqOptions({
          id: `dyn-syl-${cand.id}-${attemptNum}`,
          sig,
          type: 'mcq',
          category: 'syllables',
          questionAr: `ما التقسيم الصحيح للمقاطع الصوتية لكلمة "${cand.word}"؟`,
          promptEn: cand.word,
          options: [cand.syllables, ...wrongs],
          correctIndex: 0,
          explanationAr: `تُقسّم كلمة "${cand.word}" صوتياً إلى: ${cand.syllables}.`
        })
      );
      break;
    }
  }

  // 5) 3 أسئلة قواعد متجددة من بنك قواعد الوحدة مع خلط الخيارات
  const grammarBank = curated.filter((q) => q.type !== 'matching' && q.category === 'grammar');
  const pickedGrammar = pickPrioritizingUnseen(
    grammarBank,
    3,
    (q) => `g:${q.id || q.promptEn}`,
    recentSet
  );
  for (const gq of pickedGrammar) {
    const sig = `g:${gq.id || gq.promptEn}`;
    pickedSigs.push(sig);
    coreQuestions.push(shuffleMcqOptions({ ...gq, id: `${gq.id || 'g'}-${attemptNum}`, sig }));
  }

  // استكمال العدد حتى 7 أسئلة MCQ إذا كان أحد التصنيفات أقل من المتوقع
  if (coreQuestions.length < DYNAMIC_QUIZ_SIZE - 1) {
    const fallbackCurated = curated.filter(
      (q) => q.type !== 'matching' && !pickedSigs.includes(`g:${q.id || q.promptEn}`)
    );
    for (const fq of shuffleArray(fallbackCurated)) {
      if (coreQuestions.length >= DYNAMIC_QUIZ_SIZE - 1) break;
      coreQuestions.push(shuffleMcqOptions({ ...fq, id: `${fq.id || 'fb'}-${attemptNum}` }));
    }
  }

  // خلط ترتيب الأسئلة الـ 7 الأولى حتى لا يتكرر نفس الترتيب
  const finalQuestions = shuffleArray(coreQuestions);

  // 6) سؤال توصيل سريع متجدد من 4 كلمات مختلفة لم تُختبر في الأسئلة السابقة
  const matchCandidates = pickPrioritizingUnseen(
    vocab.filter((v) => v.word && v.arabic && !usedVocabIds.has(v.id)),
    vocab.length,
    (v) => `m:${v.id}`,
    recentSet
  );
  const matchPairs = [];
  const usedMatchAr = new Set();
  const usedMatchEn = new Set();
  for (const item of [...matchCandidates, ...shuffleArray(vocab)]) {
    const en = (item.word || '').trim();
    const ar = (item.arabic || '').trim();
    if (!en || !ar || usedMatchEn.has(en.toLowerCase()) || usedMatchAr.has(ar)) continue;
    usedMatchEn.add(en.toLowerCase());
    usedMatchAr.add(ar);
    matchPairs.push({ en, ar });
    pickedSigs.push(`m:${item.id}`);
    if (matchPairs.length === 4) break;
  }

  if (matchPairs.length === 4) {
    finalQuestions.push({
      id: `dyn-match-${uid}-${attemptNum}`,
      type: 'matching',
      category: 'vocabulary',
      questionAr: 'وصّل كل كلمة إنجليزية بمعناها الصحيح بالعربية:',
      pairs: matchPairs,
      explanationAr: 'أحسنت! تم توصيل كلمات هذه المجموعة بنجاح.'
    });
  } else {
    const fallbackMatch = curated.find((q) => q.type === 'matching');
    if (fallbackMatch) {
      finalQuestions.push({ ...fallbackMatch, id: `match-${uid}-${attemptNum}` });
    }
  }

  // حفظ آخر 20 توقيعاً لتجنب تكرار نفس الأسئلة في المحاولات المتتالية
  const nextHistory = [...historyArr, ...pickedSigs].slice(-20);
  state.quizHistoryByUnit[uid] = nextHistory;

  return {
    attemptNumber: attemptNum,
    questions: finalQuestions
  };
}

function initQuizState(unit) {
  const generated = buildDynamicUnitQuiz(unit);
  state.quizState = {
    unitId: unit.id,
    attemptNumber: generated.attemptNumber,
    questions: generated.questions,
    currentIndex: 0,
    score: 0,
    answered: false,
    selectedOption: null,
    finished: false,
    matching: null,
    wrong: [],
    run: 0,
    xp: 0,
    retry: false
  };
}

function getCategoryLabel(category) {
  const map = {
    vocabulary: 'مفردات',
    syllables: 'مقاطع صوتية',
    grammar: 'قواعد'
  };
  return map[category] || 'مراجعة عامة';
}

function renderQuizSection() {
  const unit = getCurrentUnit();
  if (!unit) return;
  const hasPool = (unit.quiz || []).length > 0 || (unit.vocabulary || []).length >= 4;

  if (!hasPool) {
    el.quizContainer.innerHTML = `
      <div class="empty-template-card">
        <h3>هيكل الاختبار جاهز لـ ${escapeHtml(unit.number)}</h3>
        <p>أضف أسئلة الاختيار من متعدد أو التوصيل في مصفوفة <code>quiz</code> داخل ملف <code>units_data.json</code> ليتم تفعيل الاختبار الفوري لهذه الوحدة.</p>
      </div>
    `;
    return;
  }

  if (!state.quizState || state.quizState.unitId !== unit.id) {
    initQuizState(unit);
  }

  const qs = state.quizState;

  if (qs.finished) {
    const total = qs.questions.length;
    const percent = Math.round((qs.score / total) * 100);
    let praise = 'محاولة جيدة! راجع أخطاءك بالأسفل ثم جرّب مرة أخرى، وستتحسن بسرعة 💪';
    let emoji = '💪';
    if (percent >= 90) { praise = 'ممتاز جداً! إتقان رائع لمفردات وقواعد هذه الوحدة.'; emoji = '🏆'; }
    else if (percent >= 70) { praise = 'عمل رائع! مستواك متقدم جداً في هذه الوحدة.'; emoji = '🌟'; }
    else if (percent >= 50) { praise = 'أنت في الطريق الصحيح! قليل من المراجعة وتصل للتميز.'; emoji = '👍'; }
    const wrongList = qs.wrong || [];
    const reviewHtml = wrongList.length
      ? `<div class="quiz-review">
          <h3>راجع أخطاءك (${wrongList.length})</h3>
          ${wrongList
            .map(
              (w) => `<div class="quiz-review-item">
                <div class="qr-q">${escapeBiDiHtml(w.questionAr || '')}${w.promptEn ? ` <span class="ltr" dir="ltr">${escapeHtml(w.promptEn)}</span>` : ''}</div>
                <div class="qr-a">✓ الصحيح: <strong class="ltr" dir="auto">${escapeHtml(w.correct || '')}</strong></div>
                ${w.explanationAr ? `<div class="qr-e">${escapeBiDiHtml(w.explanationAr)}</div>` : ''}
              </div>`
            )
            .join('')}
        </div>`
      : '<p class="quiz-all-right">🎉 لا أخطاء! إجاباتك كلها صحيحة.</p>';

    el.quizContainer.innerHTML = `
      <div class="quiz-card quiz-summary">
        <div class="quiz-result-emoji" aria-hidden="true">${emoji}</div>
        <div class="score-circle">
          <span class="score-percent ltr" dir="ltr">${percent}%</span>
          <span class="score-fraction ltr" dir="ltr">${qs.score} / ${total}</span>
        </div>
        <h2>${qs.retry ? 'انتهت مراجعة الأخطاء!' : `انتهى الاختبار السريع! (نموذج رقم ${qs.attemptNumber})`}</h2>
        <p>${praise}</p>
        <p class="quiz-xp-earned">⭐ ربحت <strong>${qs.xp || 0}</strong> نقطة في هذا الاختبار</p>
        <div class="feedback-actions" style="justify-content: center;">
          ${wrongList.length ? '<button type="button" class="btn btn-secondary" id="retryWrongQuizBtn">أعد الأسئلة التي أخطأت فيها فقط</button>' : ''}
          <button type="button" class="btn btn-primary" id="retakeQuizBtn">اختبار جديد بأسئلة مختلفة</button>
          <button type="button" class="btn btn-outline" id="backToVocabBtn">مراجعة المفردات</button>
        </div>
        ${reviewHtml}
      </div>
    `;

    document.getElementById('retryWrongQuizBtn')?.addEventListener('click', () => {
      state.quizState = {
        ...qs,
        questions: wrongList.map((w) => w.q),
        currentIndex: 0,
        score: 0,
        answered: false,
        selectedOption: null,
        finished: false,
        matching: null,
        wrong: [],
        run: 0,
        xp: 0,
        retry: true
      };
      renderQuizSection();
    });
    document.getElementById('retakeQuizBtn')?.addEventListener('click', () => {
      initQuizState(unit);
      renderQuizSection();
    });
    document.getElementById('backToVocabBtn')?.addEventListener('click', () => {
      switchUnitTab('vocab');
    });
    return;
  }

  const q = qs.questions[qs.currentIndex];
  const progressPercent = Math.round(((qs.currentIndex + (qs.answered ? 1 : 0)) / qs.questions.length) * 100);

  if (q.type === 'matching') {
    renderMatchingQuestion(q, qs, progressPercent);
  } else {
    renderMcqQuestion(q, qs, progressPercent);
  }
}

function renderMcqQuestion(q, qs, progressPercent) {
  const unit = getCurrentUnit();
  const isLast = qs.currentIndex === qs.questions.length - 1;
  const optionsHtml = (q.options || [])
    .map((opt, idx) => {
      let cls = 'quiz-option-btn';
      let badge = '';
      if (qs.answered) {
        if (idx === q.correctIndex) {
          cls += ' correct';
          badge = '<span>✓</span>';
        } else if (idx === qs.selectedOption) {
          cls += ' wrong';
          badge = '<span>✕</span>';
        }
      }
      const isLatin = /^[A-Za-z0-9\s\-'.?!,]+$/.test(opt);
      return `
        <button
          type="button"
          class="${cls}${isLatin ? ' ltr' : ''}"
          ${isLatin ? 'dir="ltr"' : ''}
          data-option-index="${idx}"
          ${qs.answered ? 'disabled' : ''}
        >
          <span>${escapeHtml(opt)}</span>
          ${badge}
        </button>
      `;
    })
    .join('');

  const isCorrect = qs.answered && qs.selectedOption === q.correctIndex;

  el.quizContainer.innerHTML = `
    <div class="quiz-card">
      <div class="quiz-top-bar">
        <div class="quiz-top-meta">
          <span>السؤال ${qs.currentIndex + 1} من ${qs.questions.length}</span>
          <span class="quiz-variant-badge">نموذج متجدد #${qs.attemptNumber}</span>
        </div>
        <div class="quiz-top-actions">
          <span class="quiz-category-pill">${escapeHtml(getCategoryLabel(q.category))}</span>
          <button type="button" class="btn btn-ghost btn-sm quiz-reshuffle-btn" id="reshuffleQuizBtn" title="توليد اختبار جديد بأسئلة مختلفة">
            ${uiIcon('repeat', 'ui-ico ui-ico-sm')}
            <span>أسئلة جديدة</span>
          </button>
        </div>
      </div>
      <div class="progress-track" style="margin-bottom: 10px;">
        <div class="progress-fill" style="width: ${progressPercent}%"></div>
      </div>

      <h3 class="quiz-question-ar">${escapeBiDiHtml(q.questionAr)}</h3>
      ${q.promptEn ? `<div class="quiz-prompt-en ltr" dir="ltr">${escapeHtml(q.promptEn)}</div>` : ''}
      ${
        q.contextHintAr
          ? qs.answered
            ? `<p class="quiz-context-hint">المعنى: ${escapeHtml(q.contextHintAr)}</p>`
            : `<button type="button" class="btn btn-ghost btn-sm quiz-hint-btn" id="quizHintBtn">💡 أحتاج تلميحاً</button>
               <p class="quiz-context-hint hidden" id="quizHintText">تلميح المعنى: ${escapeHtml(q.contextHintAr)}</p>`
          : ''
      }

      <div class="quiz-options">${optionsHtml}</div>

      ${
        qs.answered
          ? `
            <div class="quiz-feedback-box ${isCorrect ? 'correct' : 'wrong'}" role="status">
              <strong>${isCorrect ? pickCheer(qs.run) : 'ليست صحيحة — لا بأس، هكذا نتعلم 💡'}</strong>
              <div>${escapeBiDiHtml(q.explanationAr || '')}</div>
            </div>
            <div class="quiz-next-row">
              <button type="button" class="btn btn-primary" id="nextQuizBtn">
                ${isLast ? 'عرض النتيجة النهائية' : 'السؤال التالي'}
              </button>
            </div>
          `
          : ''
      }
    </div>
  `;

  el.quizContainer.querySelectorAll('[data-option-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (qs.answered) return;
      const chosen = Number(btn.dataset.optionIndex);
      qs.selectedOption = chosen;
      qs.answered = true;
      if (chosen === q.correctIndex) {
        qs.score += 1;
        qs.run = (qs.run || 0) + 1;
        quizXp(qs, 5);
        gameCelebrate(qs.run >= 3 ? 'medium' : 'small');
        playGameSound('good');
      } else {
        qs.run = 0;
        qs.wrong.push({
          q,
          questionAr: q.questionAr,
          promptEn: q.promptEn,
          correct: q.options?.[q.correctIndex] || '',
          explanationAr: q.explanationAr
        });
        playGameSound('bad');
      }
      renderQuizSection();
      requestAnimationFrame(() => el.quizContainer.querySelector('.quiz-feedback-box')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
    });
  });

  document.getElementById('reshuffleQuizBtn')?.addEventListener('click', () => {
    if (!unit) return;
    initQuizState(unit);
    renderQuizSection();
    showToast(`تم تجهيز نموذج اختبار جديد #${state.quizState.attemptNumber} بأسئلة مختلفة ✓`);
  });

  document.getElementById('quizHintBtn')?.addEventListener('click', (ev) => {
    ev.currentTarget.classList.add('hidden');
    document.getElementById('quizHintText')?.classList.remove('hidden');
  });

  document.getElementById('nextQuizBtn')?.addEventListener('click', advanceQuiz);
}

function renderMatchingQuestion(q, qs, progressPercent) {
  const unit = getCurrentUnit();
  if (!qs.matching || qs.matching.questionId !== q.id) {
    qs.matching = {
      questionId: q.id,
      enItems: shuffleArray((q.pairs || []).map((p, i) => ({ id: i, text: p.en }))),
      arItems: shuffleArray((q.pairs || []).map((p, i) => ({ id: i, text: p.ar }))),
      selectedEn: null,
      selectedAr: null,
      matchedIds: [],
      mistakes: 0,
      wrongPair: null
    };
  }

  const m = qs.matching;
  const isLast = qs.currentIndex === qs.questions.length - 1;

  const enBtns = m.enItems
    .map((item) => {
      const matched = m.matchedIds.includes(item.id);
      const selected = m.selectedEn === item.id;
      const wrong = m.wrongPair && m.wrongPair.en === item.id;
      return `
        <button
          type="button"
          class="match-item-btn ltr${matched ? ' matched' : ''}${selected ? ' selected' : ''}${wrong ? ' wrong-flash' : ''}"
          dir="ltr"
          data-match-side="en"
          data-match-id="${item.id}"
          ${matched ? 'disabled' : ''}
        >
          ${escapeHtml(item.text)}${matched ? ' ✓' : ''}
        </button>
      `;
    })
    .join('');

  const arBtns = m.arItems
    .map((item) => {
      const matched = m.matchedIds.includes(item.id);
      const selected = m.selectedAr === item.id;
      const wrong = m.wrongPair && m.wrongPair.ar === item.id;
      return `
        <button
          type="button"
          class="match-item-btn${matched ? ' matched' : ''}${selected ? ' selected' : ''}${wrong ? ' wrong-flash' : ''}"
          data-match-side="ar"
          data-match-id="${item.id}"
          ${matched ? 'disabled' : ''}
        >
          ${escapeHtml(item.text)}${matched ? ' ✓' : ''}
        </button>
      `;
    })
    .join('');

  el.quizContainer.innerHTML = `
    <div class="quiz-card">
      <div class="quiz-top-bar">
        <div class="quiz-top-meta">
          <span>السؤال ${qs.currentIndex + 1} من ${qs.questions.length}</span>
          <span class="quiz-variant-badge">نموذج متجدد #${qs.attemptNumber}</span>
        </div>
        <div class="quiz-top-actions">
          <span class="quiz-category-pill">توصيل سريع</span>
          <button type="button" class="btn btn-ghost btn-sm quiz-reshuffle-btn" id="reshuffleQuizBtn" title="توليد اختبار جديد بأسئلة مختلفة">
            ${uiIcon('repeat', 'ui-ico ui-ico-sm')}
            <span>أسئلة جديدة</span>
          </button>
        </div>
      </div>
      <div class="progress-track" style="margin-bottom: 10px;">
        <div class="progress-fill" style="width: ${progressPercent}%"></div>
      </div>

      <h3 class="quiz-question-ar">${escapeHtml(q.questionAr)}</h3>
      <p class="matching-hint">اضغط على الكلمة الإنجليزية ثم اختر معناها العربي المقابل (${m.matchedIds.length}/${m.enItems.length}).</p>

      <div class="matching-grid">
        <div class="matching-col">
          <span class="matching-col-title">الكلمة بالإنجليزية</span>
          ${enBtns}
        </div>
        <div class="matching-col">
          <span class="matching-col-title">المعنى بالعربية</span>
          ${arBtns}
        </div>
      </div>

      ${
        qs.answered
          ? `
            <div class="quiz-feedback-box correct" role="status">
              <strong>تم توصيل جميع الكلمات بنجاح ✓</strong>
              <div>${escapeHtml(q.explanationAr || '')}${m.mistakes > 0 ? ` (عدد المحاولات الخاطئة: ${m.mistakes})` : ' (بدون أي خطأ!)'}</div>
            </div>
            <div class="quiz-next-row">
              <button type="button" class="btn btn-primary" id="nextQuizBtn">
                ${isLast ? 'عرض النتيجة النهائية' : 'السؤال التالي'}
              </button>
            </div>
          `
          : ''
      }
    </div>
  `;

  el.quizContainer.querySelectorAll('[data-match-side]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (qs.answered) return;
      const side = btn.dataset.matchSide;
      const id = Number(btn.dataset.matchId);
      if (m.matchedIds.includes(id)) return;

      m.wrongPair = null;
      if (side === 'en') m.selectedEn = id;
      else m.selectedAr = id;

      if (m.selectedEn !== null && m.selectedAr !== null) {
        if (m.selectedEn === m.selectedAr) {
          m.matchedIds.push(m.selectedEn);
          m.selectedEn = null;
          m.selectedAr = null;

          if (m.matchedIds.length === m.enItems.length) {
            qs.answered = true;
            // نمنح الدرجة عند إكمال التوصيل بنجاح (أو مع خطأ واحد بحد أقصى)
            if (m.mistakes <= 1) {
              qs.score += 1;
              qs.run = (qs.run || 0) + 1;
              quizXp(qs, 8);
              gameCelebrate('medium');
              playGameSound('good');
            } else {
              qs.run = 0;
              quizXp(qs, 3);
              qs.wrong.push({
                q,
                questionAr: q.questionAr,
                correct: (q.pairs || []).map((p) => `${p.en} = ${p.ar}`).join(' | '),
                explanationAr: q.explanationAr
              });
              playGameSound('bad');
            }
          }
          renderQuizSection();
        } else {
          m.mistakes += 1;
          m.wrongPair = { en: m.selectedEn, ar: m.selectedAr };
          m.selectedEn = null;
          m.selectedAr = null;
          renderQuizSection();
          setTimeout(() => {
            if (state.quizState?.matching) {
              state.quizState.matching.wrongPair = null;
              renderQuizSection();
            }
          }, 420);
        }
      } else {
        renderQuizSection();
      }
    });
  });

  document.getElementById('reshuffleQuizBtn')?.addEventListener('click', () => {
    if (!unit) return;
    initQuizState(unit);
    renderQuizSection();
    showToast(`تم تجهيز نموذج اختبار جديد #${state.quizState.attemptNumber} بأسئلة مختلفة ✓`);
  });

  document.getElementById('nextQuizBtn')?.addEventListener('click', advanceQuiz);
}

function advanceQuiz() {
  const qs = state.quizState;
  if (!qs) return;

  if (qs.currentIndex < qs.questions.length - 1) {
    qs.currentIndex += 1;
    qs.answered = false;
    qs.selectedOption = null;
    qs.matching = null;
  } else {
    qs.finished = true;
    trackStudyEvent('quizzesCompleted');
    const total = qs.questions.length;
    const percent = Math.round((qs.score / total) * 100);
    if (!qs.retry) {
      const prev = state.progress.quizScores[qs.unitId];
      state.progress.quizScores[qs.unitId] = {
        bestScore: prev ? Math.max(prev.bestScore, qs.score) : qs.score,
        total,
        bestPercent: prev ? Math.max(prev.bestPercent, percent) : percent,
        attempts: (prev?.attempts || 0) + 1,
        lastUpdated: Date.now()
      };
      saveProgress();
      updateHomeStats();
    }
    game.quizzes = (game.quizzes || 0) + (qs.retry ? 0 : 1);
    if (percent === 100 && !qs.retry) game.perfect = (game.perfect || 0) + 1;
    quizXp(qs, qs.retry ? 5 : percent === 100 ? 30 : 10);
    if (percent >= 70) {
      gameCelebrate(percent === 100 ? 'big' : 'medium');
      playGameSound('win');
    }
    gameCheckBadges();
    saveGame();
    renderEngagement();
  }

  renderQuizSection();
}

/* ==========================================================================
   نافذة الكتاب والملفات الصوتية
   ========================================================================== */

async function openResourcesModal(focusUnitId = null) {
  if (!state.data) return;
  const targetUnitId = typeof focusUnitId === 'number' ? focusUnitId : null;
  el.modalBookTitle.textContent = state.data.bookTitle || 'كتاب اللغة الإنجليزية - الصف الثاني المتوسط';
  refreshOfflineCacheStatus();

  const localRecord = await loadLocalBookPdf();
  state.localBookMeta = localRecord ? { name: localRecord.name, size: localRecord.size } : null;

  const effectiveUrl = getEffectiveBookUrl();
  const hasBook = Boolean(state.localBookMeta || effectiveUrl);

  el.customBookUrlInput.value = state.progress.customBookUrl || state.data.bookUrl || '';
  const currentOffset = getPdfPageOffset();
  if (el.pdfPageOffsetInput) el.pdfPageOffsetInput.value = String(currentOffset);
  if (el.pdfOffsetHint) {
    el.pdfOffsetHint.textContent = `مثال: الوحدة 6 (ص 48 في الكتاب) ← تفتح في PDF عند ص ${Math.max(1, 48 + currentOffset)}`;
  }
  el.bookStatusBadge.textContent = state.localBookMeta
    ? 'ملف محلي جاهز ✓'
    : effectiveUrl
      ? 'الكتاب مرتبط وجاهز ✓'
      : 'غير مرتبط بعد';
  el.bookStatusBadge.classList.toggle('ready', hasBook);
  el.clearCustomBookUrlBtn.classList.toggle('hidden', !state.progress.customBookUrl);

  if (state.localBookMeta) {
    el.localBookFileMeta.textContent = `✓ ${state.localBookMeta.name} (${formatFileSizeMb(state.localBookMeta.size)}) — محفوظ على جهازك`;
    el.removeLocalBookBtn.classList.remove('hidden');
  } else {
    el.localBookFileMeta.textContent = 'لم يتم اختيار ملف محلي بعد (الكتاب الرسمي مرتبط بالفعل عبر Google Drive ويمكنك أيضاً حفظ نسخة محلية)';
    el.removeLocalBookBtn.classList.add('hidden');
  }

  el.modalUnitAudioList.innerHTML = (state.data.units || [])
    .map((u) => {
      const tracks = u.audioTracks || [];
      const hasGuide = Boolean((u.guidePdfUrl || '').trim());
      const isOpen = targetUnitId === u.id ? ' open' : '';
      return `
        <details class="unit-audio-accordion" id="modalAudioUnit_${u.id}"${isOpen}>
          <summary class="unit-audio-summary">
            <div class="unit-audio-info">
              <div class="unit-audio-title"><span class="ltr" dir="ltr">${escapeHtml(u.number)}</span> — ${escapeHtml(u.titleAr)}</div>
              <div class="unit-audio-sub">صفحات الكتاب: ${escapeHtml(u.bookPageRange)} • 🎧 ${tracks.length} مقاطع صوتية أصلية من الكتاب</div>
            </div>
            <span class="status-pill ready">عرض الصوتيات ▾</span>
          </summary>
          <div class="unit-audio-accordion-body">
            ${tracks.map(renderBookAudioTrackRowHtml).join('')}
            <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:4px;">
              ${
                hasGuide
                  ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(u.guidePdfUrl)}" target="_blank" rel="noopener noreferrer">دليل المفردات PDF</a>`
                  : ''
              }
              <button type="button" class="btn btn-outline btn-sm" data-modal-go-unit="${u.id}">فتح ${escapeHtml(u.number)}</button>
            </div>
          </div>
        </details>
      `;
    })
    .join('');

  bindBookAudioPlayers(el.modalUnitAudioList);

  el.modalUnitAudioList.querySelectorAll('[data-modal-go-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeResourcesModal();
      openUnit(Number(btn.dataset.modalGoUnit), 'vocab');
    });
  });

  el.resourcesModal.classList.remove('hidden');

  if (targetUnitId) {
    requestAnimationFrame(() => {
      document.getElementById(`modalAudioUnit_${targetUnitId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

function closeResourcesModal() {
  pauseAllBookAudio();
  el.resourcesModal.classList.add('hidden');
}

/* ==========================================================================
   نافذة إرسال الملاحظات (كتابي + إملاء صوتي + تسجيل صوتي) ونافذة التقييم (1-5)
   ========================================================================== */

const RATING_LABELS = {
  1: '1 / 5 — يحتاج تحسيناً كبيراً',
  2: '2 / 5 — مقبول ويمكن تطويره',
  3: '3 / 5 — جيد ومفيد',
  4: '4 / 5 — ممتاز جداً',
  5: '5 / 5 — رائع جداً! شكراً لك ⭐'
};

function getAppVersionLabel() {
  const title = state.data?.meta?.appTitleAr || 'Super Goal 2';
  const badge = state.data?.meta?.editionBadgeAr || '(تجريبي — v1.0)';
  return `${title} ${badge}`;
}

function getFeedbackEmail() {
  return (state.data?.meta?.feedbackEmail || '').trim();
}

function formatTimerMMSS(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function getVoiceNoteFile() {
  if (!state.feedbackAudioBlob) return null;
  const mime = state.feedbackAudioBlob.type || 'audio/webm';
  const ext = mime.includes('mp4') ? 'm4a' : mime.includes('ogg') ? 'ogg' : 'webm';
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
  return new File([state.feedbackAudioBlob], `super-goal-2-voice-note-${stamp}.${ext}`, { type: mime });
}

function triggerDownloadVoiceNote() {
  const file = getVoiceNoteFile();
  if (!file || !state.feedbackAudioUrl) return null;
  const a = document.createElement('a');
  a.href = state.feedbackAudioUrl;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  return file.name;
}

function updateVoiceNoteUI() {
  const hasAudio = Boolean(state.feedbackAudioBlob && state.feedbackAudioUrl);
  el.voiceNotePreview?.classList.toggle('hidden', !hasAudio);
  el.downloadVoiceNoteBtn?.classList.toggle('hidden', !hasAudio);
  el.clearVoiceNoteBtn?.classList.toggle('hidden', !hasAudio);

  if (el.shareFeedbackNativeBtn) {
    let canShareFiles = false;
    if (hasAudio && navigator.share && navigator.canShare) {
      try {
        const testFile = getVoiceNoteFile();
        canShareFiles = Boolean(testFile && navigator.canShare({ files: [testFile] }));
      } catch {
        canShareFiles = false;
      }
    }
    el.shareFeedbackNativeBtn.classList.toggle('hidden', !canShareFiles);
  }
}

function clearVoiceNoteRecording() {
  if (state.feedbackAudioUrl) {
    URL.revokeObjectURL(state.feedbackAudioUrl);
    state.feedbackAudioUrl = null;
  }
  state.feedbackAudioBlob = null;
  state.feedbackChunks = [];
  if (el.voiceNoteAudio) el.voiceNoteAudio.src = '';
  el.voiceRecordTimer?.classList.add('hidden');
  updateVoiceNoteUI();
}

function stopVoiceNoteRecorder() {
  if (state.feedbackRecordTimer) {
    clearInterval(state.feedbackRecordTimer);
    state.feedbackRecordTimer = null;
  }
  if (state.feedbackRecorder && state.feedbackRecorder.state !== 'inactive') {
    try {
      state.feedbackRecorder.stop();
    } catch {
      // ignore
    }
  }
  if (state.feedbackStream) {
    state.feedbackStream.getTracks().forEach((t) => t.stop());
    state.feedbackStream = null;
  }
  if (el.recordVoiceNoteBtn) {
    el.recordVoiceNoteBtn.classList.remove('btn-recording');
    el.recordVoiceNoteBtn.textContent = '🎙️ بدء تسجيل صوتي';
  }
}

async function toggleVoiceNoteRecording() {
  if (state.feedbackRecorder && state.feedbackRecorder.state === 'recording') {
    stopVoiceNoteRecorder();
    return;
  }

  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    showToast('متصفحك لا يدعم تسجيل الصوت المباشر. يمكنك استخدام زر «إملاء صوتي إلى نص» أو الكتابة.');
    return;
  }

  stopAllPlayback();
  stopFeedbackDictation();
  clearVoiceNoteRecording();

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.feedbackStream = stream;
    state.feedbackChunks = [];

    const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    const supportedType = preferredTypes.find((t) => MediaRecorder.isTypeSupported?.(t)) || '';
    const recorder = supportedType ? new MediaRecorder(stream, { mimeType: supportedType }) : new MediaRecorder(stream);
    state.feedbackRecorder = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) state.feedbackChunks.push(e.data);
    };

    recorder.onstop = () => {
      if (state.feedbackChunks.length) {
        const blob = new Blob(state.feedbackChunks, { type: recorder.mimeType || 'audio/webm' });
        state.feedbackAudioBlob = blob;
        state.feedbackAudioUrl = URL.createObjectURL(blob);
        if (el.voiceNoteAudio) el.voiceNoteAudio.src = state.feedbackAudioUrl;
        updateVoiceNoteUI();
        showToast('تم حفظ التسجيل الصوتي ✓ يمكنك الاستماع له أو إرساله الآن.');
      }
      state.feedbackRecorder = null;
    };

    recorder.start();
    state.feedbackRecordSeconds = 0;
    if (el.voiceRecordTimer) {
      el.voiceRecordTimer.textContent = '00:00';
      el.voiceRecordTimer.classList.remove('hidden');
    }
    if (el.recordVoiceNoteBtn) {
      el.recordVoiceNoteBtn.classList.add('btn-recording');
      el.recordVoiceNoteBtn.textContent = '⏹ إيقاف التسجيل';
    }
    state.feedbackRecordTimer = setInterval(() => {
      state.feedbackRecordSeconds += 1;
      if (el.voiceRecordTimer) {
        el.voiceRecordTimer.textContent = formatTimerMMSS(state.feedbackRecordSeconds);
      }
      if (state.feedbackRecordSeconds >= 120) {
        stopVoiceNoteRecorder();
        showToast('تم إيقاف التسجيل تلقائياً عند دقيقتين.');
      }
    }, 1000);
  } catch (err) {
    console.warn('Voice note recording failed:', err);
    stopVoiceNoteRecorder();
    showToast('تعذر الوصول إلى الميكروفون. يرجى السماح بإذن الميكروفون في المتصفح.');
  }
}

function stopFeedbackDictation() {
  if (state.feedbackDictation) {
    try {
      state.feedbackDictation.abort();
    } catch {
      // ignore
    }
    state.feedbackDictation = null;
  }
  if (el.dictateFeedbackBtn) {
    el.dictateFeedbackBtn.classList.remove('btn-recording');
    el.dictateFeedbackBtn.textContent = '🎤 إملاء صوتي إلى نص';
  }
}

function toggleFeedbackDictation() {
  if (state.feedbackDictation) {
    stopFeedbackDictation();
    return;
  }
  if (!SpeechRecognitionAPI) {
    showToast('متصفحك لا يدعم الإملاء الصوتي إلى نص. يمكنك استخدام زر «بدء تسجيل صوتي» أو الكتابة.');
    return;
  }

  stopAllPlayback();
  stopListening();

  const rec = new SpeechRecognitionAPI();
  rec.lang = 'ar-SA';
  rec.interimResults = false;
  rec.continuous = false;
  state.feedbackDictation = rec;

  if (el.dictateFeedbackBtn) {
    el.dictateFeedbackBtn.classList.add('btn-recording');
    el.dictateFeedbackBtn.textContent = '⏹ جاري الاستماع...';
  }

  rec.onresult = (event) => {
    const transcript = (event.results?.[0]?.[0]?.transcript || '').trim();
    if (transcript && el.feedbackTextInput) {
      const current = el.feedbackTextInput.value.trim();
      el.feedbackTextInput.value = current ? `${current}\n${transcript}` : transcript;
      showToast('تم تحويل كلامك إلى نص ✓');
    }
  };

  rec.onerror = () => {
    showToast('تعذر التقاط الصوت. تأكد من إذن الميكروفون وتحدث بوضوح.');
    stopFeedbackDictation();
  };

  rec.onend = () => {
    stopFeedbackDictation();
  };

  try {
    rec.start();
  } catch {
    stopFeedbackDictation();
  }
}

function saveFeedbackToLocalLog(entry) {
  try {
    const raw = localStorage.getItem(FEEDBACK_LOG_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.unshift({ ...entry, createdAt: new Date().toISOString() });
    localStorage.setItem(FEEDBACK_LOG_KEY, JSON.stringify(list.slice(0, 30)));
  } catch {
    // ignore storage errors
  }
}

function buildFeedbackEmailPayload(audioFilename = '') {
  const type = el.feedbackTypeSelect?.value || 'ملاحظة عامة';
  const unitLabel = el.feedbackUnitSelect?.value || 'عام (البرنامج بالكامل)';
  const text = (el.feedbackTextInput?.value || '').trim();
  const appVer = getAppVersionLabel();

  const subject = `[${appVer}] ${type} — ${unitLabel}`;
  const lines = [
    `البرنامج: ${appVer}`,
    `نوع الملاحظة: ${type}`,
    `القسم / الوحدة: ${unitLabel}`,
    ''
  ];
  if (text) {
    lines.push('الملاحظة الكتابية:', text, '');
  }
  if (audioFilename) {
    lines.push(`ملاحظة صوتية مرفقة: ${audioFilename}`, '(يرجى إرفاق ملف التسجيل الصوتي الذي تم تحميله مع هذه الرسالة)', '');
  }
  return { subject, body: lines.join('\n') };
}

function openMailtoLink(subject, body) {
  const to = getFeedbackEmail();
  const href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
}

function submitFeedbackViaEmail() {
  const text = (el.feedbackTextInput?.value || '').trim();
  const hasAudio = Boolean(state.feedbackAudioBlob);
  if (!text && !hasAudio) {
    showToast('يرجى كتابة ملاحظتك أو تسجيل ملاحظة صوتية أولاً.');
    return;
  }

  let downloadedName = '';
  if (hasAudio) {
    downloadedName = triggerDownloadVoiceNote() || 'voice-note.webm';
  }

  const payload = buildFeedbackEmailPayload(downloadedName);
  saveFeedbackToLocalLog({
    type: el.feedbackTypeSelect?.value,
    unit: el.feedbackUnitSelect?.value,
    text,
    hasAudio
  });

  if (isSupabaseConfigured()) {
    supabaseInsert('feedback_entries', {
      entry_kind: 'feedback',
      category: el.feedbackTypeSelect?.value || null,
      unit_label: el.feedbackUnitSelect?.value || null,
      message: text || null,
      has_voice_note: hasAudio,
      app_version: getAppVersionLabel()
    }).catch(() => {});
  }

  openMailtoLink(payload.subject, payload.body);
  showToast(
    hasAudio
      ? 'تم تحميل التسجيل الصوتي وفتح البريد — أرفق الملف الصوتي واضغط إرسال ✓'
      : 'تم فتح تطبيق البريد لإرسال ملاحظتك ✓'
  );
}

async function shareFeedbackWithVoiceNote() {
  const file = getVoiceNoteFile();
  if (!file || !navigator.share) return;
  const payload = buildFeedbackEmailPayload(file.name);
  saveFeedbackToLocalLog({
    type: el.feedbackTypeSelect?.value,
    unit: el.feedbackUnitSelect?.value,
    text: (el.feedbackTextInput?.value || '').trim(),
    hasAudio: true
  });
  try {
    await navigator.share({
      title: payload.subject,
      text: payload.body,
      files: [file]
    });
    showToast('تمت مشاركة الملاحظة والتسجيل الصوتي ✓');
  } catch (err) {
    if (err?.name !== 'AbortError') {
      submitFeedbackViaEmail();
    }
  }
}

function openFeedbackModal() {
  if (el.feedbackUnitSelect) {
    if (state.currentUnitId) {
      el.feedbackUnitSelect.value = `Unit ${state.currentUnitId}`;
    } else {
      el.feedbackUnitSelect.value = 'عام (البرنامج بالكامل)';
    }
  }
  updateVoiceNoteUI();
  el.feedbackModal?.classList.remove('hidden');
}

function closeFeedbackModal() {
  stopVoiceNoteRecorder();
  stopFeedbackDictation();
  el.feedbackModal?.classList.add('hidden');
}

function loadSavedRating() {
  try {
    const raw = localStorage.getItem(RATING_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function updateFooterRatingBadge() {
  if (!el.footerRatingBadge) return;
  const saved = loadSavedRating();
  if (saved && saved.stars >= 1 && saved.stars <= 5) {
    el.footerRatingBadge.textContent = `${saved.stars} / 5 ★`;
    el.footerRatingBadge.classList.remove('hidden');
  } else {
    el.footerRatingBadge.classList.add('hidden');
  }
}

function setSelectedStars(stars) {
  state.selectedRating = stars;
  el.starRatingRow?.querySelectorAll('[data-star]').forEach((btn) => {
    const val = Number(btn.dataset.star);
    const active = val <= stars;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(val === stars));
  });
  if (el.ratingLabelText) {
    el.ratingLabelText.textContent = RATING_LABELS[stars] || 'اختر عدد النجوم من 1 إلى 5';
  }
}

function openRatingModal() {
  const saved = loadSavedRating();
  setSelectedStars(saved?.stars || 0);
  if (el.ratingCommentInput) {
    el.ratingCommentInput.value = saved?.comment || '';
  }
  el.ratingModal?.classList.remove('hidden');
}

function closeRatingModal() {
  el.ratingModal?.classList.add('hidden');
}

function saveRatingLocal(stars, comment) {
  try {
    localStorage.setItem(
      RATING_STORAGE_KEY,
      JSON.stringify({ stars, comment, updatedAt: new Date().toISOString() })
    );
  } catch {
    // ignore
  }
  updateFooterRatingBadge();
}

function submitRating(sendEmail = false) {
  const stars = state.selectedRating;
  if (!stars || stars < 1 || stars > 5) {
    showToast('اختر تقييمك من 1 إلى 5 نجوم أولاً ⭐');
    return;
  }
  const comment = (el.ratingCommentInput?.value || '').trim();
  saveRatingLocal(stars, comment);

  if (isSupabaseConfigured()) {
    supabaseInsert('feedback_entries', {
      entry_kind: 'rating',
      stars,
      message: comment || null,
      app_version: getAppVersionLabel()
    }).catch(() => {});
  }

  if (sendEmail) {
    const appVer = getAppVersionLabel();
    const starIcons = '★'.repeat(stars) + '☆'.repeat(5 - stars);
    const subject = `[${appVer}] تقييم البرنامج: ${stars} من 5`;
    const body = [
      `البرنامج: ${appVer}`,
      `التقييم: ${starIcons} (${stars} من 5)`,
      comment ? `\nتعليق المستخدم:\n${comment}` : ''
    ].join('\n');
    openMailtoLink(subject, body);
    showToast(`شكراً لتقييمك (${stars}/5)! تم فتح البريد لإرسال التقييم ⭐`);
  } else {
    showToast(`شكراً لك! تم حفظ تقييمك (${stars} من 5) ⭐`);
  }
  closeRatingModal();
}

/* ==========================================================================
   قاعدة البيانات (Supabase) + النشرة البريدية الخاصة + تسجيل الطلاب والمعلمين + عدّاد الزيارات
   ========================================================================== */

function getSupabaseConfig() {
  const url = (state.data?.meta?.supabaseUrl || '').trim().replace(/\/+$/, '');
  const anonKey = (state.data?.meta?.supabaseAnonKey || '').trim();
  return { url, anonKey };
}

function isSupabaseConfigured() {
  const { url, anonKey } = getSupabaseConfig();
  return Boolean(url && anonKey);
}

function buildSupabaseHeaders(apiKey, extra = {}) {
  const headers = {
    apikey: apiKey,
    'Content-Type': 'application/json',
    ...extra
  };
  // المفاتيح الجديدة (sb_publishable_...) تُرسل في apikey فقط، بينما المفاتيح القديمة (JWT) تحتاج Authorization
  if (apiKey.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${apiKey}`;
  }
  return headers;
}

async function supabaseInsert(table, row) {
  const { url, anonKey } = getSupabaseConfig();
  if (!url || !anonKey) return false;
  try {
    const res = await fetch(`${url}/rest/v1/${encodeURIComponent(table)}`, {
      method: 'POST',
      headers: buildSupabaseHeaders(anonKey, { Prefer: 'return=minimal' }),
      body: JSON.stringify(row)
    });
    // 201 Created أو 409 Conflict (مثلاً إيميل مشترك مسبقاً) تُعامل بنجاح
    return res.ok || res.status === 409;
  } catch {
    return false;
  }
}

async function supabaseRpc(fnName, payload = {}) {
  const { url, anonKey } = getSupabaseConfig();
  if (!url || !anonKey) return null;
  try {
    const res = await fetch(`${url}/rest/v1/rpc/${encodeURIComponent(fnName)}`, {
      method: 'POST',
      headers: buildSupabaseHeaders(anonKey),
      body: JSON.stringify(payload)
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function sendPrivateToOwnerInbox(subject, fields) {
  const email = getFeedbackEmail();
  if (!email) return false;
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        ...fields
      })
    });
    if (!res.ok) return false;
    const data = await res.json().catch(() => ({}));
    return data.success === true || data.success === 'true';
  } catch {
    return false;
  }
}

async function hitAbacusCounter(key) {
  try {
    const res = await fetch(
      `https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${encodeURIComponent(key)}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data?.value === 'number' ? data.value : null;
  } catch {
    return null;
  }
}

async function getAbacusCounter(key) {
  try {
    const res = await fetch(
      `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${encodeURIComponent(key)}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data?.value === 'number' ? data.value : null;
  } catch {
    return null;
  }
}

function incrementLocalVisits() {
  try {
    const next = Number(localStorage.getItem(LOCAL_VISITS_KEY) || '0') + 1;
    localStorage.setItem(LOCAL_VISITS_KEY, String(next));
    return next;
  } catch {
    return 1;
  }
}

function getLocalVisits() {
  try {
    return Number(localStorage.getItem(LOCAL_VISITS_KEY) || '0');
  } catch {
    return 0;
  }
}

async function trackVisitOncePerSession() {
  try {
    if (sessionStorage.getItem(SESSION_VISIT_KEY)) return;
    sessionStorage.setItem(SESSION_VISIT_KEY, '1');
  } catch {
    // continue even if sessionStorage is unavailable
  }

  incrementLocalVisits();

  if (isSupabaseConfigured()) {
    await supabaseRpc('increment_visit').catch(() => null);
  } else {
    await hitAbacusCounter('visits');
  }
}

function loadLocalList(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function appendLocalList(key, item, maxItems = 100) {
  try {
    const list = loadLocalList(key);
    list.unshift(item);
    localStorage.setItem(key, JSON.stringify(list.slice(0, maxItems)));
  } catch {
    // ignore storage errors
  }
}

function loadMyProfile() {
  try {
    const raw = localStorage.getItem(MY_PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function updateRegisterButtonLabels() {
  const profile = loadMyProfile();
  if (el.heroRegisterBtn) {
    const sp = el.heroRegisterBtn.querySelector('span');
    if (sp) {
      sp.textContent = profile
        ? `مسجّل (${profile.role || 'عضو'}) — تعديل`
        : 'تسجيل اختياري (طالب / معلم)';
    }
  }
  if (el.footerRegisterBtn) {
    const sp = el.footerRegisterBtn.querySelector('span');
    if (sp) {
      sp.textContent = profile
        ? `بياناتي (${profile.role || 'عضو'})`
        : 'تسجيل (اختياري)';
    }
  }
}

function selectRegisterRole(role) {
  state.selectedRole = role === 'معلم' ? 'معلم' : 'طالب';
  el.registerRoleRow?.querySelectorAll('[data-role]').forEach((btn) => {
    btn.classList.toggle('is-selected', btn.dataset.role === state.selectedRole);
  });
}

function openRegisterModal() {
  const existing = loadMyProfile();
  selectRegisterRole(existing?.role || 'طالب');
  if (el.registerNameInput) el.registerNameInput.value = existing?.name || '';
  if (el.registerEmailInput) el.registerEmailInput.value = existing?.email || '';
  if (el.registerPhoneInput) el.registerPhoneInput.value = existing?.phone || '';
  if (el.registerNewsletterCheck) {
    el.registerNewsletterCheck.checked = existing ? Boolean(existing.newsletter) : false;
  }
  el.registerModal?.classList.remove('hidden');
}

function closeRegisterModal() {
  el.registerModal?.classList.add('hidden');
}

function isValidEmailAddress(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  const role = state.selectedRole || 'طالب';
  const name = (el.registerNameInput?.value || '').trim();
  const email = (el.registerEmailInput?.value || '').trim();
  const phone = (el.registerPhoneInput?.value || '').trim();
  const newsletter = Boolean(el.registerNewsletterCheck?.checked);

  if (email && !isValidEmailAddress(email)) {
    showToast('صيغة البريد الإلكتروني غير صحيحة — عدّله أو اتركه فارغاً لأنه اختياري.');
    return;
  }

  const record = {
    role,
    name,
    email,
    phone,
    newsletter,
    createdAt: new Date().toISOString()
  };

  if (el.submitRegisterBtn) {
    el.submitRegisterBtn.disabled = true;
    el.submitRegisterBtn.textContent = 'جاري الحفظ...';
  }

  try {
    try {
      localStorage.setItem(MY_PROFILE_KEY, JSON.stringify(record));
    } catch {
      // ignore
    }
    appendLocalList(REGISTER_STORAGE_KEY, record);

    let savedRemotely = false;
    if (isSupabaseConfigured()) {
      savedRemotely = await supabaseInsert('registrations', {
        role,
        full_name: name || null,
        email: email || null,
        phone: phone || null,
        newsletter_opt_in: newsletter,
        app_version: getAppVersionLabel()
      });
      if (newsletter && email) {
        await supabaseInsert('newsletter_subscribers', {
          email,
          source: 'registration',
          app_version: getAppVersionLabel()
        }).catch(() => {});
      }
    } else {
      await hitAbacusCounter('registrations');
      if (newsletter && email) {
        await hitAbacusCounter('newsletter');
      }
    }

    if (newsletter && email) {
      await Promise.allSettled([
        sendPrivateToOwnerInbox(`[${getAppVersionLabel()}] اشتراك جديد في النشرة البريدية (${role})`, {
          الصفة: role,
          الاسم: name || '—',
          البريد_الإلكتروني: email,
          رقم_الجوال: phone || '—',
          المصدر: 'التسجيل الاختياري + النشرة البريدية',
          الإصدار: getAppVersionLabel()
        }),
        syncNewsletterToGoogleSheet({
          type: 'newsletter',
          email,
          name: name || '',
          role,
          phone: phone || '',
          source: 'registration',
          app_version: getAppVersionLabel(),
          created_at: record.createdAt
        })
      ]);
    } else if (!isSupabaseConfigured()) {
      savedRemotely = await sendPrivateToOwnerInbox(
        `[${getAppVersionLabel()}] تسجيل جديد (${role})`,
        {
          الصفة: role,
          الاسم: name || '—',
          البريد_الإلكتروني: email || '—',
          رقم_الجوال: phone || '—',
          اشتراك_النشرة_البريدية: 'لا',
          الإصدار: getAppVersionLabel()
        }
      );
    }

    if (newsletter && email) {
      appendLocalList(NEWSLETTER_STORAGE_KEY, { email, source: 'registration', createdAt: record.createdAt });
    }

    updateRegisterButtonLabels();
    closeRegisterModal();
    showToast(
      savedRemotely
        ? 'تم حفظ بياناتك وإرسالها بسرية للمشرف ✓ شكراً لك!'
        : 'تم حفظ بياناتك بنجاح ✓ شكراً لمشاركتك!'
    );
  } finally {
    if (el.submitRegisterBtn) {
      el.submitRegisterBtn.disabled = false;
      el.submitRegisterBtn.textContent = '✓ حفظ وإرسال البيانات';
    }
  }
}

async function syncNewsletterToGoogleSheet(payload) {
  const webhookUrl = (state.data?.meta?.newsletterSheetWebhookUrl || '').trim();
  if (!webhookUrl || !/^https?:\/\//i.test(webhookUrl)) return false;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    return true;
  } catch {
    return false;
  }
}

async function handleNewsletterSubmit(e) {
  e.preventDefault();
  const email = (el.newsletterEmailInput?.value || '').trim();

  if (!isValidEmailAddress(email)) {
    if (el.newsletterStatusMsg) {
      el.newsletterStatusMsg.textContent = 'يرجى إدخال بريد إلكتروني صحيح للاشتراك.';
      el.newsletterStatusMsg.classList.remove('hidden');
      el.newsletterStatusMsg.classList.add('is-error');
    }
    return;
  }

  if (el.newsletterSubmitBtn) {
    el.newsletterSubmitBtn.disabled = true;
    el.newsletterSubmitBtn.textContent = 'جاري الاشتراك...';
  }

  try {
    const entry = { email, source: 'footer', createdAt: new Date().toISOString() };
    appendLocalList(NEWSLETTER_STORAGE_KEY, entry);

    const tasks = [
      sendPrivateToOwnerInbox(`[${getAppVersionLabel()}] اشتراك جديد في النشرة البريدية`, {
        البريد_الإلكتروني: email,
        المصدر: 'النشرة البريدية أسفل الصفحة',
        التاريخ: entry.createdAt,
        الإصدار: getAppVersionLabel()
      }),
      syncNewsletterToGoogleSheet({
        type: 'newsletter',
        email,
        source: 'footer',
        app_version: getAppVersionLabel(),
        created_at: entry.createdAt
      })
    ];

    if (isSupabaseConfigured()) {
      tasks.push(
        supabaseInsert('newsletter_subscribers', {
          email,
          source: 'footer',
          app_version: getAppVersionLabel()
        })
      );
    } else {
      tasks.push(hitAbacusCounter('newsletter'));
    }

    await Promise.allSettled(tasks);

    if (el.newsletterEmailInput) el.newsletterEmailInput.value = '';
    if (el.newsletterStatusMsg) {
      el.newsletterStatusMsg.textContent =
        'تم تسجيل اشتراكك في النشرة البريدية بنجاح ✓ بريدك محفوظ بسرية تامة ولا يظهر للآخرين.';
      el.newsletterStatusMsg.classList.remove('hidden', 'is-error');
    }
    showToast('تم الاشتراك في النشرة البريدية بنجاح ✓');
  } finally {
    if (el.newsletterSubmitBtn) {
      el.newsletterSubmitBtn.disabled = false;
      el.newsletterSubmitBtn.textContent = 'اشتراك';
    }
  }
}

/* ==========================================================================
   عدّاد وقت الدراسة النشط وتحليلات المؤثرات (حسب القسم والوحدة)
   ========================================================================== */

const SECTION_LABELS_AR = {
  conversation: 'الاستماع والمحادثة',
  vocab: 'المفردات والنطق',
  grammar: 'القواعد',
  quiz: 'الاختبار السريع',
  extras: 'دروس إضافية',
  home: 'الصفحة الرئيسية'
};

function createEmptySectionMap() {
  return { home: 0, conversation: 0, vocab: 0, grammar: 0, extras: 0, quiz: 0 };
}

function createEmptyEventsMap() {
  return { audioPlays: 0, micAttempts: 0, micCorrect: 0, quizzesCompleted: 0, bookOpens: 0 };
}

function getLocalDateKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getOrCreateDeviceId() {
  try {
    let id = localStorage.getItem(DEVICE_ID_KEY);
    if (!id) {
      id = `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
      localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
  } catch {
    return `dev_${Math.random().toString(36).slice(2, 10)}`;
  }
}

const CURRENT_STUDY_SESSION_ID = `ses_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

function createDefaultStudyAnalytics() {
  return {
    totalSeconds: 0,
    todayDate: getLocalDateKey(),
    todaySeconds: 0,
    sessionsCount: 0,
    bySection: createEmptySectionMap(),
    byUnit: { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0, '6': 0 },
    events: createEmptyEventsMap(),
    pendingDelta: {
      totalSeconds: 0,
      bySection: createEmptySectionMap(),
      byUnit: {},
      events: createEmptyEventsMap()
    }
  };
}

function loadStudyAnalytics() {
  const base = createDefaultStudyAnalytics();
  try {
    const raw = localStorage.getItem(STUDY_ANALYTICS_KEY);
    if (!raw) return base;
    const p = JSON.parse(raw);
    const today = getLocalDateKey();
    const sameDay = p.todayDate === today;
    return {
      totalSeconds: Number(p.totalSeconds || 0),
      todayDate: today,
      todaySeconds: sameDay ? Number(p.todaySeconds || 0) : 0,
      sessionsCount: Number(p.sessionsCount || 0),
      bySection: { ...createEmptySectionMap(), ...(p.bySection || {}) },
      byUnit: { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0, '6': 0, ...(p.byUnit || {}) },
      events: { ...createEmptyEventsMap(), ...(p.events || {}) },
      pendingDelta: {
        totalSeconds: Number(p.pendingDelta?.totalSeconds || 0),
        bySection: { ...createEmptySectionMap(), ...(p.pendingDelta?.bySection || {}) },
        byUnit: { ...(p.pendingDelta?.byUnit || {}) },
        events: { ...createEmptyEventsMap(), ...(p.pendingDelta?.events || {}) }
      }
    };
  } catch {
    return base;
  }
}

let studyAnalytics = loadStudyAnalytics();
let studySessionCounted = false;
let studyLastActivityAt = Date.now();
let studyTrackerInterval = null;
let studySyncInterval = null;
let studyTicksSinceSave = 0;
let lastOwnerAnalyticsSnapshot = null;

function saveStudyAnalytics() {
  try {
    localStorage.setItem(STUDY_ANALYTICS_KEY, JSON.stringify(studyAnalytics));
  } catch {
    // ignore storage quota errors
  }
}

function formatStudyDurationAr(totalSeconds) {
  const sec = Math.max(0, Math.round(Number(totalSeconds || 0)));
  if (sec < 60) return `${sec} ث`;
  const mins = Math.floor(sec / 60);
  const remSec = sec % 60;
  if (mins < 60) {
    return mins < 10 && remSec > 0 ? `${mins} د ${remSec} ث` : `${mins} د`;
  }
  const hrs = Math.floor(mins / 60);
  const remMin = mins % 60;
  return remMin > 0 ? `${hrs} س ${remMin} د` : `${hrs} س`;
}

function getTopSectionLabel(bySection) {
  const entries = Object.entries(bySection || {})
    .filter(([k, v]) => k !== 'home' && Number(v || 0) > 0)
    .sort((a, b) => Number(b[1]) - Number(a[1]));
  if (entries.length) {
    return SECTION_LABELS_AR[entries[0][0]] || entries[0][0];
  }
  return Number(bySection?.home || 0) > 0 ? SECTION_LABELS_AR.home : '—';
}

function updateStudyTimeStripDom() {
  const todayEl = document.getElementById('statStudyToday');
  const totalEl = document.getElementById('statStudyTotal');
  const topEl = document.getElementById('statTopSection');
  if (todayEl) todayEl.textContent = formatStudyDurationAr(studyAnalytics.todaySeconds);
  if (totalEl) totalEl.textContent = formatStudyDurationAr(studyAnalytics.totalSeconds);
  if (topEl) topEl.textContent = getTopSectionLabel(studyAnalytics.bySection);
}

function trackStudyEvent(eventName) {
  if (!eventName || !(eventName in studyAnalytics.events)) return;
  studyLastActivityAt = Date.now();
  studyAnalytics.events[eventName] = Number(studyAnalytics.events[eventName] || 0) + 1;
  studyAnalytics.pendingDelta.events[eventName] = Number(studyAnalytics.pendingDelta.events[eventName] || 0) + 1;
  saveStudyAnalytics();
}

function isAnyAppAudioPlaying() {
  if (state.activeAudio && !state.activeAudio.paused && !state.activeAudio.ended) return true;
  if ('speechSynthesis' in window && window.speechSynthesis.speaking) return true;
  const audios = document.querySelectorAll('audio');
  for (const a of audios) {
    if (!a.paused && !a.ended) return true;
  }
  return false;
}

function markStudyActivity() {
  studyLastActivityAt = Date.now();
}

async function flushStudyAnalyticsToCloud({ useKeepalive = false, minSeconds = 10 } = {}) {
  const delta = studyAnalytics.pendingDelta;
  if (!delta || delta.totalSeconds < minSeconds) return false;
  if (!navigator.onLine) return false;

  const myProfile = loadMyProfile();
  const payload = {
    session_id: CURRENT_STUDY_SESSION_ID,
    device_id: getOrCreateDeviceId(),
    role: myProfile?.role || 'طالب',
    app_version: getAppVersionLabel(),
    total_seconds: delta.totalSeconds,
    sec_home: delta.bySection.home || 0,
    sec_conversation: delta.bySection.conversation || 0,
    sec_vocab: delta.bySection.vocab || 0,
    sec_grammar: delta.bySection.grammar || 0,
    sec_extras: delta.bySection.extras || 0,
    sec_quiz: delta.bySection.quiz || 0,
    unit_seconds: delta.byUnit || {},
    events: delta.events || {}
  };

  // تصفير الدلتا المعلقة مؤقتاً لمنع الازدواج عند الإغلاق السريع، مع استرجاعها عند فشل الإرسال
  const backupDelta = JSON.parse(JSON.stringify(delta));
  studyAnalytics.pendingDelta = {
    totalSeconds: 0,
    bySection: createEmptySectionMap(),
    byUnit: {},
    events: createEmptyEventsMap()
  };
  saveStudyAnalytics();

  let synced = false;
  try {
    const { url, anonKey } = getSupabaseConfig();
    if (url && anonKey) {
      const res = await fetch(`${url}/rest/v1/study_usage_logs`, {
        method: 'POST',
        headers: buildSupabaseHeaders(anonKey, { Prefer: 'return=minimal' }),
        body: JSON.stringify(payload),
        keepalive: useKeepalive
      });
      if (res.ok) synced = true;
    }

    // إرسال نسخة اختيارية إلى Google Sheets Apps Script إذا كان مربوطاً
    const sheetUrl = (state.data?.meta?.newsletterSheetWebhookUrl || '').trim();
    if (sheetUrl) {
      fetch(sheetUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        keepalive: useKeepalive,
        body: JSON.stringify({
          type: 'analytics',
          session_id: payload.session_id,
          role: payload.role,
          total_seconds: payload.total_seconds,
          by_section: backupDelta.bySection,
          by_unit: payload.unit_seconds,
          events: payload.events,
          app_version: payload.app_version,
          created_at: new Date().toISOString()
        })
      }).catch(() => {});
    }
  } catch {
    synced = false;
  }

  if (!synced && !useKeepalive) {
    // إعادة دمج الدلتا لإرسالها لاحقاً بمجرد توفر الشبكة أو جدول Supabase
    studyAnalytics.pendingDelta.totalSeconds += backupDelta.totalSeconds;
    for (const k of Object.keys(backupDelta.bySection || {})) {
      studyAnalytics.pendingDelta.bySection[k] =
        (studyAnalytics.pendingDelta.bySection[k] || 0) + (backupDelta.bySection[k] || 0);
    }
    for (const [uk, uv] of Object.entries(backupDelta.byUnit || {})) {
      studyAnalytics.pendingDelta.byUnit[uk] = (studyAnalytics.pendingDelta.byUnit[uk] || 0) + Number(uv || 0);
    }
    for (const ek of Object.keys(backupDelta.events || {})) {
      studyAnalytics.pendingDelta.events[ek] =
        (studyAnalytics.pendingDelta.events[ek] || 0) + (backupDelta.events[ek] || 0);
    }
    saveStudyAnalytics();
  }
  return synced;
}

function startStudyTimeTracker() {
  if (studyTrackerInterval) return;

  if (!studySessionCounted) {
    studySessionCounted = true;
    studyAnalytics.sessionsCount = Number(studyAnalytics.sessionsCount || 0) + 1;
    saveStudyAnalytics();
  }

  ['pointerdown', 'keydown', 'scroll', 'touchstart', 'click'].forEach((evt) => {
    window.addEventListener(evt, markStudyActivity, { passive: true });
  });

  document.addEventListener(
    'play',
    (e) => {
      if (e.target && e.target.tagName === 'AUDIO') {
        trackStudyEvent('audioPlays');
      }
    },
    true
  );

  updateStudyTimeStripDom();

  studyTrackerInterval = setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const isActive = Date.now() - studyLastActivityAt < 65000 || isAnyAppAudioPlaying();
    if (!isActive) return;

    const today = getLocalDateKey();
    if (studyAnalytics.todayDate !== today) {
      studyAnalytics.todayDate = today;
      studyAnalytics.todaySeconds = 0;
    }

    studyAnalytics.totalSeconds += 1;
    studyAnalytics.todaySeconds += 1;
    studyAnalytics.pendingDelta.totalSeconds += 1;

    const activeSection = state.currentUnitId ? state.currentTab || 'conversation' : 'home';
    studyAnalytics.bySection[activeSection] = Number(studyAnalytics.bySection[activeSection] || 0) + 1;
    studyAnalytics.pendingDelta.bySection[activeSection] =
      Number(studyAnalytics.pendingDelta.bySection[activeSection] || 0) + 1;

    if (state.currentUnitId) {
      const uidKey = String(state.currentUnitId);
      studyAnalytics.byUnit[uidKey] = Number(studyAnalytics.byUnit[uidKey] || 0) + 1;
      studyAnalytics.pendingDelta.byUnit[uidKey] = Number(studyAnalytics.pendingDelta.byUnit[uidKey] || 0) + 1;
    }

    studyTicksSinceSave += 1;
    if (studyTicksSinceSave >= 5) {
      studyTicksSinceSave = 0;
      saveStudyAnalytics();
    }

    updateStudyTimeStripDom();
  }, 1000);

  studySyncInterval = setInterval(() => {
    flushStudyAnalyticsToCloud({ useKeepalive: false, minSeconds: 25 });
  }, 45000);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      saveStudyAnalytics();
      flushStudyAnalyticsToCloud({ useKeepalive: true, minSeconds: 5 });
    } else {
      markStudyActivity();
    }
  });

  window.addEventListener('pagehide', () => {
    saveStudyAnalytics();
    flushStudyAnalyticsToCloud({ useKeepalive: true, minSeconds: 5 });
  });

  window.addEventListener('online', () => {
    flushStudyAnalyticsToCloud({ useKeepalive: false, minSeconds: 5 });
  });
}

function renderOwnerAnalyticsDashboard(snapshot) {
  const container = document.getElementById('ownerAnalyticsCharts');
  if (!container) return;

  const bySection = snapshot.bySection || createEmptySectionMap();
  const byUnit = snapshot.byUnit || {};
  const events = snapshot.events || createEmptyEventsMap();

  const sectionKeys = ['conversation', 'vocab', 'grammar', 'quiz', 'extras', 'home'];
  const totalSecSum = Math.max(
    1,
    sectionKeys.reduce((acc, k) => acc + Number(bySection[k] || 0), 0)
  );
  const sortedSections = sectionKeys
    .map((key) => ({
      key,
      label: SECTION_LABELS_AR[key] || key,
      seconds: Number(bySection[key] || 0)
    }))
    .sort((a, b) => b.seconds - a.seconds);

  const unitList = (state.data?.units || [1, 2, 3, 4, 5, 6].map((id) => ({ id, number: `Unit ${id}`, titleAr: '' }))).map(
    (u) => ({
      id: String(u.id),
      label: `${u.number} — ${u.titleAr || `الوحدة ${u.id}`}`,
      seconds: Number(byUnit[String(u.id)] || 0)
    })
  );
  const totalUnitSum = Math.max(
    1,
    unitList.reduce((acc, u) => acc + u.seconds, 0)
  );
  const sortedUnits = [...unitList].sort((a, b) => b.seconds - a.seconds);

  const micAttempts = Number(events.micAttempts || 0);
  const micCorrect = Number(events.micCorrect || 0);
  const micRate = micAttempts > 0 ? `${Math.round((micCorrect / micAttempts) * 100)}%` : '—';

  const sectionRowsHtml = sortedSections
    .map((item) => {
      const pct = snapshot.totalSeconds > 0 ? Math.round((item.seconds / totalSecSum) * 100) : 0;
      return `
        <div class="analytics-bar-row">
          <div class="analytics-bar-head">
            <span>${escapeHtml(item.label)}</span>
            <span class="analytics-bar-val">${escapeHtml(formatStudyDurationAr(item.seconds))} (${pct}%)</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  const unitRowsHtml = sortedUnits
    .map((item) => {
      const pct = item.seconds > 0 ? Math.round((item.seconds / totalUnitSum) * 100) : 0;
      return `
        <div class="analytics-bar-row">
          <div class="analytics-bar-head">
            <span>${escapeHtml(item.label)}</span>
            <span class="analytics-bar-val">${escapeHtml(formatStudyDurationAr(item.seconds))} (${pct}%)</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill is-unit" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  const setupHint = snapshot.isCloud
    ? ''
    : `<div class="analytics-setup-hint">💡 تُعرض حالياً بيانات هذا الجهاز. لتجميع أوقات جميع الطلاب من كافة الأجهزة تلقائياً، نفّذ الجزء الجديد من ملف <code>supabase_setup.sql</code> مرة واحدة في لوحة Supabase (SQL Editor).</div>`;

  container.innerHTML = `
    ${setupHint}
    <div class="analytics-card">
      <h3 class="analytics-card-title">
        <span>أين يقضي الطلاب أغلب وقتهم؟ (حسب القسم)</span>
        <span class="status-pill${snapshot.isCloud ? ' ready' : ''}">${snapshot.isCloud ? 'مجمّع من جميع الأجهزة' : 'بيانات هذا الجهاز'}</span>
      </h3>
      <div class="analytics-bar-list">${sectionRowsHtml}</div>
    </div>

    <div class="analytics-card">
      <h3 class="analytics-card-title">
        <span>توزيع الوقت حسب الوحدات (الوحدة 1 ← 6)</span>
      </h3>
      <div class="analytics-bar-list">${unitRowsHtml}</div>
    </div>

    <div class="analytics-card">
      <h3 class="analytics-card-title"><span>مؤشرات التفاعل والمؤثرات التعليمية</span></h3>
      <div class="analytics-events-grid">
        <div class="analytics-event-chip">
          <span>تشغيل الصوتيات والنطق</span>
          <strong class="ltr" dir="ltr">${Number(events.audioPlays || 0).toLocaleString('en-US')}</strong>
        </div>
        <div class="analytics-event-chip">
          <span>تدريب الميكروفون (نسبة الإتقان)</span>
          <strong class="ltr" dir="ltr">${micAttempts.toLocaleString('en-US')} (${micRate})</strong>
        </div>
        <div class="analytics-event-chip">
          <span>الاختبارات المكتملة</span>
          <strong class="ltr" dir="ltr">${Number(events.quizzesCompleted || 0).toLocaleString('en-US')}</strong>
        </div>
        <div class="analytics-event-chip">
          <span>مرات فتح الكتاب</span>
          <strong class="ltr" dir="ltr">${Number(events.bookOpens || 0).toLocaleString('en-US')}</strong>
        </div>
      </div>
    </div>
  `;
}

async function refreshOwnerStats() {
  if (el.ownerTotalVisits) el.ownerTotalVisits.textContent = '...';
  if (el.ownerTotalRegistrations) el.ownerTotalRegistrations.textContent = '...';
  if (el.ownerTotalNewsletter) el.ownerTotalNewsletter.textContent = '...';
  const totalTimeEl = document.getElementById('ownerTotalStudyTime');
  const avgSesEl = document.getElementById('ownerAvgSession');
  const totalSesEl = document.getElementById('ownerTotalSessions');
  if (totalTimeEl) totalTimeEl.textContent = '...';
  if (avgSesEl) avgSesEl.textContent = '...';
  if (totalSesEl) totalSesEl.textContent = '...';

  // مزامنة الدلتا المحلية أولاً قبل جلب الإحصائيات
  await flushStudyAnalyticsToCloud({ useKeepalive: false, minSeconds: 1 }).catch(() => {});

  const localVisits = getLocalVisits();
  const localRegs = loadLocalList(REGISTER_STORAGE_KEY);
  const localNews = loadLocalList(NEWSLETTER_STORAGE_KEY);
  const localFeedback = loadLocalList(FEEDBACK_LOG_KEY);
  const savedRating = loadSavedRating();

  let visits = null;
  let regs = null;
  let news = null;
  let cloudAnalytics = null;
  let sourceLabel = 'عدّاد الزيارات المباشر (Abacus) + البريد الخاص';

  if (isSupabaseConfigured()) {
    sourceLabel = 'قاعدة بيانات Supabase المتصلة';
    const [counts, analytics] = await Promise.all([
      supabaseRpc('get_owner_counts').catch(() => null),
      supabaseRpc('get_owner_analytics').catch(() => null)
    ]);
    if (counts) {
      visits = counts.visits;
      regs = counts.registrations;
      news = counts.newsletter;
    }
    if (analytics && typeof analytics.totalSeconds === 'number') {
      cloudAnalytics = analytics;
    }
  } else {
    const [v, r, n] = await Promise.all([
      getAbacusCounter('visits'),
      getAbacusCounter('registrations'),
      getAbacusCounter('newsletter')
    ]);
    visits = v;
    regs = r;
    news = n;
  }

  const useCloudAnalytics = Boolean(cloudAnalytics && (cloudAnalytics.totalSeconds > 0 || cloudAnalytics.sessions > 0));
  const snapshot = useCloudAnalytics
    ? {
        isCloud: true,
        totalSeconds: Number(cloudAnalytics.totalSeconds || 0),
        sessions: Math.max(1, Number(cloudAnalytics.sessions || 0)),
        devices: Number(cloudAnalytics.devices || 0),
        bySection: { ...createEmptySectionMap(), ...(cloudAnalytics.bySection || {}) },
        byUnit: cloudAnalytics.byUnit || {},
        events: { ...createEmptyEventsMap(), ...(cloudAnalytics.events || {}) },
        visits: visits !== null ? visits : localVisits,
        regs: regs !== null ? regs : localRegs.length,
        news: news !== null ? news : localNews.length
      }
    : {
        isCloud: false,
        totalSeconds: Number(studyAnalytics.totalSeconds || 0),
        sessions: Math.max(1, Number(studyAnalytics.sessionsCount || 1)),
        devices: 1,
        bySection: { ...studyAnalytics.bySection },
        byUnit: { ...studyAnalytics.byUnit },
        events: { ...studyAnalytics.events },
        visits: visits !== null ? visits : localVisits,
        regs: regs !== null ? regs : localRegs.length,
        news: news !== null ? news : localNews.length
      };

  lastOwnerAnalyticsSnapshot = snapshot;

  if (el.ownerTotalVisits) {
    el.ownerTotalVisits.textContent = visits !== null ? visits.toLocaleString('en-US') : String(localVisits);
  }
  if (el.ownerTotalRegistrations) {
    el.ownerTotalRegistrations.textContent = regs !== null ? regs.toLocaleString('en-US') : String(localRegs.length);
  }
  if (el.ownerTotalNewsletter) {
    el.ownerTotalNewsletter.textContent = news !== null ? news.toLocaleString('en-US') : String(localNews.length);
  }
  if (totalTimeEl) {
    totalTimeEl.textContent = formatStudyDurationAr(snapshot.totalSeconds);
  }
  if (avgSesEl) {
    const avgSec = snapshot.sessions > 0 ? Math.round(snapshot.totalSeconds / snapshot.sessions) : 0;
    avgSesEl.textContent = formatStudyDurationAr(avgSec);
  }
  if (totalSesEl) {
    totalSesEl.textContent = snapshot.sessions.toLocaleString('en-US');
  }

  renderOwnerAnalyticsDashboard(snapshot);

  if (el.ownerLocalSummary) {
    el.ownerLocalSummary.innerHTML = `
      <strong>مصدر الإحصائيات:</strong> ${escapeHtml(sourceLabel)}<br />
      <strong>بريد استقبال التقارير الخاص بك:</strong> <span class="ltr" dir="ltr">${escapeHtml(getFeedbackEmail() || 'غير محدد')}</span><br />
      <strong>على هذا الجهاز:</strong> ${localVisits} زيارة • وقت الدراسة ${escapeHtml(formatStudyDurationAr(studyAnalytics.totalSeconds))} (اليوم: ${escapeHtml(formatStudyDurationAr(studyAnalytics.todaySeconds))}) • ${localRegs.length} تسجيل • ${localNews.length} اشتراك نشرة • ${localFeedback.length} ملاحظة${savedRating ? ` • تقييم ${savedRating.stars}/5` : ''}
    `;
  }
}

async function sendOwnerAnalyticsEmail() {
  const email = getFeedbackEmail();
  if (!email) {
    showToast('لم يتم ضبط بريد المالك.');
    return;
  }
  const btn = document.getElementById('sendOwnerReportEmailBtn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'جاري إرسال التقرير...';
  }

  try {
    const snap = lastOwnerAnalyticsSnapshot || {
      isCloud: false,
      totalSeconds: studyAnalytics.totalSeconds,
      sessions: Math.max(1, studyAnalytics.sessionsCount || 1),
      bySection: studyAnalytics.bySection,
      byUnit: studyAnalytics.byUnit,
      events: studyAnalytics.events,
      visits: getLocalVisits(),
      regs: loadLocalList(REGISTER_STORAGE_KEY).length,
      news: loadLocalList(NEWSLETTER_STORAGE_KEY).length
    };

    const avgSec = snap.sessions > 0 ? Math.round(snap.totalSeconds / snap.sessions) : 0;
    const secLines = Object.entries(SECTION_LABELS_AR)
      .map(([k, label]) => `${label}: ${formatStudyDurationAr(snap.bySection?.[k] || 0)}`)
      .join(' | ');
    const unitLines = [1, 2, 3, 4, 5, 6]
      .map((id) => `Unit ${id}: ${formatStudyDurationAr(snap.byUnit?.[String(id)] || 0)}`)
      .join(' | ');

    const fields = {
      المصدر: snap.isCloud ? 'مجمّع من جميع الأجهزة (Supabase)' : 'تقرير من هذا الجهاز',
      إجمالي_الزيارات: String(snap.visits || 0),
      إجمالي_وقت_الدراسة: formatStudyDurationAr(snap.totalSeconds),
      متوسط_مدة_الجلسة: formatStudyDurationAr(avgSec),
      عدد_الجلسات: String(snap.sessions),
      أكثر_قسم_تفاعلاً: getTopSectionLabel(snap.bySection),
      توزيع_الأقسام: secLines,
      توزيع_الوحدات: unitLines,
      تشغيل_الصوتيات: String(snap.events?.audioPlays || 0),
      محاولات_الميكروفون: `${snap.events?.micAttempts || 0} (صحيح: ${snap.events?.micCorrect || 0})`,
      الاختبارات_المكتملة: String(snap.events?.quizzesCompleted || 0),
      فتح_الكتاب: String(snap.events?.bookOpens || 0),
      التسجيلات_والنشرة: `${snap.regs || 0} تسجيل • ${snap.news || 0} مشترك`,
      الإصدار: getAppVersionLabel(),
      التاريخ: new Date().toLocaleString('ar-SA')
    };

    const subject = `[${getAppVersionLabel()}] تقرير وقت الدراسة والمؤثرات`;
    const sent = navigator.onLine ? await sendPrivateToOwnerInbox(subject, fields) : false;

    if (sent) {
      showToast(`تم إرسال التقرير التحليلي إلى بريدك (${email}) بنجاح ✓`);
    } else {
      const bodyText = Object.entries(fields)
        .map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`)
        .join('\n');
      window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      showToast('تم فتح تطبيق البريد جاهزاً لإرسال التقرير ✓');
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = '📧 إرسال التقرير لبريدي';
    }
  }
}

function openOwnerStatsModal() {
  el.ownerStatsModal?.classList.remove('hidden');
  refreshOwnerStats();
}

function closeOwnerStatsModal() {
  el.ownerStatsModal?.classList.add('hidden');
}

function exportOwnerCsv() {
  const regs = loadLocalList(REGISTER_STORAGE_KEY);
  const news = loadLocalList(NEWSLETTER_STORAGE_KEY);
  const snap = lastOwnerAnalyticsSnapshot || {
    totalSeconds: studyAnalytics.totalSeconds,
    sessions: Math.max(1, studyAnalytics.sessionsCount || 1),
    bySection: studyAnalytics.bySection,
    byUnit: studyAnalytics.byUnit,
    events: studyAnalytics.events
  };

  const rows = [['Type', 'Category/Role', 'Name/Metric', 'Email/Value', 'Phone/Seconds', 'Newsletter/Extra', 'Date']];
  Object.entries(SECTION_LABELS_AR).forEach(([k, label]) => {
    const secs = Number(snap.bySection?.[k] || 0);
    rows.push(['StudyTime-Section', label, k, formatStudyDurationAr(secs), String(secs), '', new Date().toISOString()]);
  });
  [1, 2, 3, 4, 5, 6].forEach((id) => {
    const secs = Number(snap.byUnit?.[String(id)] || 0);
    rows.push(['StudyTime-Unit', `Unit ${id}`, `u${id}`, formatStudyDurationAr(secs), String(secs), '', new Date().toISOString()]);
  });
  Object.entries(snap.events || {}).forEach(([ek, ev]) => {
    rows.push(['Impact-Event', ek, ek, String(ev || 0), '', '', new Date().toISOString()]);
  });
  regs.forEach((r) => {
    rows.push(['Registration', r.role || '', r.name || '', r.email || '', r.phone || '', r.newsletter ? 'Yes' : 'No', r.createdAt || '']);
  });
  news.forEach((n) => {
    rows.push(['Newsletter', '', '', n.email || '', '', 'Yes', n.createdAt || '']);
  });

  const csv = '\uFEFF' + rows.map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `super-goal-2-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('تم تصدير ملف التحليلات والبيانات (CSV) بنجاح ✓');
}

/* ==========================================================================
   التهيئة وربط الأحداث العامة
   ========================================================================== */

async function loadAppData() {
  el.loadingState.classList.remove('hidden');
  el.errorState.classList.add('hidden');
  el.homeView.classList.add('hidden');
  el.unitView.classList.add('hidden');

  try {
    ensureTtsManifest();
    const res = await fetch(DATA_URL, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.data = data;

    if (data.meta?.appTitleAr && el.brandBookName) {
      el.brandBookName.textContent = data.meta.appTitleAr;
    }
    if (el.brandEditionBadge) {
      el.brandEditionBadge.classList.toggle('is-stable', data.meta?.channel === 'stable');
    }
    applyAppMode(state.appMode, false);
    if (data.meta?.gradeAr) el.brandGrade.textContent = data.meta.gradeAr;
    if (data.meta?.subtitleAr) el.heroSubtitle.textContent = data.meta.subtitleAr;
    if (el.footerMetaText) {
      el.footerMetaText.textContent = `${getAppVersionLabel()} • الصف الثاني المتوسط • يُحفظ تقدمك تلقائياً على جهازك`;
    }
    const companyName = data.meta?.companyName || 'AMZ Labs';
    const connectEmail = getFeedbackEmail();
    const companyEl = document.getElementById('footerCompanyName');
    const connectLinkEl = document.getElementById('footerConnectLink');
    const connectEmailEl = document.getElementById('footerConnectEmail');
    if (companyEl) companyEl.textContent = companyName;
    if (connectEmailEl && connectEmail) connectEmailEl.textContent = connectEmail;
    if (connectLinkEl && connectEmail) {
      connectLinkEl.href = `mailto:${encodeURIComponent(connectEmail)}?subject=${encodeURIComponent(`التواصل مع ${companyName} — ${getAppVersionLabel()}`)}`;
    }
    updateFooterRatingBadge();
    updateRegisterButtonLabels();
    trackVisitOncePerSession();
    initOfflineMediaSupport();
    startStudyTimeTracker();

    el.loadingState.classList.add('hidden');
    showHome();

    try {
      const curUrl = new URL(window.location.href);
      if (curUrl.searchParams.has('_updated')) {
        curUrl.searchParams.delete('_updated');
        window.history.replaceState({}, '', curUrl.pathname + curUrl.search + curUrl.hash);
        showToast(`تم تحديث التطبيق إلى أحدث إصدار بنجاح ✓ (${data.meta?.editionBadgeAr || ''})`);
      }
    } catch {
      // ignore URL cleanup issues
    }

    if (window.location.hash === '#stats') {
      openOwnerStatsModal();
    }
  } catch (err) {
    el.loadingState.classList.add('hidden');
    el.errorState.classList.remove('hidden');
    el.errorMessage.innerHTML = !navigator.onLine
      ? 'لا يوجد اتصال بالإنترنت حالياً ولم يتم حفظ بيانات المنهج على هذا الجهاز بعد. يرجى فتح التطبيق مرة واحدة أثناء الاتصال بالإنترنت.'
      : 'تعذر تحميل بيانات المنهج. تأكد من اتصالك بالإنترنت ثم اضغط على «إعادة المحاولة».';
    console.error('Failed to load units_data.json:', err);
  }
}

let isCheckingAppUpdate = false;

function getCurrentAppBuildToken() {
  const scriptEl = document.querySelector('script[src*="app.js"]');
  const src = scriptEl?.getAttribute('src') || '';
  const m = /app\.js\?v=([^"'&\s]+)/.exec(src);
  return m ? m[1] : '';
}

async function checkForAppUpdateAndReload() {
  if (isCheckingAppUpdate) return;
  if (!navigator.onLine) {
    showToast('لا يوجد اتصال بالإنترنت للتحقق من التحديثات حالياً.');
    return;
  }

  isCheckingAppUpdate = true;
  const badgeBtn = el.brandEditionBadge;
  const badgeTextEl = document.getElementById('brandEditionText');
  const prevText = badgeTextEl ? badgeTextEl.textContent : '';
  if (badgeBtn) badgeBtn.classList.add('is-checking');
  if (badgeTextEl) badgeTextEl.textContent = 'جاري الفحص...';
  showToast('جاري التحقق من وجود تحديث جديد...');

  try {
    const ts = Date.now();
    const localVersion = String(state.data?.meta?.version || '').trim();
    const localBuildToken = getCurrentAppBuildToken();

    // 1) فحص تحديث Service Worker إن وجد
    let swHasUpdate = false;
    if ('serviceWorker' in navigator) {
      try {
        const regs = await navigator.serviceWorker.getRegistrations();
        for (const reg of regs) {
          await reg.update().catch(() => {});
          if (reg.waiting || reg.installing) swHasUpdate = true;
        }
      } catch {
        // ignore
      }
    }

    // 2) جلب index.html و units_data.json مباشرة من الخادم متجاوزاً أي كاش
    const [htmlResp, dataResp] = await Promise.all([
      fetch(`./index.html?_ts=${ts}`, { cache: 'reload' }).catch(() => null),
      fetch(`./units_data.json?_ts=${ts}`, { cache: 'reload' }).catch(() => null)
    ]);

    let remoteBuildToken = '';
    if (htmlResp && htmlResp.ok) {
      const htmlText = await htmlResp.text();
      const m = /app\.js\?v=([^"'&\s]+)/.exec(htmlText);
      if (m) remoteBuildToken = m[1];
    }

    let remoteVersion = '';
    let remoteBadgeAr = '';
    if (dataResp && dataResp.ok) {
      const remoteData = await dataResp.json().catch(() => null);
      if (remoteData?.meta) {
        remoteVersion = String(remoteData.meta.version || '').trim();
        remoteBadgeAr = String(remoteData.meta.editionBadgeAr || '').trim();
      }
    }

    const versionChanged = Boolean(remoteVersion && localVersion && remoteVersion !== localVersion);
    const buildChanged = Boolean(remoteBuildToken && localBuildToken && remoteBuildToken !== localBuildToken);
    const hasUpdate = versionChanged || buildChanged || swHasUpdate;

    if (hasUpdate) {
      if (badgeTextEl) badgeTextEl.textContent = 'جاري التحديث...';
      showToast(`يتوفر تحديث جديد${remoteBadgeAr ? ` (${remoteBadgeAr})` : ''}! جاري التحديث الآن...`);

      // مسح كاش ملفات الكود فقط مع الإبقاء التام على مخزن الكتاب والصوتيات (-media-)!
      if ('caches' in window) {
        try {
          const keys = await caches.keys();
          await Promise.all(
            keys
              .filter((k) => !k.includes('-media-'))
              .map((k) => caches.delete(k))
          );
        } catch {
          // ignore
        }
      }

      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('_updated', String(Date.now()));
      window.location.replace(nextUrl.toString());
      return;
    }

    const curLabel = state.data?.meta?.editionBadgeAr || prevText || localVersion;
    showToast(`أنت تستخدم أحدث إصدار بالفعل ✓ ${curLabel}`);
  } catch {
    showToast('تعذر الاتصال بالخادم للتحقق من التحديثات. حاول مرة أخرى.');
  } finally {
    isCheckingAppUpdate = false;
    if (badgeBtn) badgeBtn.classList.remove('is-checking');
    if (badgeTextEl && prevText) badgeTextEl.textContent = prevText;
  }
}

function bindGlobalEvents() {
  el.backHomeBtn?.addEventListener('click', showHome);
  el.retryLoadBtn?.addEventListener('click', loadAppData);
  el.openResourcesBtn?.addEventListener('click', openResourcesModal);
  el.closeResourcesBtn?.addEventListener('click', closeResourcesModal);

  document.getElementById('toggleVocabArabicBtn')?.addEventListener('click', (e) => {
    state.hideVocabArabic = !state.hideVocabArabic;
    el.vocabList?.classList.toggle('hide-ar', state.hideVocabArabic);
    e.currentTarget.classList.toggle('active', state.hideVocabArabic);
    e.currentTarget.setAttribute('aria-pressed', String(state.hideVocabArabic));
    e.currentTarget.textContent = state.hideVocabArabic ? 'إظهار الترجمة' : 'إخفاء الترجمة';
    showToast(state.hideVocabArabic ? 'تم إخفاء الترجمة العربية للمفردات ✓' : 'تم إظهار الترجمة العربية للمفردات');
  });

  // منع ظهور شريط تمرير مزدوج على الجوال عند فتح أي نافذة منبثقة
  const allModals = [...document.querySelectorAll('.modal-backdrop, .lightbox-backdrop')];
  const syncBodyModalLock = () => {
    const anyOpen = allModals.some((m) => !m.classList.contains('hidden'));
    document.body.classList.toggle('modal-open', anyOpen);
  };
  if ('MutationObserver' in window && allModals.length) {
    const modalObserver = new MutationObserver(syncBodyModalLock);
    allModals.forEach((m) => modalObserver.observe(m, { attributes: true, attributeFilter: ['class'] }));
  }

  el.resourcesModal?.addEventListener('click', (e) => {
    if (e.target === el.resourcesModal) closeResourcesModal();
  });

  el.closeVideoModalBtn?.addEventListener('click', closeVideoModal);
  el.videoModal?.addEventListener('click', (e) => {
    if (e.target === el.videoModal) closeVideoModal();
  });

  el.openFeedbackBtn?.addEventListener('click', openFeedbackModal);
  el.closeFeedbackBtn?.addEventListener('click', closeFeedbackModal);
  el.feedbackModal?.addEventListener('click', (e) => {
    if (e.target === el.feedbackModal) closeFeedbackModal();
  });
  el.dictateFeedbackBtn?.addEventListener('click', toggleFeedbackDictation);
  el.recordVoiceNoteBtn?.addEventListener('click', toggleVoiceNoteRecording);
  el.downloadVoiceNoteBtn?.addEventListener('click', () => {
    triggerDownloadVoiceNote();
    showToast('تم تحميل ملف التسجيل الصوتي ✓');
  });
  el.clearVoiceNoteBtn?.addEventListener('click', () => {
    clearVoiceNoteRecording();
    showToast('تم حذف التسجيل الصوتي.');
  });
  el.sendFeedbackEmailBtn?.addEventListener('click', submitFeedbackViaEmail);
  el.shareFeedbackNativeBtn?.addEventListener('click', shareFeedbackWithVoiceNote);

  el.openRatingBtn?.addEventListener('click', openRatingModal);
  el.closeRatingBtn?.addEventListener('click', closeRatingModal);
  el.ratingModal?.addEventListener('click', (e) => {
    if (e.target === el.ratingModal) closeRatingModal();
  });
  el.starRatingRow?.querySelectorAll('[data-star]').forEach((btn) => {
    btn.addEventListener('click', () => setSelectedStars(Number(btn.dataset.star)));
  });
  el.sendRatingEmailBtn?.addEventListener('click', () => submitRating(true));
  el.saveRatingOnlyBtn?.addEventListener('click', () => submitRating(false));

  el.heroRegisterBtn?.addEventListener('click', openRegisterModal);
  el.footerRegisterBtn?.addEventListener('click', openRegisterModal);
  el.closeRegisterBtn?.addEventListener('click', closeRegisterModal);
  el.skipRegisterBtn?.addEventListener('click', () => {
    closeRegisterModal();
    showToast('تم التخطي — يمكنك استخدام البرنامج بحرية في أي وقت.');
  });
  el.registerModal?.addEventListener('click', (e) => {
    if (e.target === el.registerModal) closeRegisterModal();
  });
  el.registerRoleRow?.querySelectorAll('[data-role]').forEach((btn) => {
    btn.addEventListener('click', () => selectRegisterRole(btn.dataset.role));
  });
  el.registerForm?.addEventListener('submit', handleRegisterSubmit);

  el.newsletterForm?.addEventListener('submit', handleNewsletterSubmit);

  // ضغطة واحدة على رقم الإصدار = فحص وتحديث فوري | 5 ضغطات سريعة = فتح لوحة تحليلات المالك
  let singleTapUpdateTimer = null;
  el.brandEditionBadge?.addEventListener('click', () => {
    state.ownerBadgeTaps += 1;
    clearTimeout(state.ownerBadgeTapTimer);
    clearTimeout(singleTapUpdateTimer);

    if (state.ownerBadgeTaps >= 5) {
      state.ownerBadgeTaps = 0;
      openOwnerStatsModal();
      return;
    }

    if (state.ownerBadgeTaps === 1) {
      singleTapUpdateTimer = setTimeout(() => {
        if (state.ownerBadgeTaps === 1) {
          state.ownerBadgeTaps = 0;
          checkForAppUpdateAndReload();
        }
      }, 340);
    }

    state.ownerBadgeTapTimer = setTimeout(() => {
      state.ownerBadgeTaps = 0;
    }, 1500);
  });
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#stats') openOwnerStatsModal();
  });
  el.closeOwnerStatsBtn?.addEventListener('click', closeOwnerStatsModal);
  el.ownerStatsModal?.addEventListener('click', (e) => {
    if (e.target === el.ownerStatsModal) closeOwnerStatsModal();
  });
  el.refreshOwnerStatsBtn?.addEventListener('click', refreshOwnerStats);
  document.getElementById('sendOwnerReportEmailBtn')?.addEventListener('click', sendOwnerAnalyticsEmail);
  el.exportOwnerCsvBtn?.addEventListener('click', exportOwnerCsv);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!el.resourcesModal.classList.contains('hidden')) closeResourcesModal();
      if (el.videoModal && !el.videoModal.classList.contains('hidden')) closeVideoModal();
      if (el.feedbackModal && !el.feedbackModal.classList.contains('hidden')) closeFeedbackModal();
      if (el.ratingModal && !el.ratingModal.classList.contains('hidden')) closeRatingModal();
      if (el.registerModal && !el.registerModal.classList.contains('hidden')) closeRegisterModal();
      if (el.ownerStatsModal && !el.ownerStatsModal.classList.contains('hidden')) closeOwnerStatsModal();
    }
  });

  document.querySelectorAll('[data-accent]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const raw = pill.dataset.accent;
      const accent = raw === 'uk' ? 'uk' : raw === 'us_m' ? 'us_m' : 'us';
      state.accent = accent;
      try {
        localStorage.setItem('en_review_g8_accent_v1', accent);
      } catch {
        // ignore
      }
      document.querySelectorAll('[data-accent]').forEach((p) => {
        p.classList.toggle('active', p.dataset.accent === accent);
      });
      const accentMsg =
        accent === 'uk'
          ? 'تم التبديل إلى النطق البريطاني — Sonia (UK) ✓'
          : accent === 'us_m'
            ? 'تم التبديل إلى النطق الأمريكي الرجالي الواضح — Christopher (US) ✓'
            : 'تم التبديل إلى النطق الأمريكي — Ava (US) ✓';
      showToast(accentMsg);
    });
  });

  el.pickLocalBookBtn?.addEventListener('click', () => {
    el.localBookFileInput?.click();
  });

  el.localBookFileInput?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      showToast('جاري حفظ ملف الكتاب محلياً على جهازك...');
      await saveLocalBookPdf(file);
      if (state.localBookBlobUrl) {
        URL.revokeObjectURL(state.localBookBlobUrl);
        state.localBookBlobUrl = null;
      }
      await openResourcesModal();
      showToast(`تم حفظ "${file.name}" (${formatFileSizeMb(file.size)}) بنجاح ✓`);
    } catch {
      showToast('تعذر حفظ الملف في المتصفح. جرّب استخدام رابط Google Drive أو رابط PDF مباشر.');
    } finally {
      el.localBookFileInput.value = '';
    }
  });

  el.removeLocalBookBtn?.addEventListener('click', async () => {
    await removeLocalBookPdf();
    await openResourcesModal();
    showToast('تم حذف ملف الكتاب المحلي من المتصفح.');
  });

  el.saveCustomBookUrlBtn.addEventListener('click', () => {
    const val = el.customBookUrlInput.value.trim();
    if (val && !/^https?:\/\/|^\.\/|^\//i.test(val)) {
      showToast('يرجى إدخال رابط صحيح يبدأ بـ https:// أو مسار ملف محلي.');
      return;
    }
    state.progress.customBookUrl = val;
    saveProgress();
    openResourcesModal();
    showToast(val ? 'تم حفظ رابط الكتاب بنجاح ✓' : 'تم تحديث الإعداد.');
  });

  el.savePdfOffsetBtn?.addEventListener('click', () => {
    const parsed = parseInt(el.pdfPageOffsetInput?.value || '6', 10);
    if (!Number.isFinite(parsed) || parsed < -20 || parsed > 50) {
      showToast('يرجى إدخال رقم صحيح بين -20 و 50.');
      return;
    }
    state.progress.pdfPageOffset = parsed;
    saveProgress();
    openResourcesModal();
    showToast(`تم حفظ فرق ترقيم PDF (+${parsed}) ✓`);
  });

  el.clearCustomBookUrlBtn.addEventListener('click', () => {
    state.progress.customBookUrl = '';
    saveProgress();
    openResourcesModal();
    showToast('تم مسح الرابط.');
  });

  el.openBookPdfNowBtn.addEventListener('click', () => openBookAtPage());

  el.unitOpenBookBtn.addEventListener('click', () => {
    const unit = getCurrentUnit();
    const firstPage = unit?.bookPageRange ? parseInt(unit.bookPageRange, 10) : null;
    openBookAtPage(Number.isFinite(firstPage) ? firstPage : null);
  });

  el.unitAudioBtn.addEventListener('click', () => {
    const unit = getCurrentUnit();
    if (!unit) return;
    openResourcesModal(unit.id);
  });

  el.resetProgressBtn.addEventListener('click', () => {
    const confirmed = window.confirm('هل تريد مسح جميع الكلمات المحفوظة وتقييمات النطق ودرجات الاختبارات والبدء من جديد؟');
    if (!confirmed) return;
    const preservedBookUrl = state.progress.customBookUrl;
    state.progress = getDefaultProgress();
    state.progress.customBookUrl = preservedBookUrl;
    state.pronunciationFeedback = {};
    game = getDefaultGame();
    saveGame();
    saveProgress();
    renderHomeView();
    showToast('تمت إعادة تعيين التقدم بنجاح.');
  });

  el.tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchUnitTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.vocabFilter = pill.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((p) => {
        p.classList.toggle('active', p === pill);
      });
      renderVocabList();
    });
  });

  el.vocabSearchInput?.addEventListener('input', (e) => {
    state.vocabSearch = e.target.value;
    renderVocabList();
  });

  el.arabicVoiceSelect?.addEventListener('change', (e) => {
    saveArabicVoiceURI(e.target.value);
    testSelectedArabicVoice();
  });

  el.testArabicVoiceBtn?.addEventListener('click', () => {
    if (el.testArabicVoiceBtn.classList.contains('is-playing')) {
      stopAllPlayback();
      return;
    }
    testSelectedArabicVoice();
  });

  document.getElementById('closeLightboxBtn')?.addEventListener('click', closeImageLightbox);
  document.getElementById('imageLightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'imageLightbox') closeImageLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const lb = document.getElementById('imageLightbox');
      if (lb && !lb.classList.contains('hidden')) closeImageLightbox();
    }
  });

  // تحميل أصوات المتصفح مسبقاً عند توفرها
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
      populateArabicVoiceSelect();
    };
  }
}

/* ==========================================================================
   إدارة العمل بدون اتصال (تحميل صور الكتاب والصوتيات الأصلية في Cache Storage)
   ========================================================================== */

function collectOfflineMediaUrls(data) {
  if (!data) return [];
  const rawJson = JSON.stringify(data);
  const matches = rawJson.match(/(?:\.\/)?assets\/[^"'\s\\]+/g) || [];
  const urlSet = new Set();
  for (const m of matches) {
    const normalized = m.startsWith('./') ? m : `./${m}`;
    try {
      const resolved = new URL(normalized, window.location.href);
      urlSet.add(`${resolved.origin}${resolved.pathname}`);
    } catch {
      // ignore invalid path
    }
  }
  return Array.from(urlSet).sort();
}

function updateOnlineStatusBanner() {
  const banner = document.getElementById('offlineStatusBanner');
  const textEl = document.getElementById('offlineStatusText');
  const pillEl = document.getElementById('offlineStatusPill');
  if (!banner || !textEl || !pillEl) return;

  const isOffline = !navigator.onLine;
  banner.classList.toggle('hidden', !isOffline);
  if (!isOffline) return;

  const { total, cached } = state.offline;
  const allReady = total > 0 && cached >= total;
  banner.classList.toggle('is-ready', allReady);

  if (allReady) {
    textEl.textContent = 'أنت تعمل الآن بدون اتصال — جميع الصور والصوتيات الأصلية والمفردات والقواعد جاهزة ✓';
    pillEl.textContent = `جاهز بالكامل (${cached}/${total})`;
  } else if (cached > 0) {
    textEl.textContent = `أنت تعمل بدون اتصال — النصوص والاختبارات متاحة مع ${cached} ملفاً صوتياً وصوراً محفوظة.`;
    pillEl.textContent = `محفوظ جزئياً (${cached}/${total})`;
  } else {
    textEl.textContent = 'أنت تعمل الآن بدون اتصال — النصوص والمفردات والقواعد والاختبارات متاحة بالكامل.';
    pillEl.textContent = 'وضع عدم الاتصال';
  }
}

function renderOfflineUi() {
  const off = state.offline;
  const pct = off.total > 0 ? Math.min(100, Math.round((off.cached / off.total) * 100)) : 0;
  const isComplete = off.total > 0 && off.cached >= off.total;
  const isPartial = off.cached > 0 && !isComplete;

  // 1) شريط الصفحة الرئيسية
  const heroBar = document.getElementById('heroOfflineBar');
  const heroText = document.getElementById('heroOfflineText');
  const heroBtn = document.getElementById('heroOfflineBtn');
  const heroCancelBtn = document.getElementById('heroOfflineCancelBtn');
  const heroProgWrap = document.getElementById('heroOfflineProgressWrap');
  const heroProgFill = document.getElementById('heroOfflineProgressFill');
  const heroProgText = document.getElementById('heroOfflineProgressText');
  const heroProgPct = document.getElementById('heroOfflineProgressPct');

  if (heroBar) {
    heroBar.classList.toggle('hidden', !off.supported);
    heroBar.classList.toggle('is-ready', isComplete && !off.downloading);
  }
  if (heroText) {
    if (off.downloading) {
      heroText.textContent = 'جاري حفظ كامل الكتاب والصور والصوتيات للاستخدام بدون اتصال...';
    } else if (isComplete) {
      heroText.textContent = `جاهز بالكامل بدون اتصال ✓ (${off.cached}/${off.total} ملف)`;
    } else if (isPartial) {
      heroText.textContent = `العمل بدون اتصال: محفوظ ${off.cached} من ${off.total} ملفاً`;
    } else {
      heroText.textContent = 'العمل بدون اتصال: احفظ كامل الكتاب والصور والصوتيات (~45 MB)';
    }
  }
  if (heroBtn) {
    heroBtn.disabled = off.downloading;
    heroBtn.classList.toggle('hidden', off.downloading);
    if (isComplete) {
      heroBtn.textContent = 'إدارة الملفات';
      heroBtn.className = 'btn btn-outline btn-sm';
    } else if (isPartial) {
      heroBtn.textContent = 'استكمال التحميل';
      heroBtn.className = 'btn btn-primary btn-sm';
    } else {
      heroBtn.textContent = 'تحميل بدون اتصال';
      heroBtn.className = 'btn btn-outline btn-sm';
    }
  }
  if (heroCancelBtn) {
    heroCancelBtn.classList.toggle('hidden', !off.downloading);
  }
  if (heroProgWrap) {
    heroProgWrap.classList.toggle('hidden', !off.downloading && !isPartial);
  }
  if (heroProgFill) heroProgFill.style.width = `${pct}%`;
  if (heroProgText) heroProgText.textContent = `${off.cached} / ${off.total} ملف`;
  if (heroProgPct) heroProgPct.textContent = `${pct}%`;

  // 2) قسم نافذة الكتاب والصوتيات
  const modalBlock = document.getElementById('offlineResourceBlock');
  const modalBadge = document.getElementById('offlineModalBadge');
  const totalCountEl = document.getElementById('offlineTotalCountText');
  const modalProgWrap = document.getElementById('offlineModalProgressWrap');
  const modalProgFill = document.getElementById('offlineModalProgressFill');
  const modalProgText = document.getElementById('offlineModalProgressText');
  const modalProgPct = document.getElementById('offlineModalProgressPct');
  const downloadBtn = document.getElementById('offlineDownloadBtn');
  const cancelBtn = document.getElementById('offlineCancelBtn');
  const clearBtn = document.getElementById('offlineClearBtn');

  if (modalBlock) modalBlock.classList.toggle('hidden', !off.supported);
  if (totalCountEl && off.total > 0) totalCountEl.textContent = String(off.total);

  if (modalBadge) {
    modalBadge.classList.toggle('ready', isComplete && !off.downloading);
    if (off.downloading) {
      modalBadge.textContent = `جاري التحميل (${pct}%)`;
    } else if (isComplete) {
      modalBadge.textContent = 'جاهز بدون اتصال ✓';
    } else if (isPartial) {
      modalBadge.textContent = `محفوظ جزئياً (${off.cached}/${off.total})`;
    } else {
      modalBadge.textContent = 'غير محمّل بعد';
    }
  }
  if (modalProgWrap) {
    modalProgWrap.classList.toggle('hidden', !off.downloading && !isPartial && !isComplete);
  }
  if (modalProgFill) modalProgFill.style.width = `${pct}%`;
  if (modalProgText) modalProgText.textContent = `${off.cached} / ${off.total} ملف`;
  if (modalProgPct) modalProgPct.textContent = `${pct}%`;

  if (downloadBtn) {
    downloadBtn.disabled = off.downloading;
    downloadBtn.classList.toggle('hidden', off.downloading);
    if (isComplete) {
      downloadBtn.textContent = 'التحقق من الملفات المحفوظة';
      downloadBtn.className = 'btn btn-secondary btn-sm';
    } else if (isPartial) {
      downloadBtn.textContent = `استكمال التحميل (${off.total - off.cached} متبقي)`;
      downloadBtn.className = 'btn btn-primary btn-sm';
    } else {
      downloadBtn.textContent = 'تحميل كامل الكتاب والملفات بدون اتصال (~45 MB)';
      downloadBtn.className = 'btn btn-primary btn-sm';
    }
  }
  if (cancelBtn) cancelBtn.classList.toggle('hidden', !off.downloading);
  if (clearBtn) clearBtn.classList.toggle('hidden', off.downloading || off.cached === 0);

  updateOnlineStatusBanner();
}

async function refreshOfflineCacheStatus() {
  if (!state.offline.supported || !state.data) {
    renderOfflineUi();
    return;
  }
  const urls = collectOfflineMediaUrls(state.data);
  state.offline.urls = urls;
  state.offline.total = urls.length;

  try {
    const cache = await caches.open(OFFLINE_MEDIA_CACHE);
    const keys = await cache.keys();
    const cachedSet = new Set(
      keys.map((req) => {
        try {
          const u = new URL(req.url);
          return `${u.origin}${u.pathname}`;
        } catch {
          return req.url;
        }
      })
    );
    let count = 0;
    for (const u of urls) {
      if (cachedSet.has(u)) count += 1;
    }
    state.offline.cached = count;
  } catch {
    state.offline.cached = 0;
  }

  renderOfflineUi();
}

async function startOfflineMediaDownload() {
  if (!state.offline.supported) {
    showToast('متصفحك الحالي لا يدعم الحفظ للعمل بدون اتصال.');
    return;
  }
  if (state.offline.downloading) return;
  if (!navigator.onLine) {
    showToast('أنت غير متصل بالإنترنت حالياً. يرجى الاتصال أولاً لتحميل الملفات.');
    return;
  }

  await refreshOfflineCacheStatus();
  const urls = state.offline.urls;
  if (!urls.length) return;

  const abortController = new AbortController();
  state.offline.downloading = true;
  state.offline.abortController = abortController;
  renderOfflineUi();

  let failedCount = 0;
  let wasAborted = false;

  try {
    // 1) التأكد من حفظ ملفات التطبيق الأساسية أولاً
    const coreCache = await caches.open(OFFLINE_CORE_CACHE);
    await Promise.all(
      OFFLINE_CORE_ASSETS.map(async (assetPath) => {
        try {
          const existing = await coreCache.match(assetPath);
          if (!existing) {
            const resp = await fetch(assetPath, { signal: abortController.signal, cache: 'no-cache' });
            if (resp && resp.status === 200) {
              await coreCache.put(assetPath, resp);
            }
          }
        } catch {
          // تجاهل أي ملف أساسي تعذر حفظه مؤقتاً
        }
      })
    );

    // 2) تحديد الملفات غير المحفوظة بعد في مخزن الميديا
    const mediaCache = await caches.open(OFFLINE_MEDIA_CACHE);
    const existingKeys = await mediaCache.keys();
    const cachedSet = new Set(
      existingKeys.map((req) => {
        try {
          const u = new URL(req.url);
          return `${u.origin}${u.pathname}`;
        } catch {
          return req.url;
        }
      })
    );

    const missing = urls.filter((u) => !cachedSet.has(u));
    state.offline.cached = urls.length - missing.length;
    renderOfflineUi();

    // 3) تحميل الملفات المتبقية على دفعات متوازية (4 ملفات في وقت واحد)
    let cursor = 0;
    const workerCount = Math.min(4, Math.max(1, missing.length));

    async function worker() {
      while (cursor < missing.length) {
        if (abortController.signal.aborted) {
          wasAborted = true;
          return;
        }
        const url = missing[cursor];
        cursor += 1;
        try {
          const resp = await fetch(url, { signal: abortController.signal, cache: 'default' });
          if (resp && resp.status === 200) {
            await mediaCache.put(url, resp);
            state.offline.cached += 1;
          } else {
            failedCount += 1;
          }
        } catch (err) {
          if (err && err.name === 'AbortError') {
            wasAborted = true;
            return;
          }
          failedCount += 1;
        }
        renderOfflineUi();
      }
    }

    await Promise.all(Array.from({ length: workerCount }, () => worker()));
  } finally {
    state.offline.downloading = false;
    state.offline.abortController = null;
    await refreshOfflineCacheStatus();
  }

  if (wasAborted) {
    showToast('تم إيقاف التحميل — يمكنك استكماله لاحقاً من نفس النقطة.');
  } else if (failedCount === 0 && state.offline.cached >= state.offline.total) {
    showToast(`تم حفظ جميع الصور والصوتيات (${state.offline.cached}/${state.offline.total}) — التطبيق جاهز بدون اتصال ✓`);
  } else {
    showToast(`تم حفظ ${state.offline.cached} من ${state.offline.total} ملفاً. يمكنك الضغط على «استكمال التحميل» لاحقاً.`);
  }
}

function cancelOfflineMediaDownload() {
  if (state.offline.abortController) {
    state.offline.abortController.abort();
  }
}

async function clearOfflineMediaCache() {
  if (!state.offline.supported || state.offline.downloading) return;
  const ok = window.confirm('هل تريد حذف صور الكتاب والملفات الصوتية المحفوظة على جهازك لتوفير المساحة؟ (يمكنك إعادة تحميلها في أي وقت)');
  if (!ok) return;
  try {
    await caches.delete(OFFLINE_MEDIA_CACHE);
    await refreshOfflineCacheStatus();
    showToast('تم حذف الملفات الصوتية والصور المحفوظة بنجاح.');
  } catch {
    showToast('تعذر حذف الملفات المحفوظة حالياً.');
  }
}

function initOfflineMediaSupport() {
  refreshOfflineCacheStatus();
  updateOnlineStatusBanner();
}

function bindOfflineEvents() {
  document.getElementById('heroOfflineBtn')?.addEventListener('click', () => {
    const off = state.offline;
    if (off.total > 0 && off.cached >= off.total) {
      openResourcesModal();
      setTimeout(() => {
        document.getElementById('offlineResourceBlock')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      startOfflineMediaDownload();
    }
  });

  document.getElementById('heroOfflineCancelBtn')?.addEventListener('click', cancelOfflineMediaDownload);
  document.getElementById('offlineDownloadBtn')?.addEventListener('click', startOfflineMediaDownload);
  document.getElementById('offlineCancelBtn')?.addEventListener('click', cancelOfflineMediaDownload);
  document.getElementById('offlineClearBtn')?.addEventListener('click', clearOfflineMediaCache);

  window.addEventListener('online', () => {
    updateOnlineStatusBanner();
    showToast('تمت استعادة الاتصال بالإنترنت ✓');
  });

  window.addEventListener('offline', () => {
    if (state.offline.downloading) cancelOfflineMediaDownload();
    refreshOfflineCacheStatus();
  });
}

/* ==========================================================================
   منشئ الاختبار الشامل القابل للطباعة (PDF / MS Word) — مع خيار إخفاء الترجمة
   ========================================================================== */

const examBuilderState = {
  weightMode: 'equal', // 'equal' | 'custom'
  outputFormat: 'pdf', // 'pdf' | 'word'
  selectedUnitIds: new Set([1, 2, 3, 4, 5, 6]),
  customWeights: { 1: 17, 2: 17, 3: 17, 4: 17, 5: 16, 6: 16 },
  totalQuestions: 20,
  lastGenerated: null
};

function distributeEqualPercentages(unitIds) {
  const n = unitIds.length;
  const out = {};
  if (!n) return out;
  const base = Math.floor(100 / n);
  let rem = 100 - base * n;
  unitIds.forEach((uid) => {
    out[uid] = base + (rem > 0 ? 1 : 0);
    if (rem > 0) rem -= 1;
  });
  return out;
}

function computeUnitQuestionAllocations(unitIds, weightMode, customWeights, totalQuestions) {
  const alloc = {};
  const pct = {};
  const n = unitIds.length;
  if (!n || totalQuestions <= 0) return { alloc, pct, sumCustom: 0 };

  let rawWeights = {};
  let sumCustom = 0;

  if (weightMode === 'equal') {
    const eqPct = distributeEqualPercentages(unitIds);
    unitIds.forEach((uid) => {
      rawWeights[uid] = 1;
      pct[uid] = eqPct[uid];
    });
    sumCustom = 100;
  } else {
    unitIds.forEach((uid) => {
      const w = Math.max(0, Number(customWeights[uid] || 0));
      rawWeights[uid] = w;
      sumCustom += w;
    });
    if (sumCustom <= 0) {
      const eqPct = distributeEqualPercentages(unitIds);
      unitIds.forEach((uid) => {
        rawWeights[uid] = 1;
        pct[uid] = eqPct[uid];
      });
    } else {
      unitIds.forEach((uid) => {
        pct[uid] = Math.round((rawWeights[uid] / sumCustom) * 100);
      });
    }
  }

  const totalW = unitIds.reduce((acc, uid) => acc + rawWeights[uid], 0) || 1;
  const exactItems = unitIds.map((uid) => {
    const exact = (rawWeights[uid] / totalW) * totalQuestions;
    const floorVal = Math.floor(exact);
    return { uid, floorVal, rem: exact - floorVal };
  });

  let assigned = 0;
  exactItems.forEach((item) => {
    alloc[item.uid] = item.floorVal;
    assigned += item.floorVal;
  });

  let leftover = totalQuestions - assigned;
  const byRemainder = [...exactItems].sort((a, b) => b.rem - a.rem || a.uid - b.uid);
  for (let i = 0; i < byRemainder.length && leftover > 0; i += 1) {
    alloc[byRemainder[i].uid] += 1;
    leftover -= 1;
  }

  return { alloc, pct, sumCustom };
}

function normalizeCustomExamWeights() {
  const selected = Array.from(examBuilderState.selectedUnitIds).sort((a, b) => a - b);
  if (!selected.length) return;
  const sum = selected.reduce((acc, uid) => acc + Math.max(0, Number(examBuilderState.customWeights[uid] || 0)), 0);
  if (sum <= 0) {
    const eq = distributeEqualPercentages(selected);
    selected.forEach((uid) => {
      examBuilderState.customWeights[uid] = eq[uid];
    });
  } else {
    const exacts = selected.map((uid) => {
      const exact = (Math.max(0, Number(examBuilderState.customWeights[uid] || 0)) / sum) * 100;
      return { uid, fl: Math.floor(exact), rem: exact - Math.floor(exact) };
    });
    let assigned = 0;
    exacts.forEach((e) => {
      examBuilderState.customWeights[e.uid] = e.fl;
      assigned += e.fl;
    });
    let rem = 100 - assigned;
    exacts.sort((a, b) => b.rem - a.rem || a.uid - b.uid);
    for (let i = 0; i < exacts.length && rem > 0; i += 1) {
      examBuilderState.customWeights[exacts[i].uid] += 1;
      rem -= 1;
    }
  }
  renderExamUnitsWeightList();
}

function updateExamFormatUi() {
  const isWord = examBuilderState.outputFormat === 'word';
  document.getElementById('examFormatPdfBtn')?.classList.toggle('active', !isWord);
  document.getElementById('examFormatWordBtn')?.classList.toggle('active', isWord);

  const primaryBtn = document.getElementById('exportExamPrimaryBtn');
  if (primaryBtn) {
    primaryBtn.textContent = isWord ? '📝 تنزيل ملف MS Word (.doc)' : '🖨️ طباعة / حفظ كـ PDF';
  }
  const wordSecondaryBtn = document.getElementById('downloadExamWordBtn');
  const pdfSecondaryBtn = document.getElementById('printExamPdfBtn');
  if (wordSecondaryBtn) wordSecondaryBtn.classList.toggle('hidden', isWord);
  if (pdfSecondaryBtn) pdfSecondaryBtn.classList.toggle('hidden', !isWord);
}

function renderExamUnitsWeightList() {
  const listEl = document.getElementById('examUnitsWeightList');
  const summaryRow = document.getElementById('examWeightSummaryRow');
  const totalTextEl = document.getElementById('examWeightTotalText');
  const normBtn = document.getElementById('examNormalizeWeightsBtn');
  const equalBtn = document.getElementById('examWeightModeEqual');
  const customBtn = document.getElementById('examWeightModeCustom');
  const selectAllBtn = document.getElementById('examSelectAllUnitsBtn');
  if (!listEl || !state.data?.units) return;

  const units = state.data.units;
  const selectedIds = units.map((u) => u.id).filter((id) => examBuilderState.selectedUnitIds.has(id));
  const { alloc, pct, sumCustom } = computeUnitQuestionAllocations(
    selectedIds,
    examBuilderState.weightMode,
    examBuilderState.customWeights,
    examBuilderState.totalQuestions
  );

  equalBtn?.classList.toggle('active', examBuilderState.weightMode === 'equal');
  customBtn?.classList.toggle('active', examBuilderState.weightMode === 'custom');
  if (selectAllBtn) {
    selectAllBtn.textContent =
      selectedIds.length === units.length ? 'جميع الوحدات محددة ✓' : 'اختيار جميع الوحدات (شامل 1–6)';
  }

  listEl.innerHTML = units
    .map((u) => {
      const checked = examBuilderState.selectedUnitIds.has(u.id);
      const qCount = checked ? alloc[u.id] || 0 : 0;
      const shownPct =
        !checked
          ? 0
          : examBuilderState.weightMode === 'equal'
            ? pct[u.id] || 0
            : Math.max(0, Math.min(100, Number(examBuilderState.customWeights[u.id] || 0)));

      return `
        <div class="exam-unit-row${checked ? '' : ' is-unchecked'}" data-exam-unit-row="${u.id}">
          <div class="exam-unit-row-top">
            <label class="exam-unit-check-label">
              <input type="checkbox" data-exam-unit-check="${u.id}" ${checked ? 'checked' : ''} />
              <span><strong class="ltr" dir="ltr">${escapeHtml(u.number)}</strong> — ${escapeHtml(u.titleAr || u.titleEn)}</span>
            </label>
            <span class="exam-unit-alloc-pill">${checked ? `${qCount} سؤال (${examBuilderState.weightMode === 'equal' ? shownPct : pct[u.id] || 0}%)` : 'غير مشمولة'}</span>
          </div>
          ${
            examBuilderState.weightMode === 'custom' && checked
              ? `
                <div class="exam-unit-slider-row">
                  <input type="range" min="0" max="100" step="1" value="${shownPct}" data-exam-unit-range="${u.id}" aria-label="نسبة التركيز للوحدة ${u.id}" />
                  <div class="exam-pct-input-wrap">
                    <input type="number" class="exam-pct-input ltr" dir="ltr" min="0" max="100" value="${shownPct}" data-exam-unit-pct="${u.id}" aria-label="النسبة المئوية للوحدة ${u.id}" />
                    <span>%</span>
                  </div>
                </div>
              `
              : ''
          }
        </div>
      `;
    })
    .join('');

  if (summaryRow && totalTextEl) {
    if (!selectedIds.length) {
      summaryRow.classList.add('is-warn');
      totalTextEl.textContent = '⚠️ يرجى اختيار وحدة واحدة على الأقل لإنشاء الاختبار.';
      normBtn?.classList.add('hidden');
    } else if (examBuilderState.weightMode === 'equal') {
      summaryRow.classList.remove('is-warn');
      totalTextEl.textContent = `توزيع متساوٍ تلقائي على ${selectedIds.length} وحدات • إجمالي ${examBuilderState.totalQuestions} سؤالاً (100% ✓)`;
      normBtn?.classList.add('hidden');
    } else {
      const isExact100 = sumCustom === 100;
      summaryRow.classList.toggle('is-warn', !isExact100);
      totalTextEl.textContent = isExact100
        ? `مجموع النسب المحددة: 100% ✓ • إجمالي ${examBuilderState.totalQuestions} سؤالاً`
        : `مجموع النسب حالياً: ${sumCustom}% (يُفضّل أن يساوي 100% — أو سيُطبّق التوزيع نسبياً تلقائياً)`;
      normBtn?.classList.toggle('hidden', isExact100);
    }
  }

  listEl.querySelectorAll('[data-exam-unit-check]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const uid = Number(cb.dataset.examUnitCheck);
      if (cb.checked) examBuilderState.selectedUnitIds.add(uid);
      else examBuilderState.selectedUnitIds.delete(uid);
      if (examBuilderState.weightMode === 'equal') {
        const sel = Array.from(examBuilderState.selectedUnitIds).sort((a, b) => a - b);
        const eq = distributeEqualPercentages(sel);
        sel.forEach((id) => {
          examBuilderState.customWeights[id] = eq[id];
        });
      }
      renderExamUnitsWeightList();
    });
  });

  listEl.querySelectorAll('[data-exam-unit-range]').forEach((rng) => {
    rng.addEventListener('input', () => {
      const uid = Number(rng.dataset.examUnitRange);
      examBuilderState.customWeights[uid] = Math.max(0, Math.min(100, Number(rng.value || 0)));
      const numInput = listEl.querySelector(`[data-exam-unit-pct="${uid}"]`);
      if (numInput) numInput.value = String(examBuilderState.customWeights[uid]);
      updateExamWeightLiveBadges();
    });
  });

  listEl.querySelectorAll('[data-exam-unit-pct]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const uid = Number(inp.dataset.examUnitPct);
      const val = Math.max(0, Math.min(100, Number(inp.value || 0)));
      examBuilderState.customWeights[uid] = val;
      const rangeInput = listEl.querySelector(`[data-exam-unit-range="${uid}"]`);
      if (rangeInput) rangeInput.value = String(val);
      updateExamWeightLiveBadges();
    });
  });
}

function updateExamWeightLiveBadges() {
  const listEl = document.getElementById('examUnitsWeightList');
  const summaryRow = document.getElementById('examWeightSummaryRow');
  const totalTextEl = document.getElementById('examWeightTotalText');
  const normBtn = document.getElementById('examNormalizeWeightsBtn');
  if (!listEl || !state.data?.units) return;

  const selectedIds = state.data.units.map((u) => u.id).filter((id) => examBuilderState.selectedUnitIds.has(id));
  const { alloc, pct, sumCustom } = computeUnitQuestionAllocations(
    selectedIds,
    examBuilderState.weightMode,
    examBuilderState.customWeights,
    examBuilderState.totalQuestions
  );

  selectedIds.forEach((uid) => {
    const row = listEl.querySelector(`[data-exam-unit-row="${uid}"]`);
    const pill = row?.querySelector('.exam-unit-alloc-pill');
    if (pill) pill.textContent = `${alloc[uid] || 0} سؤال (${pct[uid] || 0}%)`;
  });

  if (summaryRow && totalTextEl) {
    const isExact100 = sumCustom === 100;
    summaryRow.classList.toggle('is-warn', !isExact100);
    totalTextEl.textContent = isExact100
      ? `مجموع النسب المحددة: 100% ✓ • إجمالي ${examBuilderState.totalQuestions} سؤالاً`
      : `مجموع النسب حالياً: ${sumCustom}% (يُفضّل أن يساوي 100% — أو سيُطبّق التوزيع نسبياً تلقائياً)`;
    normBtn?.classList.toggle('hidden', isExact100);
  }
}

function getSelectedExamTypes() {
  const grid = document.getElementById('examTypesGrid');
  if (!grid) return [];
  return Array.from(grid.querySelectorAll('input[type="checkbox"]:checked')).map((elCb) => elCb.value);
}

function blankWordInSentence(sentence, word) {
  const s = String(sentence || '').trim();
  const w = String(word || '').trim();
  if (!s || !w) return '';
  const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = new RegExp(`(?<![A-Za-z])${esc}(?![A-Za-z])`, 'i');
  if (!rx.test(s)) return '';
  return s.replace(rx, '______');
}

function generateExamQuestionsForUnit(unit, count, allowedTypes, hideArabic = false) {
  if (count <= 0) return { mcqs: [], matchPairs: [] };
  const vocab = Array.isArray(unit.vocabulary) ? unit.vocabulary : [];
  const curatedGrammar = (unit.quiz || []).filter((q) => q.type !== 'matching' && q.category === 'grammar');

  const usedVocabIds = new Set();
  const usedGrammarIds = new Set();
  const mcqs = [];
  const matchPairs = [];

  const wantsMatch = allowedTypes.includes('matching');
  const mcqTypes = allowedTypes.filter((t) => t !== 'matching');

  const makeMatchPairFromVocab = (v) => {
    if (hideArabic) {
      const blanked = blankWordInSentence(v.exampleEn, v.word);
      if (!blanked) return null;
      return { unitId: unit.id, left: blanked, right: v.word, isEnOnly: true };
    }
    if (!v.word || !v.arabic) return null;
    return { unitId: unit.id, left: v.word, right: v.arabic, isEnOnly: false };
  };

  // إذا تم اختيار التوصيل فقط
  if (wantsMatch && !mcqTypes.length) {
    const pool = shuffleArray(vocab.filter((v) => v.word));
    const seenRight = new Set();
    for (const v of pool) {
      if (matchPairs.length >= count) break;
      const pair = makeMatchPairFromVocab(v);
      if (!pair) continue;
      const key = pair.right.trim().toLowerCase();
      if (seenRight.has(key)) continue;
      seenRight.add(key);
      matchPairs.push(pair);
    }
    return { mcqs, matchPairs };
  }

  let targetMatchCount = 0;
  if (wantsMatch && count >= 3) {
    targetMatchCount = Math.max(1, Math.min(3, Math.round(count * 0.2)));
  }
  const targetMcqCount = count - targetMatchCount;

  const makeContext = () => {
    const candidates = shuffleArray(vocab.filter((v) => v.word && v.exampleEn && !usedVocabIds.has(v.id)));
    for (const item of candidates) {
      const q = buildContextBlankQuestion(item, vocab, Math.random().toString(36).slice(2, 6));
      if (q) {
        usedVocabIds.add(item.id);
        return {
          ...q,
          unitId: unit.id,
          section: 'vocab',
          questionAr: hideArabic ? 'Choose the correct word to complete the sentence:' : q.questionAr,
          contextHintAr: hideArabic ? '' : q.contextHintAr
        };
      }
    }
    return null;
  };

  const makeVocabEnAr = () => {
    if (hideArabic) return makeContext();
    const candidates = shuffleArray(vocab.filter((v) => v.word && v.arabic && !usedVocabIds.has(v.id)));
    for (const item of candidates) {
      const dist = [];
      const seen = new Set([item.arabic.trim()]);
      for (const o of shuffleArray(vocab.filter((x) => x.id !== item.id))) {
        const ar = (o.arabic || '').trim();
        if (!ar || seen.has(ar)) continue;
        seen.add(ar);
        dist.push(ar);
        if (dist.length === 3) break;
      }
      if (dist.length === 3) {
        usedVocabIds.add(item.id);
        return shuffleMcqOptions({
          unitId: unit.id,
          section: 'vocab',
          questionAr: `ما معنى كلمة "${item.word}"؟`,
          promptEn: item.word,
          options: [item.arabic, ...dist],
          correctIndex: 0
        });
      }
    }
    return null;
  };

  const makeVocabArEn = () => {
    if (hideArabic) return makeContext();
    const candidates = shuffleArray(vocab.filter((v) => v.word && v.arabic && !usedVocabIds.has(v.id)));
    for (const item of candidates) {
      const dist = [];
      const seen = new Set([item.word.trim().toLowerCase()]);
      for (const o of shuffleArray(vocab.filter((x) => x.id !== item.id))) {
        const en = (o.word || '').trim();
        if (!en || seen.has(en.toLowerCase())) continue;
        seen.add(en.toLowerCase());
        dist.push(en);
        if (dist.length === 3) break;
      }
      if (dist.length === 3) {
        usedVocabIds.add(item.id);
        return shuffleMcqOptions({
          unitId: unit.id,
          section: 'vocab',
          questionAr: `اختر الكلمة الإنجليزية التي تعني «${item.arabic}»:`,
          options: [item.word, ...dist],
          correctIndex: 0
        });
      }
    }
    return null;
  };

  const makeGrammar = () => {
    const candidates = shuffleArray(curatedGrammar.filter((q) => !usedGrammarIds.has(q.id || q.promptEn)));
    if (!candidates.length) return null;
    const pick = candidates[0];
    usedGrammarIds.add(pick.id || pick.promptEn);
    const promptEn = String(pick.promptEn || '').trim();
    const enQuestion =
      promptEn.endsWith('?') && !promptEn.includes('______')
        ? 'Choose the correct answer:'
        : 'Choose the correct grammar option to complete the sentence:';
    return shuffleMcqOptions({
      ...pick,
      unitId: unit.id,
      section: 'grammar',
      questionAr: hideArabic ? enQuestion : pick.questionAr
    });
  };

  const makeSyllables = () => {
    const candidates = shuffleArray(
      vocab.filter((v) => !usedVocabIds.has(v.id) && v.syllables && v.syllables.includes('-') && !v.word.includes(' '))
    );
    for (const item of candidates) {
      const wrongs = generateWrongSyllables(item.syllables);
      if (wrongs.length === 3) {
        usedVocabIds.add(item.id);
        return shuffleMcqOptions({
          unitId: unit.id,
          section: 'syllables',
          questionAr: hideArabic
            ? `Choose the correct syllable division for "${item.word}":`
            : `ما التقسيم الصحيح للمقاطع الصوتية لكلمة "${item.word}"؟`,
          promptEn: item.word,
          options: [item.syllables, ...wrongs],
          correctIndex: 0
        });
      }
    }
    return null;
  };

  const makers = {
    vocab_en_ar: makeVocabEnAr,
    vocab_ar_en: makeVocabArEn,
    context: makeContext,
    grammar: makeGrammar,
    syllables: makeSyllables
  };

  const rotatedTypes = shuffleArray(mcqTypes);
  let cursor = 0;
  let guard = 0;
  while (mcqs.length < targetMcqCount && guard < targetMcqCount * 6) {
    guard += 1;
    const t = rotatedTypes[cursor % rotatedTypes.length];
    cursor += 1;
    const q = makers[t]?.();
    if (q) mcqs.push(q);
  }

  if (wantsMatch && (targetMatchCount > 0 || mcqs.length < count)) {
    const neededMatch = count - mcqs.length;
    const pool = shuffleArray(vocab.filter((v) => v.word && !usedVocabIds.has(v.id)));
    const seenRight = new Set();
    for (const v of [...pool, ...shuffleArray(vocab)]) {
      if (matchPairs.length >= neededMatch) break;
      const pair = makeMatchPairFromVocab(v);
      if (!pair) continue;
      const key = pair.right.trim().toLowerCase();
      if (seenRight.has(key)) continue;
      seenRight.add(key);
      usedVocabIds.add(v.id);
      matchPairs.push(pair);
    }
  }

  return { mcqs, matchPairs };
}

function normalizeExamModelLabel(modelLabel, hideArabic) {
  if (!modelLabel) return '';
  if (!hideArabic) return modelLabel;
  const map = { 'نموذج أ': 'Form A', 'نموذج ب': 'Form B', 'نموذج ج': 'Form C' };
  return map[modelLabel] || modelLabel;
}

function prepareExamRenderModel(exam) {
  const letters = ['A', 'B', 'C', 'D'];
  const hideArabic = Boolean(exam.hideArabic);
  const sectionsDef = [
    {
      key: 'vocab',
      titleAr: 'القسم الأول: المفردات وإكمال الجمل',
      titleEn: 'Vocabulary & Context'
    },
    {
      key: 'grammar',
      titleAr: 'القسم الثاني: القواعد النحوية',
      titleEn: 'Grammar'
    },
    {
      key: 'syllables',
      titleAr: 'القسم الثالث: المقاطع الصوتية والنطق',
      titleEn: 'Syllables & Pronunciation'
    }
  ];

  let qNum = 0;
  const answerRows = [];
  const sections = [];

  sectionsDef.forEach((sec) => {
    const rawItems = exam.mcqs.filter((q) => q.section === sec.key);
    if (!rawItems.length) return;
    const items = rawItems.map((q) => {
      qNum += 1;
      const ansLetter = letters[q.correctIndex] || 'A';
      const ansText = q.options?.[q.correctIndex] || '';
      answerRows.push({ num: qNum, unitId: q.unitId, answer: `${ansLetter} — ${ansText}` });
      return { ...q, num: qNum };
    });
    sections.push({
      key: sec.key,
      headingLeft: hideArabic ? `Section ${sections.length + 1}: ${sec.titleEn}` : sec.titleAr,
      headingRight: hideArabic ? `(${items.length} Questions)` : `${sec.titleEn} (${items.length})`,
      items
    });
  });

  const matchingTables = [];
  if (exam.matchPairs.length) {
    for (let i = 0; i < exam.matchPairs.length; i += 8) {
      const chunk = exam.matchPairs.slice(i, i + 8);
      const rightShuffled = shuffleArray(chunk.map((p, idx) => ({ idx, right: p.right })));
      const letterByOrigIdx = {};
      rightShuffled.forEach((r, pos) => {
        letterByOrigIdx[r.idx] = String.fromCharCode(97 + pos);
      });
      const rows = chunk.map((p, idx) => {
        qNum += 1;
        const correctLetter = letterByOrigIdx[idx];
        answerRows.push({ num: qNum, unitId: p.unitId, answer: `${correctLetter}) ${p.right}` });
        return {
          num: qNum,
          unitId: p.unitId,
          left: p.left,
          rightLetter: String.fromCharCode(97 + idx),
          rightText: rightShuffled[idx].right
        };
      });
      matchingTables.push({ groupIndex: matchingTables.length + 1, rows });
    }
  }

  const defaultArTitle = 'اختبار شامل — اللغة الإنجليزية (Super Goal 2)';
  const displayTitle =
    hideArabic && (!exam.title || exam.title === defaultArTitle || /[\u0600-\u06FF]/.test(exam.title))
      ? 'Comprehensive English Exam — Super Goal 2'
      : exam.title || defaultArTitle;

  const displaySchool =
    hideArabic && (!exam.schoolName || /[\u0600-\u06FF]/.test(exam.schoolName))
      ? 'Grade 8 — Super Goal 2'
      : exam.schoolName || 'الصف الثاني المتوسط — منهج Super Goal 2';

  const displayModel = normalizeExamModelLabel(exam.modelLabel, hideArabic);
  const focusSummaryText = exam.unitBreakdown
    .map((b) =>
      hideArabic ? `Unit ${b.unitId}: ${b.count} Qs (${b.pct}%)` : `Unit ${b.unitId}: ${b.count} سؤال (${b.pct}%)`
    )
    .join(' • ');

  return {
    ...exam,
    hideArabic,
    displayTitle,
    displaySchool,
    displayModel,
    focusSummaryText,
    sections,
    matchingTables,
    answerRows
  };
}

function renderPrintableExamHtml(model) {
  const letters = ['A', 'B', 'C', 'D'];
  const enOnly = model.hideArabic;
  const unitTagsOn = model.showUnitTags;

  const mcqSectionsHtml = model.sections
    .map((sec) => {
      const itemsHtml = sec.items
        .map((q) => {
          const optsHtml = (q.options || [])
            .map((opt, idx) => {
              const isLatin = enOnly || /^[A-Za-z0-9\s\-'.?!,]+$/.test(opt);
              return `
                <div class="exam-q-opt">
                  <span class="exam-opt-letter">${letters[idx] || idx + 1}</span>
                  <span class="${isLatin ? 'ltr' : ''}" ${isLatin ? 'dir="ltr"' : ''}>${escapeHtml(opt)}</span>
                </div>
              `;
            })
            .join('');

          const qTextHtml = enOnly ? escapeHtml(q.questionAr) : escapeBiDiHtml(q.questionAr);
          return `
            <div class="exam-q-item">
              <div class="exam-q-head">
                <span class="exam-q-num">${q.num}. ${qTextHtml}</span>
                ${unitTagsOn ? `<span class="exam-q-unit-tag ltr" dir="ltr">U${q.unitId}</span>` : ''}
              </div>
              ${q.promptEn ? `<div class="exam-q-prompt-en">${escapeHtml(q.promptEn)}</div>` : ''}
              
              <div class="exam-q-options">${optsHtml}</div>
            </div>
          `;
        })
        .join('');

      return `
        <div class="exam-sec-heading">
          <span>${escapeHtml(sec.headingLeft)}</span>
          <span class="ltr" dir="ltr">${escapeHtml(sec.headingRight)}</span>
        </div>
        ${itemsHtml}
      `;
    })
    .join('');

  let matchingHtml = '';
  if (model.matchingTables.length) {
    const tablesHtml = model.matchingTables
      .map((tbl) => {
        const rowsHtml = tbl.rows
          .map(
            (r) => `
              <tr>
                <td style="width: 50%;"><strong class="ltr" dir="ltr">${r.num}. ${escapeHtml(r.left)}</strong>${unitTagsOn ? ` <span class="exam-q-unit-tag ltr" dir="ltr">U${r.unitId}</span>` : ''}</td>
                <td style="width: 12%; text-align: center; font-weight: 700;">( &nbsp;&nbsp;&nbsp; )</td>
                <td style="width: 38%;" class="${enOnly ? 'ltr' : ''}" ${enOnly ? 'dir="ltr"' : ''}><strong>${r.rightLetter})</strong> ${escapeHtml(r.rightText)}</td>
              </tr>
            `
          )
          .join('');

        const instr = enOnly
          ? `Match each sentence in Column (A) with the correct word in Column (B)${model.matchingTables.length > 1 ? ` — Part ${tbl.groupIndex}` : ''}:`
          : `وصّل كل كلمة في العمود (A) بالحرف المناسب لمعناها في العمود (B)${model.matchingTables.length > 1 ? ` — المجموعة ${tbl.groupIndex}` : ''}:`;

        return `
          <div class="exam-q-item">
            <div class="exam-q-head"><span class="exam-q-num">${escapeHtml(instr)}</span></div>
            <table class="exam-match-table">
              <thead>
                <tr>
                  <th>${enOnly ? 'Column (A)' : 'العمود (A) — الكلمة'}</th>
                  <th>${enOnly ? 'Answer' : 'الإجابة'}</th>
                  <th>${enOnly ? 'Column (B)' : 'العمود (B) — المعنى'}</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        `;
      })
      .join('');

    matchingHtml = `
      <div class="exam-sec-heading">
        <span>${enOnly ? `Section ${model.sections.length + 1}: Matching` : 'قسم التوصيل'}</span>
        <span class="ltr" dir="ltr">${enOnly ? `(${model.matchPairs.length} Items)` : `Matching (${model.matchPairs.length})`}</span>
      </div>
      ${tablesHtml}
    `;
  }

  const answerKeyHtml = model.includeAnswerKey
    ? `
      <div class="exam-answer-key-page">
        <div class="exam-sheet-header">
          <div class="exam-sheet-header-top" style="margin-bottom: 6px; padding-bottom: 6px;">
            <div>
              <h2 class="exam-sheet-title">${enOnly ? 'Answer Key' : 'نموذج الإجابة — Answer Key'}</h2>
              <p class="exam-sheet-subtitle">${escapeHtml(model.displayTitle)}${model.displayModel ? ` — ${escapeHtml(model.displayModel)}` : ''}</p>
            </div>
            <div class="exam-score-box">
              <span>${enOnly ? 'Total Marks' : 'إجمالي الدرجات'}</span>
              <strong class="ltr" dir="ltr">${model.totalMarks}</strong>
            </div>
          </div>
          <div class="exam-focus-line" style="margin-top: 0; border-top: none; padding-top: 0;">
            ${enOnly ? 'Units & Focus:' : 'توزيع التركيز الفعلي:'} ${escapeHtml(model.focusSummaryText)}
          </div>
        </div>
        <div class="exam-answer-grid">
          ${model.answerRows
            .map(
              (r) => `
                <div class="exam-answer-cell">
                  <strong>${enOnly ? `Q${r.num}` : `س ${r.num}`} ${unitTagsOn ? `(U${r.unitId})` : ''}</strong>
                  <span>${enOnly ? escapeHtml(r.answer) : escapeBiDiHtml(r.answer)}</span>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
    `
    : '';

  return `
    <div class="exam-sheet-doc${enOnly ? ' is-en-only' : ''}" dir="${enOnly ? 'ltr' : 'rtl'}">
      <div class="exam-sheet-header">
        <div class="exam-sheet-header-top">
          <div>
            <h1 class="exam-sheet-title">${escapeHtml(model.displayTitle)}${model.displayModel ? ` (${escapeHtml(model.displayModel)})` : ''}</h1>
            <p class="exam-sheet-subtitle">${escapeHtml(model.displaySchool)}</p>
          </div>
          <div class="exam-score-box">
            <span>${enOnly ? 'Score' : 'الدرجة'}</span>
            <strong class="ltr" dir="ltr">____ / ${model.totalMarks}</strong>
          </div>
        </div>
        <div class="exam-student-fields">
          <div>${enOnly ? 'Student Name: ________________________' : 'اسم الطالب: _________________________'}</div>
          <div>${enOnly ? 'Class: __________' : 'الفصل: ___________'}</div>
          <div>${enOnly ? 'Date: ___ / ___ / ___' : 'التاريخ: ____ / ____ / ____'}</div>
        </div>
        <div class="exam-focus-line">
          ${enOnly ? 'Units & Focus:' : 'الوحدات المشمولة ونسبة التركيز:'} ${escapeHtml(model.focusSummaryText)}
        </div>
      </div>

      ${mcqSectionsHtml}
      ${matchingHtml}
      ${answerKeyHtml}
    </div>
  `;
}

function buildWordCompatibleExamHtml(model) {
  const letters = ['A', 'B', 'C', 'D'];
  const enOnly = model.hideArabic;
  const dir = enOnly ? 'ltr' : 'rtl';
  const align = enOnly ? 'left' : 'right';
  const oppAlign = enOnly ? 'right' : 'left';
  const fontFamily = enOnly ? 'Calibri, Arial, sans-serif' : 'Cairo, Arial, Tahoma, sans-serif';
  const unitTagsOn = model.showUnitTags;

  const sectionsHtml = model.sections
    .map((sec) => {
      const itemsHtml = sec.items
        .map((q) => {
          const opts = q.options || [];
          const optCell = (idx) => {
            if (idx >= opts.length) return '<td></td>';
            const optText = opts[idx];
            const isLatin = enOnly || /^[A-Za-z0-9\s\-'.?!,]+$/.test(optText);
            return `<td style="width:50%; padding:4px 6px; border:1px solid #CBD5E1; font-size:10.5pt; direction:${isLatin ? 'ltr' : dir}; text-align:${isLatin ? 'left' : align};"><strong>(${letters[idx]})</strong> ${escapeHtml(optText)}</td>`;
          };

          return `
            <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse; margin-bottom:8pt; border:1px solid #CBD5E1; page-break-inside:avoid;">
              <tr>
                <td colspan="2" style="padding:6px 8px; background:#F8FAFC; font-size:11pt; font-weight:bold; text-align:${align};">
                  ${q.num}. ${escapeHtml(q.questionAr)}
                  ${unitTagsOn ? `<span style="font-size:9pt; color:#475569; font-weight:normal;"> [U${q.unitId}]</span>` : ''}
                  ${q.promptEn ? `<div style="direction:ltr; text-align:left; font-family:Calibri, Arial, sans-serif; font-size:11pt; margin-top:4pt; color:#0F172A;">${escapeHtml(q.promptEn)}</div>` : ''}
                  
                </td>
              </tr>
              <tr>${optCell(0)}${optCell(1)}</tr>
              <tr>${optCell(2)}${optCell(3)}</tr>
            </table>
          `;
        })
        .join('');

      return `
        <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse; margin:12pt 0 6pt; background:#EEF2F6; border-${align}:4pt solid #0F6E6E;">
          <tr>
            <td style="padding:5px 8px; font-size:11.5pt; font-weight:bold; text-align:${align};">${escapeHtml(sec.headingLeft)}</td>
            <td style="padding:5px 8px; font-size:10.5pt; font-weight:bold; text-align:${oppAlign}; direction:ltr;">${escapeHtml(sec.headingRight)}</td>
          </tr>
        </table>
        ${itemsHtml}
      `;
    })
    .join('');

  let matchingHtml = '';
  if (model.matchingTables.length) {
    const tablesHtml = model.matchingTables
      .map((tbl) => {
        const instr = enOnly
          ? `Match each sentence in Column (A) with the correct word in Column (B)${model.matchingTables.length > 1 ? ` — Part ${tbl.groupIndex}` : ''}:`
          : `وصّل كل كلمة في العمود (A) بالحرف المناسب لمعناها في العمود (B)${model.matchingTables.length > 1 ? ` — المجموعة ${tbl.groupIndex}` : ''}:`;
        const rowsHtml = tbl.rows
          .map(
            (r) => `
              <tr>
                <td style="width:50%; padding:5px 7px; border:1px solid #94A3B8; direction:ltr; text-align:left; font-size:10.5pt;"><strong>${r.num}. ${escapeHtml(r.left)}</strong>${unitTagsOn ? ` <span style="font-size:8.5pt; color:#475569;">[U${r.unitId}]</span>` : ''}</td>
                <td style="width:12%; padding:5px 4px; border:1px solid #94A3B8; text-align:center; font-weight:bold;">( &nbsp;&nbsp;&nbsp; )</td>
                <td style="width:38%; padding:5px 7px; border:1px solid #94A3B8; direction:${enOnly ? 'ltr' : 'rtl'}; text-align:${enOnly ? 'left' : 'right'}; font-size:10.5pt;"><strong>${r.rightLetter})</strong> ${escapeHtml(r.rightText)}</td>
              </tr>
            `
          )
          .join('');
        return `
          <p style="margin:6pt 0 4pt; font-weight:bold; font-size:10.5pt;">${escapeHtml(instr)}</p>
          <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse; margin-bottom:10pt;">
            <thead>
              <tr style="background:#F1F5F9;">
                <th style="padding:5px; border:1px solid #94A3B8; text-align:center;">${enOnly ? 'Column (A)' : 'العمود (A) — الكلمة'}</th>
                <th style="padding:5px; border:1px solid #94A3B8; text-align:center;">${enOnly ? 'Answer' : 'الإجابة'}</th>
                <th style="padding:5px; border:1px solid #94A3B8; text-align:center;">${enOnly ? 'Column (B)' : 'العمود (B) — المعنى'}</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        `;
      })
      .join('');

    matchingHtml = `
      <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse; margin:12pt 0 6pt; background:#EEF2F6; border-${align}:4pt solid #0F6E6E;">
        <tr>
          <td style="padding:5px 8px; font-size:11.5pt; font-weight:bold; text-align:${align};">${enOnly ? `Section ${model.sections.length + 1}: Matching` : 'قسم التوصيل'}</td>
          <td style="padding:5px 8px; font-size:10.5pt; font-weight:bold; text-align:${oppAlign}; direction:ltr;">${enOnly ? `(${model.matchPairs.length} Items)` : `Matching (${model.matchPairs.length})`}</td>
        </tr>
      </table>
      ${tablesHtml}
    `;
  }

  let answerKeyHtml = '';
  if (model.includeAnswerKey) {
    const ansRowsTrs = [];
    for (let i = 0; i < model.answerRows.length; i += 3) {
      const cells = [0, 1, 2].map((off) => {
        const r = model.answerRows[i + off];
        if (!r) return '<td style="width:33.3%; border:1px solid #CBD5E1; padding:4px 6px;"></td>';
        return `<td style="width:33.3%; border:1px solid #CBD5E1; padding:4px 6px; font-size:10pt;"><strong>${enOnly ? `Q${r.num}` : `س ${r.num}`}${unitTagsOn ? ` (U${r.unitId})` : ''}:</strong> ${escapeHtml(r.answer)}</td>`;
      });
      ansRowsTrs.push(`<tr>${cells.join('')}</tr>`);
    }

    answerKeyHtml = `
      <br clear="all" style="page-break-before:always; mso-break-type:section-break;" />
      <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse; border:2px solid #1E293B; margin-bottom:10pt;">
        <tr>
          <td style="padding:8px 10px; text-align:${align};">
            <div style="font-size:13pt; font-weight:bold;">${enOnly ? 'Answer Key' : 'نموذج الإجابة — Answer Key'}</div>
            <div style="font-size:10pt; color:#334155;">${escapeHtml(model.displayTitle)}${model.displayModel ? ` — ${escapeHtml(model.displayModel)}` : ''}</div>
            <div style="font-size:9pt; color:#475569; margin-top:4pt;">${enOnly ? 'Units & Focus:' : 'توزيع التركيز:'} ${escapeHtml(model.focusSummaryText)}</div>
          </td>
          <td style="width:95pt; border-${align}:2px solid #1E293B; text-align:center; padding:8px;">
            <div style="font-size:9pt; color:#475569;">${enOnly ? 'Total Marks' : 'الدرجة الكلية'}</div>
            <div style="font-size:13pt; font-weight:bold;">${model.totalMarks}</div>
          </td>
        </tr>
      </table>
      <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        ${ansRowsTrs.join('')}
      </table>
    `;
  }

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40"
      lang="${enOnly ? 'en' : 'ar'}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(model.displayTitle)}</title>
  <!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->
  <style>
    @page WordSection1 { size: 21.0cm 29.7cm; margin: 1.4cm 1.4cm 1.4cm 1.4cm; }
    div.WordSection1 { page: WordSection1; }
    body { font-family: ${fontFamily}; color: #111827; direction: ${dir}; text-align: ${align}; line-height: 1.45; }
  </style>
</head>
<body>
<div class="WordSection1">
  <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse; border:2px solid #1E293B; margin-bottom:10pt;">
    <tr>
      <td style="padding:8px 10px; text-align:${align}; border-bottom:1px solid #CBD5E1;">
        <div style="font-size:14pt; font-weight:bold;">${escapeHtml(model.displayTitle)}${model.displayModel ? ` (${escapeHtml(model.displayModel)})` : ''}</div>
        <div style="font-size:10.5pt; color:#334155; margin-top:2pt;">${escapeHtml(model.displaySchool)}</div>
      </td>
      <td style="width:95pt; border-${align}:2px solid #1E293B; border-bottom:1px solid #CBD5E1; text-align:center; padding:8px;">
        <div style="font-size:9pt; color:#475569;">${enOnly ? 'Score' : 'الدرجة'}</div>
        <div style="font-size:12pt; font-weight:bold; direction:ltr;">____ / ${model.totalMarks}</div>
      </td>
    </tr>
    <tr>
      <td colspan="2" style="padding:7px 10px; font-size:10.5pt; font-weight:bold;">
        <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          <tr>
            <td style="width:50%; text-align:${align};">${enOnly ? 'Student Name: ______________________' : 'اسم الطالب: ______________________'}</td>
            <td style="width:25%; text-align:${align};">${enOnly ? 'Class: _________' : 'الفصل: _________'}</td>
            <td style="width:25%; text-align:${align};">${enOnly ? 'Date: ___/___/___' : 'التاريخ: ___/___/___'}</td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td colspan="2" style="padding:5px 10px; border-top:1px dashed #CBD5E1; font-size:9pt; color:#475569;">
        ${enOnly ? 'Units & Focus:' : 'الوحدات المشمولة ونسبة التركيز:'} ${escapeHtml(model.focusSummaryText)}
      </td>
    </tr>
  </table>

  ${sectionsHtml}
  ${matchingHtml}
  ${answerKeyHtml}
</div>
</body>
</html>`;
}

function generateComprehensiveExam() {
  if (!state.data?.units) return;
  const selectedIds = state.data.units
    .map((u) => u.id)
    .filter((id) => examBuilderState.selectedUnitIds.has(id));

  if (!selectedIds.length) {
    showToast('يرجى اختيار وحدة واحدة على الأقل أولاً.');
    return;
  }

  const allowedTypes = getSelectedExamTypes();
  if (!allowedTypes.length) {
    showToast('يرجى اختيار نوع واحد على الأقل من الأسئلة.');
    return;
  }

  const countInput = document.getElementById('examTotalQuestionsInput');
  const totalQ = Math.max(5, Math.min(50, parseInt(countInput?.value || '20', 10) || 20));
  examBuilderState.totalQuestions = totalQ;
  if (countInput) countInput.value = String(totalQ);

  const hideArabic = Boolean(document.getElementById('examHideArabic')?.checked);

  const { alloc, pct } = computeUnitQuestionAllocations(
    selectedIds,
    examBuilderState.weightMode,
    examBuilderState.customWeights,
    totalQ
  );

  const allMcqs = [];
  const allMatchPairs = [];
  const actualByUnit = {};

  selectedIds.forEach((uid) => {
    const unit = state.data.units.find((u) => u.id === uid);
    if (!unit) return;
    const needed = alloc[uid] || 0;
    const res = generateExamQuestionsForUnit(unit, needed, allowedTypes, hideArabic);
    allMcqs.push(...res.mcqs);
    allMatchPairs.push(...res.matchPairs);
    actualByUnit[uid] = res.mcqs.length + res.matchPairs.length;
  });

  const totalMarks = allMcqs.length + allMatchPairs.length;
  if (totalMarks === 0) {
    showToast('تعذر توليد أسئلة بهذه الإعدادات. يرجى تفعيل نوع إضافي من الأسئلة.');
    return;
  }

  const title = (document.getElementById('examTitleInput')?.value || '').trim();
  const schoolName = (document.getElementById('examSchoolInput')?.value || '').trim();
  const modelLabel = document.getElementById('examModelSelect')?.value || '';
  const includeAnswerKey = Boolean(document.getElementById('examIncludeAnswerKey')?.checked);
  const showUnitTags = Boolean(document.getElementById('examShowUnitTags')?.checked);

  const unitBreakdown = selectedIds.map((uid) => ({
    unitId: uid,
    count: actualByUnit[uid] || 0,
    pct: totalMarks > 0 ? Math.round(((actualByUnit[uid] || 0) / totalMarks) * 100) : pct[uid] || 0
  }));

  const rawExam = {
    title,
    schoolName,
    modelLabel,
    hideArabic,
    includeAnswerKey,
    showUnitTags,
    mcqs: shuffleArray(allMcqs),
    matchPairs: shuffleArray(allMatchPairs),
    totalMarks,
    unitBreakdown
  };

  const renderModel = prepareExamRenderModel(rawExam);
  const html = renderPrintableExamHtml(renderModel);
  examBuilderState.lastGenerated = { model: renderModel, html };

  const previewWrap = document.getElementById('examPreviewWrap');
  const previewSheet = document.getElementById('examPreviewSheet');
  const previewSummary = document.getElementById('examPreviewSummary');
  const printSheet = document.getElementById('examPrintSheet');

  if (previewSheet) previewSheet.innerHTML = html;
  if (printSheet) printSheet.innerHTML = html;
  if (previewSummary) {
    previewSummary.textContent = `تم إنشاء اختبار ${hideArabic ? '(إنجليزي خالص) ' : ''}من ${totalMarks} سؤالاً (${unitBreakdown.map((b) => `U${b.unitId}: ${b.count}`).join(' • ')})`;
  }
  updateExamFormatUi();
  if (previewWrap) {
    previewWrap.classList.remove('hidden');
    previewWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  showToast(`تم إنشاء الاختبار الشامل (${totalMarks} سؤالاً) بنجاح ✓`);
}

function isGeneratedExamStale() {
  const last = examBuilderState.lastGenerated?.model;
  if (!last) return true;
  const hideArabic = Boolean(document.getElementById('examHideArabic')?.checked);
  const includeAnswerKey = Boolean(document.getElementById('examIncludeAnswerKey')?.checked);
  const showUnitTags = Boolean(document.getElementById('examShowUnitTags')?.checked);
  const modelLabel = document.getElementById('examModelSelect')?.value || '';
  const title = (document.getElementById('examTitleInput')?.value || '').trim();
  const schoolName = (document.getElementById('examSchoolInput')?.value || '').trim();
  return (
    Boolean(last.hideArabic) !== hideArabic ||
    Boolean(last.includeAnswerKey) !== includeAnswerKey ||
    Boolean(last.showUnitTags) !== showUnitTags ||
    (last.modelLabel || '') !== modelLabel ||
    (last.title || '') !== title ||
    (last.schoolName || '') !== schoolName
  );
}

function printGeneratedExamPdf() {
  if (!examBuilderState.lastGenerated || isGeneratedExamStale()) {
    generateComprehensiveExam();
  }
  if (!examBuilderState.lastGenerated) return;

  const printSheet = document.getElementById('examPrintSheet');
  if (printSheet) printSheet.innerHTML = examBuilderState.lastGenerated.html;

  document.body.classList.add('printing-exam');
  const cleanup = () => {
    document.body.classList.remove('printing-exam');
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  setTimeout(() => {
    window.print();
    setTimeout(cleanup, 2500);
  }, 60);
}

function downloadExamAsWord() {
  if (!examBuilderState.lastGenerated || isGeneratedExamStale()) {
    generateComprehensiveExam();
  }
  if (!examBuilderState.lastGenerated) return;

  const wordHtml = buildWordCompatibleExamHtml(examBuilderState.lastGenerated.model);
  const blob = new Blob(['\uFEFF', wordHtml], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  const suffix = examBuilderState.lastGenerated.model.hideArabic ? '_EN' : '';
  a.href = url;
  a.download = `SuperGoal2_Exam${suffix}_${dateStr}.doc`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showToast('تم تنزيل ملف الاختبار بصيغة MS Word (.doc) قابل للتعديل ✓');
}

function openExamBuilderModal() {
  const modal = document.getElementById('examBuilderModal');
  if (!modal || !state.data) return;
  renderExamUnitsWeightList();
  updateExamFormatUi();
  modal.classList.remove('hidden');
}

function closeExamBuilderModal() {
  document.getElementById('examBuilderModal')?.classList.add('hidden');
}

function bindExamBuilderEvents() {
  document.getElementById('openExamBuilderBtn')?.addEventListener('click', openExamBuilderModal);
  document.getElementById('closeExamBuilderBtn')?.addEventListener('click', closeExamBuilderModal);
  document.getElementById('examBuilderModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'examBuilderModal') closeExamBuilderModal();
  });

  document.getElementById('examFormatPdfBtn')?.addEventListener('click', () => {
    examBuilderState.outputFormat = 'pdf';
    updateExamFormatUi();
  });

  document.getElementById('examFormatWordBtn')?.addEventListener('click', () => {
    examBuilderState.outputFormat = 'word';
    updateExamFormatUi();
  });

  const refreshExamPreviewIfVisible = () => {
    const previewWrap = document.getElementById('examPreviewWrap');
    if (examBuilderState.lastGenerated && previewWrap && !previewWrap.classList.contains('hidden')) {
      generateComprehensiveExam();
    } else {
      examBuilderState.lastGenerated = null;
    }
  };

  ['examHideArabic', 'examIncludeAnswerKey', 'examShowUnitTags', 'examModelSelect'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', refreshExamPreviewIfVisible);
  });
  ['examTitleInput', 'examSchoolInput'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', refreshExamPreviewIfVisible);
  });
  document.getElementById('examTypesGrid')?.addEventListener('change', refreshExamPreviewIfVisible);

  document.getElementById('examSelectAllUnitsBtn')?.addEventListener('click', () => {
    if (!state.data?.units) return;
    state.data.units.forEach((u) => examBuilderState.selectedUnitIds.add(u.id));
    if (examBuilderState.weightMode === 'custom') {
      normalizeCustomExamWeights();
    } else {
      renderExamUnitsWeightList();
    }
  });

  document.getElementById('examWeightModeEqual')?.addEventListener('click', () => {
    examBuilderState.weightMode = 'equal';
    const sel = Array.from(examBuilderState.selectedUnitIds).sort((a, b) => a - b);
    const eq = distributeEqualPercentages(sel);
    sel.forEach((uid) => {
      examBuilderState.customWeights[uid] = eq[uid];
    });
    renderExamUnitsWeightList();
  });

  document.getElementById('examWeightModeCustom')?.addEventListener('click', () => {
    examBuilderState.weightMode = 'custom';
    const sel = Array.from(examBuilderState.selectedUnitIds).sort((a, b) => a - b);
    const sum = sel.reduce((acc, uid) => acc + Math.max(0, Number(examBuilderState.customWeights[uid] || 0)), 0);
    if (sum <= 0) {
      const eq = distributeEqualPercentages(sel);
      sel.forEach((uid) => {
        examBuilderState.customWeights[uid] = eq[uid];
      });
    }
    renderExamUnitsWeightList();
  });

  document.getElementById('examNormalizeWeightsBtn')?.addEventListener('click', normalizeCustomExamWeights);

  document.querySelectorAll('[data-exam-count]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = Number(btn.dataset.examCount);
      examBuilderState.totalQuestions = val;
      const inp = document.getElementById('examTotalQuestionsInput');
      if (inp) inp.value = String(val);
      document.querySelectorAll('[data-exam-count]').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.examCount) === val);
      });
      renderExamUnitsWeightList();
    });
  });

  document.getElementById('examTotalQuestionsInput')?.addEventListener('input', (e) => {
    const val = Math.max(5, Math.min(50, parseInt(e.target.value || '20', 10) || 20));
    examBuilderState.totalQuestions = val;
    document.querySelectorAll('[data-exam-count]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.examCount) === val);
    });
    renderExamUnitsWeightList();
  });

  document.getElementById('generateExamBtn')?.addEventListener('click', generateComprehensiveExam);
  document.getElementById('regenerateExamBtn')?.addEventListener('click', generateComprehensiveExam);
  document.getElementById('exportExamPrimaryBtn')?.addEventListener('click', () => {
    if (examBuilderState.outputFormat === 'word') downloadExamAsWord();
    else printGeneratedExamPdf();
  });
  document.getElementById('downloadExamWordBtn')?.addEventListener('click', downloadExamAsWord);
  document.getElementById('printExamPdfBtn')?.addEventListener('click', printGeneratedExamPdf);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('examBuilderModal');
      if (modal && !modal.classList.contains('hidden')) closeExamBuilderModal();
    }
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => {});
      })
      .catch(() => {
        // ignore registration issues on non-PWA origins
      });
  }
}

function loadSavedAppMode() {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const urlMode = (params.get('mode') || '').trim().toLowerCase();
    if (urlMode === 'classic' || urlMode === 'interactive') {
      localStorage.setItem(APP_MODE_KEY, urlMode);
      return urlMode;
    }
    const saved = (localStorage.getItem(APP_MODE_KEY) || '').trim().toLowerCase();
    if (saved === 'classic' || saved === 'interactive') return saved;
  } catch {
    // ignore URL/storage access issues
  }
  return APP_DEFAULT_MODE;
}

function isInteractiveMode() {
  return state.appMode === 'interactive';
}

function applyAppMode(mode, announce = false) {
  const next = mode === 'classic' ? 'classic' : 'interactive';
  state.appMode = next;
  try {
    localStorage.setItem(APP_MODE_KEY, next);
  } catch {
    // ignore storage quota
  }

  if (document.body) {
    document.body.dataset.appMode = next;
  }

  const classicBtn = document.getElementById('modeClassicBtn');
  const interBtn = document.getElementById('modeInteractiveBtn');
  if (classicBtn) {
    classicBtn.classList.toggle('active', next === 'classic');
    classicBtn.setAttribute('aria-pressed', String(next === 'classic'));
  }
  if (interBtn) {
    interBtn.classList.toggle('active', next === 'interactive');
    interBtn.setAttribute('aria-pressed', String(next === 'interactive'));
  }

  const toolsDetails = document.getElementById('homeToolsDetails');
  if (toolsDetails) {
    toolsDetails.open = next === 'classic';
  }

  const badgeTextEl = document.getElementById('brandEditionText');
  if (badgeTextEl) {
    const isStable = state.data?.meta?.channel === 'stable';
    const ver = state.data?.meta?.version || '1.11';
    if (isStable) {
      badgeTextEl.textContent =
        next === 'classic' ? `(V1 Classic — v${ver})` : `(V1 التفاعلية — v${ver})`;
    } else {
      badgeTextEl.textContent =
        next === 'classic' ? 'v2.0 Dev (Classic)' : 'v2.0 Dev (تفاعلية)';
    }
  }

  if (next === 'interactive') {
    renderEngagement();
  }

  if (announce) {
    showToast(
      next === 'classic'
        ? 'تم التفعيل: النسخة الكلاسيكية (V1 Classic)'
        : 'تم التفعيل: النسخة التفاعلية (V1 Interactive) ✨'
    );
  }
}

function bindAppModeEvents() {
  document.getElementById('modeClassicBtn')?.addEventListener('click', () => {
    if (state.appMode !== 'classic') applyAppMode('classic', true);
  });
  document.getElementById('modeInteractiveBtn')?.addEventListener('click', () => {
    if (state.appMode !== 'interactive') applyAppMode('interactive', true);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  state.appMode = loadSavedAppMode();
  applyAppMode(state.appMode, false);
  bindGlobalEvents();
  bindOfflineEvents();
  bindBookViewerEvents();
  bindExamBuilderEvents();
  bindAppModeEvents();
  bindEngagementEvents();
  registerServiceWorker();
  loadAppData();
});

/* ==========================================================================
   التحفيز: النقاط، الهدف اليومي، سلسلة الأيام، الشارات، الاحتفال
   ========================================================================== */

const GAME_BADGES = [
  { id: 'first_quiz', icon: '🎯', title: 'أول اختبار', desc: 'أنهِ أول اختبار لك' },
  { id: 'perfect_quiz', icon: '🏆', title: 'درجة كاملة', desc: 'احصل على 100% في اختبار' },
  { id: 'goal_day', icon: '✅', title: 'هدف اليوم', desc: 'أكمل هدفك اليومي' },
  { id: 'streak_3', icon: '🔥', title: '3 أيام متتالية', desc: 'ادرس 3 أيام متتالية' },
  { id: 'streak_7', icon: '⚡', title: 'أسبوع كامل', desc: 'ادرس 7 أيام متتالية' },
  { id: 'words_10', icon: '🎙️', title: '10 كلمات منطوقة', desc: 'انطق 10 كلمات بشكل صحيح' },
  { id: 'words_50', icon: '🌟', title: '50 كلمة منطوقة', desc: 'انطق 50 كلمة بشكل صحيح' },
  { id: 'xp_500', icon: '💎', title: '500 نقطة', desc: 'اجمع 500 نقطة' }
];

const TAB_LABELS_AR = {
  conversation: 'الاستماع والمحادثة',
  vocab: 'المفردات والنطق',
  grammar: 'القواعد',
  extras: 'دروس إضافية',
  quiz: 'الاختبار'
};

const CHEERS = ['أحسنت! ✓', 'رائع! ✓', 'ممتاز! ✓', 'إجابة صحيحة ✓'];

function getDefaultGame() {
  return {
    xp: 0,
    streak: 0,
    bestStreak: 0,
    lastDay: '',
    dailyDay: '',
    dailyXp: 0,
    badges: {},
    quizzes: 0,
    perfect: 0,
    lastUnit: 0,
    lastTab: 'conversation',
    sound: true
  };
}

function loadGame() {
  try {
    const raw = localStorage.getItem(GAME_KEY);
    if (!raw) return getDefaultGame();
    return { ...getDefaultGame(), ...JSON.parse(raw) };
  } catch {
    return getDefaultGame();
  }
}

let game = loadGame();

function saveGame() {
  try {
    localStorage.setItem(GAME_KEY, JSON.stringify(game));
  } catch {
    /* تجاهل */
  }
}

function gameDayKey(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function gameLevel() {
  return Math.floor(game.xp / 100) + 1;
}

function pickCheer(run) {
  if (isInteractiveMode() && run >= 3) return `🔥 ${run} إجابات صحيحة متتالية!`;
  return CHEERS[Math.floor(Math.random() * CHEERS.length)];
}

function quizXp(qs, n) {
  qs.xp = (qs.xp || 0) + n;
  gameAddXp(n, 'quiz');
}

function gameRememberPlace(unitId, tab) {
  if (!unitId) return;
  game.lastUnit = unitId;
  game.lastTab = tab || 'conversation';
  saveGame();
}

function gameAddXp(amount) {
  const today = gameDayKey();
  const notes = [];
  if (game.lastDay !== today) {
    const y = gameDayKey(new Date(Date.now() - 86400000));
    game.streak = game.lastDay === y ? (game.streak || 0) + 1 : 1;
    game.bestStreak = Math.max(game.bestStreak || 0, game.streak);
    game.lastDay = today;
  }
  if (game.dailyDay !== today) {
    game.dailyDay = today;
    game.dailyXp = 0;
  }
  const levelBefore = gameLevel();
  const before = game.dailyXp;
  game.dailyXp += amount;
  game.xp += amount;
  if (before < DAILY_GOAL_XP && game.dailyXp >= DAILY_GOAL_XP) {
    notes.push('🎉 أكملت هدف اليوم!');
    gameCelebrate('big');
    playGameSound('win');
  }
  if (gameLevel() > levelBefore) {
    notes.push(`🚀 وصلت للمستوى ${gameLevel()}!`);
    gameCelebrate('big');
  }
  notes.push(...gameCheckBadges(true));
  saveGame();
  if (isInteractiveMode()) {
    renderEngagement();
    floatXpPop(amount);
    if (notes.length) showToast(notes.join(' • '));
  }
}

function gameCheckBadges(silent = false) {
  const unlocked = [];
  const pronounced = Object.keys(state.progress?.pronouncedWords || {}).length;
  const checks = {
    first_quiz: game.quizzes >= 1,
    perfect_quiz: game.perfect >= 1,
    goal_day: game.dailyDay === gameDayKey() && game.dailyXp >= DAILY_GOAL_XP,
    streak_3: (game.streak || 0) >= 3,
    streak_7: (game.streak || 0) >= 7,
    words_10: pronounced >= 10,
    words_50: pronounced >= 50,
    xp_500: game.xp >= 500
  };
  GAME_BADGES.forEach((b) => {
    if (checks[b.id] && !game.badges[b.id]) {
      game.badges[b.id] = Date.now();
      unlocked.push(`🏅 شارة جديدة: ${b.title}`);
    }
  });
  if (unlocked.length && isInteractiveMode()) {
    gameCelebrate('big');
    if (!silent) showToast(unlocked.join(' • '));
  }
  return unlocked;
}

function renderEngagement() {
  const card = document.getElementById('engageCard');
  if (!card) return;
  const today = gameDayKey();
  const dailyXp = game.dailyDay === today ? game.dailyXp : 0;
  const goalPct = Math.min(100, Math.round((dailyXp / DAILY_GOAL_XP) * 100));
  const ring = document.getElementById('goalRing');
  if (ring) ring.style.setProperty('--p', String(goalPct));
  ring?.classList.toggle('is-done', goalPct >= 100);
  const setText = (id, v) => {
    const n = document.getElementById(id);
    if (n) n.textContent = v;
  };
  setText('goalRingText', `${Math.min(dailyXp, DAILY_GOAL_XP)}/${DAILY_GOAL_XP}`);
  const y = gameDayKey(new Date(Date.now() - 86400000));
  const streakAlive = game.lastDay === today || game.lastDay === y;
  setText('engageStreak', String(streakAlive ? game.streak || 0 : 0));
  setText('engageXp', String(game.xp));
  setText('engageLevel', String(gameLevel()));
  const fill = document.getElementById('levelFill');
  if (fill) fill.style.width = `${game.xp % 100}%`;

  if (goalPct >= 100) {
    setText('engageHello', '🎉 أنجزت هدف اليوم!');
    setText('engageSub', 'أحسنت! كل نقطة إضافية ترفع مستواك.');
  } else if (game.xp === 0) {
    setText('engageHello', 'أهلاً بك! 👋');
    setText('engageSub', `اجمع ${DAILY_GOAL_XP} نقطة اليوم من الاستماع والنطق والاختبارات.`);
  } else {
    setText('engageHello', 'أهلاً بعودتك! 💪');
    setText('engageSub', `باقي ${DAILY_GOAL_XP - dailyXp} نقطة لإكمال هدف اليوم.`);
  }

  const cta = document.getElementById('continueBtn');
  if (cta) {
    const u = (state.data?.units || []).find((x) => x.id === game.lastUnit);
    cta.textContent = u ? `▶ تابع: ${u.number} — ${TAB_LABELS_AR[game.lastTab] || ''}` : '▶ ابدأ الوحدة 1';
  }
  const snd = document.getElementById('soundToggleBtn');
  if (snd) {
    snd.textContent = game.sound ? '🔊' : '🔇';
    snd.setAttribute('aria-pressed', String(game.sound));
  }
  const row = document.getElementById('badgeRow');
  if (row) {
    row.innerHTML = GAME_BADGES.map(
      (b) =>
        `<span class="badge-chip${game.badges[b.id] ? ' is-on' : ''}" title="${escapeHtml(b.desc)}"><span aria-hidden="true">${game.badges[b.id] ? b.icon : '🔒'}</span><span>${escapeHtml(b.title)}</span></span>`
    ).join('');
  }
}

function bindEngagementEvents() {
  document.getElementById('continueBtn')?.addEventListener('click', () => {
    const units = state.data?.units || [];
    const u = units.find((x) => x.id === game.lastUnit) || units[0];
    if (u) openUnit(u.id, game.lastUnit ? game.lastTab : 'conversation');
  });
  document.getElementById('soundToggleBtn')?.addEventListener('click', () => {
    game.sound = !game.sound;
    saveGame();
    renderEngagement();
    if (game.sound) playGameSound('good');
  });
}

function gameCelebrate(size = 'small') {
  if (!isInteractiveMode()) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const n = { small: 14, medium: 34, big: 70 }[size] || 14;
  const colors = ['#0F9D8A', '#F59E0B', '#EF4444', '#3B82F6', '#A855F7', '#22C55E'];
  const layer = document.createElement('div');
  layer.className = 'confetti-layer';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < n; i += 1) {
    const p = document.createElement('i');
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = `${Math.random() * 0.25}s`;
    p.style.setProperty('--dx', `${Math.round(Math.random() * 160 - 80)}px`);
    layer.appendChild(p);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 2000);
}

function floatXpPop(amount) {
  if (!isInteractiveMode()) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const pop = document.createElement('div');
  pop.className = 'xp-pop';
  pop.textContent = `+${amount} ⭐`;
  document.body.appendChild(pop);
  setTimeout(() => pop.remove(), 1200);
}

let gameAudioCtx = null;
function playGameSound(kind) {
  if (!isInteractiveMode() || !game.sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    gameAudioCtx = gameAudioCtx || new AC();
    const notes = { good: [659, 880], bad: [260], win: [523, 659, 784, 1047] }[kind] || [659];
    notes.forEach((f, i) => {
      const o = gameAudioCtx.createOscillator();
      const g = gameAudioCtx.createGain();
      const t = gameAudioCtx.currentTime + i * 0.1;
      o.type = kind === 'bad' ? 'triangle' : 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(gameAudioCtx.destination);
      o.start(t);
      o.stop(t + 0.2);
    });
  } catch {
    /* تجاهل */
  }
}
