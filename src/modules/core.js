// =====================================================
// PlantLog — core.js
// State, translations, navigation, profile, utils
// =====================================================

// ═══════ TRANSLATIONS ═══════
const T = {
  en: {
    home: 'Home', trips: 'Trips', tasks: 'Tasks', leave: 'Leave', settings: 'Settings', tools: 'Tools',
    tripsMonth: 'Trips', pendingTasks: 'Tasks today', leaveDays: 'Leave days',
    upcomingTrips: 'Upcoming trips', recentReports: 'Recent reports', todayTasks: "Today's tasks",
    noTrips: 'No upcoming trips. Tap + to create.', noReports: 'No completed reports yet.', noTasks: 'No tasks yet. Tap + to add.',
    myTrips: 'My Trips', all: 'All', planned: 'Planned', inProgress: 'In Progress', completed: 'Completed',
    pending: 'Pending', done: 'Done', kanban: 'Kanban',
    delete: 'Delete', openReport: 'Open Report',
    tab1: '1 Checklist', tab2: '2 Readings', tab3: '3 Issues', tab4: '4 Team', tab5: '5 Tasks', tab6: '6 Sign-off',
    inspectionChecklist: 'INSPECTION CHECKLIST', addCheckItem: 'Add item', nextReadings: 'Next: Readings →',
    equipmentReadings: 'EQUIPMENT READINGS', addReading: 'Add reading', nextIssues: 'Next: Issues →',
    noIssues: 'No issues found.', addIssue: 'Add issue', nextTeam: 'Next: Team →',
    teamSignoffs: 'TEAM & SIGN-OFFS', addTeamMember: 'Add member', nextSignoff: 'Next: Sign-off →',
    workSummary: 'Work summary', result: 'Result', remarks: 'Remarks',
    engineerSig: 'Signature', signHint: 'Sign above with finger or stylus', clearSig: 'Clear',
    useMySig: 'Use my signature', uploadSig: 'Upload', saveDefaultSig: 'Set Default', sigSavedDefault: 'Saved as default signature ✓', calendar: 'Calendar',
    exportPdf: 'Export PDF', exportPdfReport: 'Export Report', downloadPdf: 'Download PDF',
    emailPdf: 'Email Report', markCompleted: 'Mark completed',
    leavePlanner: 'Leave Planner', workTrip: 'Work trip', holiday: 'Holiday', tripDays: 'Trip days', clearDay: 'Clear day',
    addTaskForDay: 'Add task for this day',
    fullName: 'Full name', jobTitle: 'Job title', company: 'Company', plantBase: 'Plant Base', plantBaseHint: 'Your primary base plant (trips at base plant or leave will not require travel claims)', employeeId: 'Employee ID',
    defaultTeam: 'Default Team', industryTemplates: 'Industry templates',
    loadChecklistTemplates: 'Load checklist for your industry', checklistTemplates: 'Checklist templates',
    manageDefaultItems: 'Manage default items', clearData: 'Clear all data',
    notifications: 'Notifications', enableNotif: 'Enable notifications', notifDesc: 'Get reminders for trips, tasks & leave',
    newTrip: 'New Trip', plantName: 'Plant name *', location: 'Location', visitDate: 'Date *', endDate: 'End date',
    purposeScope: 'Purpose', contactPerson: 'Contact', transport: 'Transport', saveTrip: 'Save trip', cancel: 'Cancel',
    newTask: 'New Task', taskTitle: 'Task title *', description: 'Description', dueDate: 'Due date *', time: 'Time',
    priority: 'Priority', linkedTrip: 'Linked trip', saveTask: 'Save task',
    itemName: 'Item name *', notesOptional: 'Notes', addItem: 'Add',
    equipmentName: 'Equipment *', value: 'Value *', unit: 'Unit', status: 'Status', inSpec: 'In spec', outOfRange: 'Out of range', notes: 'Notes',
    issueTitle: 'Title *', details: 'Details', severity: 'Severity', recommendedAction: 'Action', photoEvidence: 'Photos', addPhoto: 'Add photo',
    name: 'Name *', rolePosition: 'Role', organization: 'Organization', signoffRequired: 'Sign-off?', addMember: 'Add',
    selectIndustry: 'Select your industry:',
    emailReport: 'Email Report', recipientEmail: 'To *', ccEmail: 'CC', subject: 'Subject', message: 'Message', send: 'Send',
    done2: 'Done', add: 'Add', partial: 'Partial', deferred: 'Deferred',
    goodMorning: 'Good morning', goodAfternoon: 'Good afternoon', goodEvening: 'Good evening',
    installApp: 'Install PlantLog on your phone for offline use', install: 'Install',
    taskOverdue: 'Overdue', taskDueToday: 'Due today', taskUpcoming: 'Upcoming',
    noIssuesFound: 'No issues.', noReadings: 'No readings.',
    inProgress2: 'In Progress'
  },
  vi: {
    home: 'Trang chủ', trips: 'Chuyến đi', tasks: 'Nhiệm vụ', leave: 'Nghỉ phép', settings: 'Cài đặt', tools: 'Công cụ',
    tripsMonth: 'Chuyến đi', pendingTasks: 'Việc hôm nay', leaveDays: 'Ngày nghỉ',
    upcomingTrips: 'Chuyến sắp tới', recentReports: 'Báo cáo gần đây', todayTasks: 'Nhiệm vụ hôm nay',
    noTrips: 'Chưa có chuyến đi. Nhấn + để tạo.', noReports: 'Chưa có báo cáo hoàn thành.', noTasks: 'Chưa có nhiệm vụ. Nhấn + để thêm.',
    myTrips: 'Chuyến của tôi', all: 'Tất cả', planned: 'Đã lên kế hoạch', inProgress: 'Đang thực hiện', completed: 'Hoàn thành',
    pending: 'Chờ xử lý', done: 'Xong', kanban: 'Kanban',
    delete: 'Xóa', openReport: 'Mở báo cáo',
    tab1: '1 Danh mục', tab2: '2 Đo lường', tab3: '3 Sự cố', tab4: '4 Nhóm', tab5: '5 Nhiệm vụ', tab6: '6 Ký duyệt',
    inspectionChecklist: 'DANH MỤC KIỂM TRA', addCheckItem: 'Thêm mục', nextReadings: 'Tiếp: Đo lường →',
    equipmentReadings: 'SỐ LIỆU THIẾT BỊ', addReading: 'Thêm số liệu', nextIssues: 'Tiếp: Sự cố →',
    noIssues: 'Không có sự cố.', addIssue: 'Thêm sự cố', nextTeam: 'Tiếp: Nhóm →',
    teamSignoffs: 'NHÓM & KÝ DUYỆT', addTeamMember: 'Thêm thành viên', nextSignoff: 'Tiếp: Ký duyệt →',
    workSummary: 'Tóm tắt công việc', result: 'Kết quả', remarks: 'Ghi chú',
    engineerSig: 'Chữ ký', signHint: 'Ký bằng ngón tay hoặc bút cảm ứng', clearSig: 'Xóa',
    useMySig: 'Dùng chữ ký của tôi', uploadSig: 'Tải ảnh', saveDefaultSig: 'Lưu mặc định', sigSavedDefault: 'Đã lưu làm chữ ký mặc định ✓', calendar: 'Lịch',
    exportPdf: 'Xuất PDF', exportPdfReport: 'Xuất báo cáo', downloadPdf: 'Tải PDF',
    emailPdf: 'Gửi qua email', markCompleted: 'Đánh dấu hoàn thành',
    leavePlanner: 'Kế hoạch nghỉ phép', workTrip: 'Công tác', holiday: 'Ngày lễ', tripDays: 'Ngày công tác', clearDay: 'Xóa ngày',
    addTaskForDay: 'Thêm nhiệm vụ cho ngày này',
    fullName: 'Họ và tên', jobTitle: 'Chức danh', company: 'Công ty', plantBase: 'Nhà máy cơ sở', plantBaseHint: 'Nhà máy làm việc chính (chuyến đi tại base hoặc nghỉ phép sẽ không phát sinh claim)', employeeId: 'Mã nhân viên',
    defaultTeam: 'Nhóm mặc định', industryTemplates: 'Mẫu theo ngành',
    loadChecklistTemplates: 'Tải mẫu kiểm tra theo ngành', checklistTemplates: 'Mẫu danh mục',
    manageDefaultItems: 'Quản lý mẫu mặc định', clearData: 'Xóa tất cả dữ liệu',
    notifications: 'Thông báo', enableNotif: 'Bật thông báo', notifDesc: 'Nhắc nhở chuyến đi, nhiệm vụ & nghỉ phép',
    newTrip: 'Chuyến mới', plantName: 'Tên nhà máy *', location: 'Địa điểm', visitDate: 'Ngày thăm *', endDate: 'Ngày kết thúc',
    purposeScope: 'Mục đích', contactPerson: 'Người liên hệ', transport: 'Phương tiện', saveTrip: 'Lưu chuyến', cancel: 'Hủy',
    newTask: 'Nhiệm vụ mới', taskTitle: 'Tiêu đề *', description: 'Mô tả', dueDate: 'Ngày hạn *', time: 'Giờ',
    priority: 'Độ ưu tiên', linkedTrip: 'Chuyến liên kết', saveTask: 'Lưu nhiệm vụ',
    itemName: 'Tên mục *', notesOptional: 'Ghi chú', addItem: 'Thêm',
    equipmentName: 'Thiết bị *', value: 'Giá trị *', unit: 'Đơn vị', status: 'Trạng thái', inSpec: 'Đạt chuẩn', outOfRange: 'Ngoài phạm vi', notes: 'Ghi chú',
    issueTitle: 'Tiêu đề *', details: 'Chi tiết', severity: 'Mức độ', recommendedAction: 'Biện pháp', photoEvidence: 'Ảnh', addPhoto: 'Thêm ảnh',
    name: 'Tên *', rolePosition: 'Chức vụ', organization: 'Đơn vị', signoffRequired: 'Cần ký?', addMember: 'Thêm',
    selectIndustry: 'Chọn ngành để tải mẫu:',
    emailReport: 'Gửi báo cáo', recipientEmail: 'Đến *', ccEmail: 'CC', subject: 'Tiêu đề', message: 'Nội dung', send: 'Gửi',
    done2: 'Xong', add: 'Thêm', partial: 'Một phần', deferred: 'Hoãn lại',
    goodMorning: 'Chào buổi sáng', goodAfternoon: 'Chào buổi chiều', goodEvening: 'Chào buổi tối',
    installApp: 'Cài PlantLog lên điện thoại để dùng offline', install: 'Cài đặt',
    taskOverdue: 'Quá hạn', taskDueToday: 'Hôm nay', taskUpcoming: 'Sắp đến',
    noIssuesFound: 'Không có sự cố.', noReadings: 'Chưa có số liệu.',
    inProgress2: 'Đang thực hiện'
  }
};

// ═══════ INDUSTRY TEMPLATES ═══════
const IND = {
  oil: ['Safety pressure relief valves', 'Pipeline corrosion inspection', 'Fire & gas detection system', 'Flare stack condition', 'Emergency shutdown valves', 'Tank level gauges calibration', 'Pump mechanical seals', 'Compressor vibration check', 'PPE availability & condition', 'Spill containment condition'],
  power: ['Generator output readings', 'Transformer oil level', 'Circuit breaker condition', 'Cooling system inspection', 'Battery backup systems', 'Earthing & bonding check', 'Cable tray condition', 'Control panel interlocks', 'Steam trap operation', 'Turbine bearing temperature'],
  mfg: ['Machine guarding condition', 'Emergency stop buttons', 'Hydraulic system pressure', 'Conveyor belt alignment', 'Lubrication levels check', 'Air compressor operation', 'Fire extinguisher placement', 'Electrical panel condition', 'Ventilation system', 'Quality inspection equipment'],
  chemical: ['Chemical storage labeling', 'Bund wall integrity', 'Fume hood operation', 'Emergency eyewash stations', 'Pressure vessel inspection', 'Leak detection survey', 'Hazmat PPE availability', 'Scrubber system operation', 'Waste disposal records', 'Safety shower test'],
  water: ['Chlorine dosing system', 'pH monitoring equipment', 'Turbidity meters calibration', 'Pump station operation', 'Filter media condition', 'UV disinfection units', 'Sludge level readings', 'Flow meter accuracy', 'Overflow protection', 'SCADA system status'],
  food: ['Temperature logger calibration', 'CIP system operation', 'Allergen separation check', 'Pest control records', 'Cold chain verification', 'Hygiene station availability', 'Conveyor cleanliness', 'Metal detector test', 'Packaging seal integrity', 'HACCP record review']
};

// ═══════ STATE ═══════
let S = {
  profile: { name: 'Van Cuong NGO', title: 'Senior Field Engineer', company: 'Crown Global', plantBase: 'DaNang', empid: 'EMP-001', signature: '' },
  gsUrl: '', gsApiKey: '',
  trips: [], reports: {}, tasks: [], leaveData: {},
  machines: [], plans: [], bills: [],
  inspections: [],
  assets: [],      // [{id, tag, name, customer, model, serial, spec, location, notes, createdAt}] (IMP-24)
  scratchpad: [],  // [{id, title, text, photo, category, tripId, createdAt}] (IMP-22)
  deletedIds: {},  // { [id]: timestamp } (tombstones to prevent zombie records on sync)
  library: [],  // [{id, name, type:'checklist'|'readings'|'issues', items:[], createdAt}]
  defaultTeam: [], lang: 'en',
  theme: 'auto', // 'auto' | 'light' | 'dark' (IMP-13)
  telegramConfig: { token: '', chatId: '', notifyTrips: true, notifyTasks: true, notifyLeave: true },
  calendarConfig: { calId: '', pushTrips: true, pushTasks: true, pullEvents: true },
  reminders: [],  // [{id, title, freq:'daily'|'weekly'|'monthly'|'yearly', weekday, monthday, yearMonth, yearDay, time, note, notifyTele, notifyCalendar, status:'active'|'paused', createdAt}]
  tripClaims: [], // [{tripId, dateRequest, dateApproved, processDate, doneDate, paymentStatus, comment, updatedAt}] (IMP-31)
  creditCard: { budget: 50000000, cardName: 'Corporate Credit Card', transfers: [] },
  securityConfig: { exit: '1m', idle: '2m' }
};
let curTrip = null, curReport = null, sigCanvas, sigCtx, isDrw = false;
let calY, calM, selDay = null, signoffRes = 'Completed';
let photoCtx = null, tmpPhotos = [];
let taskView = 'list', taskFilter = 'all';
let deferredPrompt = null;

// ── Haptic feedback helper (IMP-14) ──
function triggerHaptic(type = 'light') {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try {
      if (type === 'light') navigator.vibrate(10);
      else if (type === 'medium') navigator.vibrate(25);
      else if (type === 'heavy') navigator.vibrate([35, 30, 35]);
      else if (type === 'success') navigator.vibrate([15, 40, 20]);
    } catch (e) { }
  }
}

// ── Theme / Dark Mode / Solar High-Contrast (IMP-13 & IMP-62) ──
function applyTheme(theme) {
  const t = theme || (S && S.theme) || 'auto';
  let targetTheme = t;
  if (t === 'auto') {
    targetTheme = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', targetTheme);
  if (targetTheme === 'solar') {
    document.body.classList.add('theme-solar');
  } else {
    document.body.classList.remove('theme-solar');
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', targetTheme === 'dark' ? '#084A24' : targetTheme === 'solar' ? '#000000' : '#00843D');
  }
  updateThemeUI();
}

function setTheme(mode) {
  if (!S) S = {};
  S.theme = mode;
  sv();
  applyTheme(mode);
  triggerHaptic('light');
  showToast(mode === 'dark' ? '🌙 Dark Mode enabled' : mode === 'light' ? '☀️ Light Mode enabled' : mode === 'solar' ? '☀️ Solar High-Contrast enabled' : '🌓 Theme set to System Auto');
}

function toggleSolarMode() {
  const cur = (S && S.theme) || 'auto';
  const next = (cur === 'solar') ? 'auto' : 'solar';
  setTheme(next);
}

function updateThemeUI() {
  const cur = (S && S.theme) || 'auto';
  ['auto', 'light', 'dark', 'solar'].forEach(m => {
    const btn = document.getElementById('theme-btn-' + m);
    if (btn) btn.classList.toggle('active', m === cur);
  });
  const solarBtn = document.getElementById('solar-mode-btn');
  if (solarBtn) {
    const isSolar = (cur === 'solar');
    solarBtn.textContent = isSolar ? '🕶️' : '☀️';
    solarBtn.style.background = isSolar ? '#FBBF24' : 'rgba(255,255,255,0.18)';
    solarBtn.style.color = isSolar ? '#000000' : '#ffffff';
    solarBtn.title = isSolar ? 'Tắt chế độ Nắng gắt (Về giao diện chuẩn)' : 'Bật chế độ Nắng gắt (High-Contrast Solar Mode)';
  }
  const settingsSolarBtn = document.getElementById('settings-solar-toggle');
  if (settingsSolarBtn) {
    const isSolar = (cur === 'solar');
    settingsSolarBtn.textContent = isSolar ? 'Active ✓' : 'Enable';
    settingsSolarBtn.style.background = isSolar ? '#FBBF24' : 'var(--n100)';
    settingsSolarBtn.style.color = isSolar ? '#000000' : 'var(--text)';
    settingsSolarBtn.style.borderColor = isSolar ? '#D97706' : 'var(--n200)';
  }
}

// Listen to system theme change if set to auto
if (typeof window !== 'undefined' && window.matchMedia) {
  try {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if ((S && S.theme) === 'auto') applyTheme('auto');
    });
  } catch (e) { }
}

function sv() {
  try {
    S._savedAt = Date.now();
    const json = JSON.stringify(S);
    localStorage.setItem('plpro1', json);
    if (typeof scheduleMirror === 'function') scheduleMirror(json);
  } catch (e) {
    console.error('[PlantLog] LocalStorage save error:', e);
    // Quota error fallback: still mirror to IndexedDB which has no 5MB quota!
    try {
      if (typeof scheduleMirror === 'function') scheduleMirror(JSON.stringify(S));
    } catch (err) { }
    if (e.name === 'QuotaExceededError' || e.code === 22 || e.code === 1014 || (e.message && e.message.toLowerCase().includes('quota'))) {
      if (typeof showToast === 'function') {
        showToast('⚠️ Bộ nhớ máy bị đầy (LocalStorage Quota)! Dữ liệu vẫn được lưu an toàn vào bản sao thiết bị.', 6000);
      }
    }
  }
  if (typeof refreshBackupStatus === 'function') refreshBackupStatus();
  if (typeof updateNetworkStatus === 'function') updateNetworkStatus();
}
function ld() {
  let hadLocal = false;
  let parseError = false;
  try {
    const d = localStorage.getItem('plpro1');
    hadLocal = !!d;
    if (d) {
      const parsed = JSON.parse(d);
      S = { ...S, ...parsed };
      if (S.profile && !S.profile.plantBase) {
        S.profile.plantBase = 'DaNang';
      }
    }
  } catch (e) {
    console.error('[PlantLog] LocalStorage load error:', e);
    parseError = true;
  }
  if (typeof _bootInfo !== 'undefined') {
    _bootInfo.hadLocal = hadLocal;
    _bootInfo.parseError = parseError;
  }
  if (!S.profile) S.profile = { name: '', title: '', company: '', plantBase: 'DaNang', empid: '', signature: '' };
  if (!S.profile.plantBase) S.profile.plantBase = 'DaNang';
  if (!S.securityConfig) S.securityConfig = { exit: '1m', idle: '2m' };
  if (typeof ensureStateShape === 'function') ensureStateShape(S);
  if (typeof migrateState === 'function') migrateState(S);
  if (!S.assets) S.assets = [];
  if (!S.scratchpad) S.scratchpad = [];
  if (!S.tripClaims) S.tripClaims = [];
  if (!S.deletedIds) S.deletedIds = {};
  try {
    const cutoff = Date.now() - 30 * 86400 * 1000; // prune tombstones older than 30 days
    for (const [k, v] of Object.entries(S.deletedIds)) {
      if (v < cutoff) delete S.deletedIds[k];
    }
  } catch (e) { }
  applyTheme();
}
function t(k) { return T[S.lang][k] || T.en[k] || k; }

/**
 * Local calendar YYYY-MM-DD (avoids UTC midnight shift before 7AM in UTC+7)
 */
function localDateStr(d) {
  const dt = (d instanceof Date) ? d : (d ? new Date(d) : new Date());
  if (isNaN(dt.getTime())) return '';
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Safe JSON parser with fallback that never throws on truncated or malformed input
 */
function safeJsonParse(str, fallback = null) {
  if (!str) return fallback;
  if (typeof str === 'object') return str;
  try {
    return JSON.parse(str);
  } catch (e) {
    console.warn('[PlantLog] safeJsonParse caught malformed JSON:', String(str).slice(0, 100), e.message);
    return fallback;
  }
}

/**
 * Escape HTML special chars before interpolating untrusted strings into innerHTML / attributes
 */
function escHtml(v) {
  if (v === null || v === undefined) return '';
  return String(v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeJsonKeys_(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(sanitizeJsonKeys_);
  const clean = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    clean[k] = sanitizeJsonKeys_(v);
  }
  return clean;
}

/**
 * Native Haptic Feedback helper for touch operations
 */
function triggerHaptic(type = 'light') {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      if (type === 'light') navigator.vibrate(12);
      else if (type === 'medium') navigator.vibrate(25);
      else if (type === 'success') navigator.vibrate([15, 60, 20]);
      else if (type === 'warning') navigator.vibrate([30, 80, 40]);
    }
  } catch (e) { }
}

// Auto-scroll input into view on mobile keyboard open
if (typeof window !== 'undefined') {
  window.addEventListener('focusin', function (e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) {
      const modal = e.target.closest('.modal, .modal-body, .card');
      if (modal) {
        setTimeout(() => {
          try { e.target.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err) { }
        }, 220);
      }
    }
  }, { passive: true });
}

// ═══════ APPLICATION NAMESPACE (SENIOR ARCHITECTURE) ═══════
if (typeof window !== 'undefined') {
  window.PlantLog = window.PlantLog || {};
  window.PlantLog.version = 'v4.23';
  window.PlantLog.getState = () => S;
  window.PlantLog.haptic = triggerHaptic;
  window.PlantLog.safeJsonParse = safeJsonParse;
  window.PlantLog.escHtml = escHtml;
}

// ═══════ STORAGE & IMAGE OPTIMIZATION (IMP-01) ═══════
function getStorageUsage() {
  try {
    let total = 0;
    for (let x in localStorage) {
      if (Object.prototype.hasOwnProperty.call(localStorage, x)) {
        total += ((localStorage[x].length + x.length) * 2);
      }
    }
    return {
      usedBytes: total,
      usedMB: (total / (1024 * 1024)).toFixed(2),
      percent: Math.min(100, Math.round((total / (5 * 1024 * 1024)) * 100))
    };
  } catch (e) {
    return { usedBytes: 0, usedMB: '0', percent: 0 };
  }
}

/**
 * Nén ảnh tự động tại Client qua Canvas (IMP-01)
 * Giảm dung lượng ảnh từ 3MB - 12MB xuống ~150KB - 250KB JPEG (giảm 97%)
 * @param {File|Blob|string} source - Tệp ảnh hoặc Data URL
 * @param {number} [maxDimension=1280] - Chiều tối đa (width/height)
 * @param {number} [quality=0.72] - Chất lượng nén JPEG (0 - 1)
 * @returns {Promise<string>} Chuỗi Data URL đã được nén
 */
function compressImageFile(source, maxDimension = 1280, quality = 0.72) {
  return new Promise((resolve, reject) => {
    if (!source) return resolve('');

    // Nếu là Blob/File không phải ảnh (PDF, text, ...), đọc thẳng DataURL
    if (source instanceof Blob && source.type && !source.type.startsWith('image/')) {
      const r = new FileReader();
      r.onload = e => resolve(e.target.result);
      r.onerror = reject;
      r.readAsDataURL(source);
      return;
    }

    const processImg = (img) => {
      try {
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;

        if (!w || !h) {
          return resolve(typeof source === 'string' ? source : '');
        }

        if (w > maxDimension || h > maxDimension) {
          if (w > h) {
            h = Math.round((h * maxDimension) / w);
            w = maxDimension;
          } else {
            w = Math.round((w * maxDimension) / h);
            h = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(typeof source === 'string' ? source : '');

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, w, h);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      } catch (err) {
        console.warn('[compressImageFile] Canvas compression error:', err);
        if (typeof source === 'string') resolve(source);
        else {
          const r = new FileReader();
          r.onload = e => resolve(e.target.result);
          r.onerror = reject;
          r.readAsDataURL(source);
        }
      }
    };

    const img = new Image();
    if (typeof source === 'string') {
      img.onload = () => processImg(img);
      img.onerror = () => resolve(source);
      img.src = source;
    } else if (source instanceof Blob) {
      const objUrl = URL.createObjectURL(source);
      img.onload = () => {
        URL.revokeObjectURL(objUrl);
        processImg(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(objUrl);
        const r = new FileReader();
        r.onload = ev => resolve(ev.target.result);
        r.onerror = reject;
        r.readAsDataURL(source);
      };
      img.src = objUrl;
    } else {
      resolve('');
    }
  });
}

// ═══════ DATA BACKUP & RESTORE (IMP-06) ═══════
function exportDataBackupJSON() {
  try {
    const backupObj = {
      app: 'VCS PlantLog Pro',
      version: 'v4.9',
      exportDate: new Date().toISOString(),
      data: S
    };
    const jsonStr = JSON.stringify(backupObj, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = localDateStr();
    a.href = url;
    a.download = `PlantLog_Backup_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (typeof showToast === 'function') showToast('✓ Backup file exported successfully!');
  } catch (e) {
    console.error('[Backup]', e);
    if (typeof showToast === 'function') showToast('❌ Export backup failed: ' + e.message);
  }
}

function importDataBackupJSON() {
  const input = document.getElementById('backup-json-input');
  if (input) {
    input.value = '';
    input.click();
  }
}

function handleBackupFileSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      const rawData = parsed && typeof parsed === 'object' ? (parsed.data || parsed) : null;
      const incomingData = sanitizeJsonKeys_(rawData);
      if (!incomingData || typeof incomingData !== 'object' || Array.isArray(incomingData) || (!incomingData.trips && !incomingData.tasks && !incomingData.profile)) {
        if (typeof showToast === 'function') showToast('❌ Invalid PlantLog Pro backup file!');
        return;
      }

      const ok = await appConfirm('Are you sure you want to restore data from this backup file? Existing data will be updated.', {
        title: 'Restore Data Backup',
        confirmText: 'Restore Data',
        icon: '📥'
      });
      if (!ok) return;

      // ARC-01: Take safety snapshot into IndexedDB before overwrite
      try {
        if (typeof StorageMirror !== 'undefined' && StorageMirror.put) {
          await StorageMirror.put('pre_restore', { ts: Date.now(), json: JSON.stringify(S) });
        }
      } catch (e) { }

      S = { ...S, ...incomingData };
      if (typeof ensureStateShape === 'function') ensureStateShape(S);
      if (typeof migrateState === 'function') migrateState(S);
      sv();
      if (typeof showToast === 'function') showToast('✅ Data restored successfully!');

      // Re-render whole interface
      if (typeof refreshAllViews === 'function') refreshAllViews();
      else {
        if (typeof renderDash === 'function') renderDash();
        if (typeof renderTripList === 'function') renderTripList();
        if (typeof renderTasks === 'function') renderTasks();
        if (typeof renderCalendar === 'function') renderCalendar();
        if (typeof loadProfile === 'function') loadProfile();
      }
    } catch (err) {
      console.error('[Restore]', err);
      if (typeof showToast === 'function') showToast('❌ Error reading JSON file: ' + err.message);
    }
  };
  reader.readAsText(file);
}

// ═══════ PENDING SYNC CALCULATOR & NETWORK STATUS (IMP-07 & IMP-62) ═══════
function getPendingSyncBreakdown() {
  const b = { total: 0, tasks: 0, trips: 0, bills: 0, notes: 0, deleted: 0, media: 0 };
  if (typeof S === 'undefined' || !S) return b;
  const lastSyncTime = S.lastSync ? new Date(S.lastSync).getTime() : 0;
  // If never synced yet, only count offline base64 media & tombstones/edits made in this session (avoid counting all historical data)
  const cutoff = lastSyncTime > 0 ? lastSyncTime : (Date.now() - 5 * 60 * 1000);

  const countNewer = arr => {
    if (!Array.isArray(arr)) return 0;
    let c = 0;
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i];
      if (!it) continue;
      const t = new Date(it.updatedAt || it.createdAt || 0).getTime();
      if (t > cutoff) c++;
    }
    return c;
  };

  b.tasks = countNewer(S.tasks);
  b.trips = countNewer(S.trips);
  b.bills = countNewer(S.bills);
  b.notes = countNewer(S.scratchpad);

  // Only count deletions that occurred AFTER lastSyncTime
  if (S.deletedIds && typeof S.deletedIds === 'object') {
    for (const ts of Object.values(S.deletedIds)) {
      if (Number(ts) > cutoff) b.deleted++;
    }
  }
  if (Array.isArray(S._tombstones)) b.deleted += S._tombstones.length;

  // Count offline base64 data: photos waiting for Drive upload
  if (Array.isArray(S.bills)) {
    for (const bill of S.bills) {
      if (Array.isArray(bill.photos)) {
        for (const p of bill.photos) if (typeof p === 'string' && p.startsWith('data:')) b.media++;
      }
    }
  }

  b.total = b.tasks + b.trips + b.bills + b.notes + b.deleted + b.media;
  return b;
}

function getPendingSyncCount() {
  return getPendingSyncBreakdown().total;
}

function updateNetworkStatus() {
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
  const pending = typeof getPendingSyncCount === 'function' ? getPendingSyncCount() : 0;
  const syncBtn = document.getElementById('home-sync-btn');

  // Cập nhật Smart Sync Button trên Topbar Home (Biểu tượng 🔄 khi có mục chờ sync)
  if (syncBtn) {
    if (syncBtn.classList.contains('syncing')) {
      syncBtn.innerHTML = '🔄';
      syncBtn.title = 'Đang đồng bộ lên Google Sheets...';
    } else if (!isOnline) {
      syncBtn.innerHTML = pending > 0 
        ? `🔄<span style="position:absolute;top:-3px;right:-3px;width:15px;height:15px;border-radius:50%;background:#F87171;color:#fff;font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;border:1.5px solid #005A29;">${pending}</span>`
        : `☁️<span style="position:absolute;top:-2px;right:-2px;width:8px;height:8px;border-radius:50%;background:#F87171;border:1.5px solid #005A29;"></span>`;
      syncBtn.title = `Offline · ${pending} change(s) stored locally`;
    } else if (pending > 0) {
      syncBtn.innerHTML = `🔄<span style="position:absolute;top:-3px;right:-3px;width:15px;height:15px;border-radius:50%;background:#FBBF24;color:#000;font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;border:1.5px solid #005A29;">${pending}</span>`;
      const bd = typeof getPendingSyncBreakdown === 'function' ? getPendingSyncBreakdown() : null;
      const parts = bd ? [
        bd.tasks ? bd.tasks + ' task' : '',
        bd.trips ? bd.trips + ' trip' : '',
        bd.bills ? bd.bills + ' bill' : '',
        bd.notes ? bd.notes + ' note' : '',
        bd.deleted ? bd.deleted + ' del' : '',
        bd.media ? bd.media + ' photo' : ''
      ].filter(Boolean).join(', ') : '';
      syncBtn.title = `${pending} change(s) pending${parts ? ' (' + parts + ')' : ''} · Click to sync now`;
    } else {
      syncBtn.innerHTML = '☁️';
      syncBtn.title = 'Connected · All data synced (Click to sync again)';
    }
  }

  // Tương thích ngược nếu còn net-status-badge ở màn hình khác
  const badge = document.getElementById('net-status-badge');
  const dot = document.getElementById('net-dot');
  const text = document.getElementById('net-text');
  if (badge && dot && text) {
    if (!isOnline) {
      dot.style.background = '#F87171';
      text.textContent = pending > 0 ? `Offline · ${pending}` : 'Offline';
    } else {
      dot.style.background = pending > 0 ? '#FBBF24' : '#4ADE80';
      text.textContent = pending > 0 ? `${pending} chờ sync` : 'Online';
    }
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    updateNetworkStatus();
    // Tự động kích hoạt đồng bộ nền khi có mạng trở lại
    const pending = typeof getPendingSyncCount === 'function' ? getPendingSyncCount() : 0;
    if (pending > 0 && typeof quickSyncFromHome === 'function') {
      console.log(`[PlantLog Network] Online detected with ${pending} pending changes. Triggering auto-sync...`);
      setTimeout(() => {
        try {
          quickSyncFromHome();
          if (typeof triggerHaptic === 'function') triggerHaptic('light');
        } catch (e) { }
      }, 1200);
    }
  });
  window.addEventListener('offline', updateNetworkStatus);
}

// ═══════ STORAGE QUOTA & AUTO-PRUNING (IMP-62) ═══════
function calculateStorageUsage() {
  try {
    let totalBytes = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const val = localStorage.getItem(key);
      totalBytes += (key ? key.length : 0) + (val ? val.length : 0);
    }
    const maxBytes = 5 * 1024 * 1024; // 5MB quota
    const usedMB = (totalBytes / (1024 * 1024)).toFixed(2);
    const maxMB = (maxBytes / (1024 * 1024)).toFixed(1);
    const pct = Math.min(100, Math.round((totalBytes / maxBytes) * 100));

    const txtEl = document.getElementById('storage-usage-text');
    const barEl = document.getElementById('storage-usage-bar');
    if (txtEl) {
      txtEl.textContent = `${usedMB} MB / ${maxMB} MB (${pct}%)`;
      txtEl.style.color = pct > 80 ? 'var(--red)' : pct > 60 ? '#D97706' : 'var(--brand)';
    }
    if (barEl) {
      barEl.style.width = pct + '%';
      barEl.style.background = pct > 80 ? 'var(--red)' : pct > 60 ? '#D97706' : 'var(--brand)';
    }
    return { totalBytes, usedMB, maxMB, pct };
  } catch (e) {
    return { totalBytes: 0, usedMB: '0', maxMB: '5.0', pct: 0 };
  }
}

function pruneOldSyncedMedia(isManual = false) {
  if (typeof S === 'undefined' || !S) return 0;
  let freedCount = 0;
  const thirtyDaysMs = 30 * 86400 * 1000;
  const now = Date.now();

  // 1. Quét Bills
  if (Array.isArray(S.bills)) {
    S.bills.forEach(b => {
      const bTime = new Date(b.date || b.createdAt || 0).getTime();
      const isOld = (now - bTime) > thirtyDaysMs;
      if (isOld && Array.isArray(b.photos)) {
        b.photos = b.photos.map((p, idx) => {
          if (typeof p === 'string' && p.startsWith('data:')) {
            const meta = (b.photoMeta && b.photoMeta[idx]) || {};
            const driveUrl = meta.driveUrl || meta.src;
            if (driveUrl && !driveUrl.startsWith('data:')) {
              freedCount++;
              return driveUrl;
            }
          }
          return p;
        });
      }
    });
  }

  // 2. Quét Reports issues
  if (S.reports && typeof S.reports === 'object') {
    Object.values(S.reports).forEach(rep => {
      if (!rep || !Array.isArray(rep.issues)) return;
      rep.issues.forEach(iss => {
        const issTime = new Date(iss.createdAt || rep.createdAt || 0).getTime();
        const isOld = (now - issTime) > thirtyDaysMs;
        if (isOld && Array.isArray(iss.photos)) {
          iss.photos = iss.photos.map(p => {
            if (typeof p === 'string' && p.startsWith('data:') && (p._driveUrl || iss.driveUrl)) {
              freedCount++;
              return p._driveUrl || iss.driveUrl;
            }
            return p;
          });
        }
      });
    });
  }

  if (freedCount > 0) {
    sv();
    calculateStorageUsage();
    if (typeof showToast === 'function') {
      showToast(`✓ Freed ${freedCount} old synced photo(s) (>30 days on Drive) to save space!`);
    }
  } else if (isManual) {
    calculateStorageUsage();
    if (typeof showToast === 'function') {
      showToast('ℹ️ Storage is optimized. No synced media older than 30 days to clean.');
    }
  }
  return freedCount;
}

// ═══════ PWA ═══════
function setupPWA() {
  // ── Clear legacy pre-v10 caches only (sw.js activate handles current cache rotation) ─────
  if ('caches' in window) {
    try {
      caches.keys().then(keys => keys.forEach(k => {
        if (!k.startsWith('plantlog-pro-') || /^plantlog-pro-v\d$/.test(k)) {
          console.log('[PlantLog] Deleting old cache:', k);
          caches.delete(k);
        }
      })).catch(e => console.warn('[PlantLog] Cache cleanup error:', e));
    } catch (e) { }
  }
  // Unregister any old service workers not pointing to our sw.js
  if ('serviceWorker' in navigator) {
    try {
      navigator.serviceWorker.getRegistrations().then(regs => {
        regs.forEach(reg => {
          const url = reg.active && reg.active.scriptURL || '';
          if (url && !url.endsWith('sw.js')) {
            console.log('[PlantLog] Unregistering old SW:', url);
            reg.unregister();
          }
        });
      }).catch(e => console.warn('[PlantLog] SW getRegistrations error:', e));
    } catch (e) { }
  }

  // Manifest is now a static file (manifest.json) — no dynamic blob needed
  // This ensures reliable PWA install and standalone mode (no address bar)

  // Service Worker for offline
  if ('serviceWorker' in navigator) {
    // Try relative sw.js first (GitHub Pages), fall back to inline
    try {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => {
          // SW registered — check for updates
          if (reg && typeof reg.update === 'function') reg.update();
          console.log('[PlantLog] SW registered:', reg.scope);
          // REL-04: Non-disruptive update notification banner
          if (typeof watchServiceWorkerUpdates === 'function') {
            watchServiceWorkerUpdates(reg);
          }
        })
        .catch(err => {
          console.warn('[PlantLog] SW registration failed:', err);
          // For single-file mode: try registering an inline SW
          // This enables PWA install prompt on Android
          try {
            const swCode = [
              "const C='plpro-v8';",
              "self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./'])).then(()=>self.skipWaiting()));});",
              "self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});",
              "self.addEventListener('fetch',e=>{",
              "  if(e.request.url.includes('script.google.com')||e.request.url.includes('googleapis.com'))return;",
              "  if(e.request.mode==='navigate'){",
              "    e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')||caches.match('./')));",
              "    return;",
              "  }",
              "  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));",
              "});"
            ].join('\n');
            const blob = new Blob([swCode], { type: 'application/javascript' });
            const url = URL.createObjectURL(blob);
            navigator.serviceWorker.register(url).catch(e => console.warn('[PlantLog] Inline SW failed:', e));
          } catch (e2) { }
        });
    } catch (e) { }
  }

  // Install prompt — fires when app meets PWA criteria
  let isStandalone = false;
  try {
    isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)')?.matches) || (window.navigator && window.navigator.standalone === true);
  } catch (e) { }
  if (!isStandalone && typeof window !== 'undefined') {
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredPrompt = e;
      console.log('[PlantLog] Install prompt available');
      const bar = document.getElementById('pwa-install-bar');
      if (bar) bar.style.display = 'flex';
    });
    window.addEventListener('appinstalled', () => {
      console.log('[PlantLog] App installed!');
      deferredPrompt = null;
      const bar = document.getElementById('pwa-install-bar');
      if (bar) bar.style.display = 'none';
      showToast('✓ PlantLog Pro installed!');
    });
    // On mobile phone, if not running in standalone mode, show install bar if not dismissed
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile && !localStorage.getItem('plpro_pwa_dismissed')) {
      setTimeout(() => {
        const bar = document.getElementById('pwa-install-bar');
        if (bar) bar.style.display = 'flex';
      }, 1500);
    }
  }
}

function installPWA() {
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone) {
    showToast('📱 App is already installed & running!');
    const bar = document.getElementById('pwa-install-bar');
    if (bar) bar.style.display = 'none';
    return;
  }
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(() => {
      deferredPrompt = null;
      const bar = document.getElementById('pwa-install-bar');
      if (bar) bar.style.display = 'none';
    });
    return;
  }
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  if (isIOS) {
    alert('📱 Hướng dẫn cài đặt VCS PlantLog Pro trên iPhone / iPad:\n\n1. Bấm biểu tượng Chia sẻ (Share ⎋) ở thanh công cụ Safari bên dưới.\n2. Cuộn xuống chọn "Thêm vào Màn hình chính" (Add to Home Screen).\n3. Bấm "Thêm" ở góc phải để cài đặt.');
  } else {
    alert('📱 Hướng dẫn cài đặt VCS PlantLog Pro trên Android / Chrome:\n\n1. Bấm biểu tượng 3 chấm (⋮) ở góc trên bên phải Chrome.\n2. Chọn "Cài đặt ứng dụng" (Install App) hoặc "Thêm vào Màn hình chính".\n3. Nhấn Bật / Cài đặt.');
  }
}

// ═══════ NOTIFICATIONS ═══════
async function requestNotifications() {
  if (!('Notification' in window)) { showToast('Notifications not supported on this browser'); return; }
  const perm = await Notification.requestPermission();
  if (perm === 'granted') {
    showToast('Notifications enabled ✓');
    document.getElementById('notif-status').textContent = 'Enabled';
    document.getElementById('notif-prompt').style.display = 'none';
    scheduleNotifications();
  } else {
    showToast('Please allow notifications in browser settings');
    document.getElementById('notif-status').textContent = 'Not allowed';
  }
}
function scheduleNotifications() {
  if (Notification.permission !== 'granted') return;
  const now = new Date();
  const today = localDateStr(now);
  const tomorrow = localDateStr(new Date(now.getTime() + 86400000));
  // Check upcoming trips
  S.trips.filter(tr => tr.status !== 'completed' && (tr.date === today || tr.date === tomorrow)).forEach(tr => {
    const msg = tr.date === today ? `🏭 Trip today: ${tr.plant}` : `🏭 Trip tomorrow: ${tr.plant} (${tr.location || ''})`;
    setTimeout(() => new Notification('PlantLog – Trip Reminder', { body: msg, icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%231D9E75"/><text y=".9em" font-size="70" x="15">🏭</text></svg>' }), 500);
  });
  // Check due tasks
  S.tasks.filter(tk => tk.status !== 'done' && (tk.date === today || tk.date === tomorrow)).forEach(tk => {
    const msg = tk.date === today ? `📋 Task due today: ${tk.title}` : `📋 Task due tomorrow: ${tk.title}`;
    setTimeout(() => new Notification('PlantLog – Task Reminder', { body: msg, icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%231D9E75"/><text y=".9em" font-size="70" x="15">📋</text></svg>' }), 1000);
  });
}
function checkNotifPrompt() {
  if ('Notification' in window && Notification.permission === 'default') {
    document.getElementById('notif-prompt').style.display = 'flex';
  } else if (Notification.permission === 'granted') {
    document.getElementById('notif-status').textContent = 'Enabled';
    scheduleNotifications();
  }
}

// ═══════ LANG (IMP-55) ═══════
function setLang(l) {
  S.lang = l;
  sv();
  const btnEn = document.getElementById('lang-en');
  const btnVi = document.getElementById('lang-vi');
  if (btnEn) btnEn.classList.toggle('act', l === 'en');
  if (btnVi) btnVi.classList.toggle('act', l === 'vi');
  const togBtn = document.getElementById('lang-toggle-btn');
  if (togBtn) {
    togBtn.textContent = (l === 'vi') ? 'VI' : 'EN';
    togBtn.title = (l === 'vi') ? 'Ngôn ngữ: Tiếng Việt (Bấm để chuyển sang EN)' : 'Language: English (Click to switch to VI)';
    togBtn.setAttribute('data-lang', l);
  }
  document.body.style.fontFamily = (l === 'vi') ? "'Be Vietnam Pro',sans-serif" : "'DM Sans',sans-serif";
  applyT(); renderDash(); renderTripList(); renderCalendar(); renderTasks();
}

function toggleLang() {
  const cur = (S && S.lang) || 'en';
  const next = (cur === 'vi') ? 'en' : 'vi';
  setLang(next);
  if (typeof showToast === 'function') {
    showToast(next === 'vi' ? '🇻🇳 Đã chuyển sang Tiếng Việt' : '🇺🇸 Switched to English');
  }
}
function applyT() {
  const lang = (S && S.lang) || 'en';
  const langDict = (T && T[lang]) || (T && T['en']) || {};
  document.querySelectorAll('[data-t]').forEach(el => {
    const k = el.getAttribute('data-t');
    const v = langDict[k];
    if (v) el.textContent = v;
  });
}

// ═══════ INIT ═══════
function safeRun(fn, name) {
  try { fn(); }
  catch (e) { console.warn('PlantLog init error in ' + name + ':', e.message); }
}

function init() {
  safeRun(ld, 'ld');
  safeRun(setupPWA, 'setupPWA');
  // ARC-01: Check device mirror for recovery if localStorage was cleared or corrupted
  if (typeof recoverFromMirror === 'function') {
    try {
      recoverFromMirror().catch(err => console.warn('[Recover]', err));
    } catch (e) { }
  }
  // UX-10: Accessibility keyboard & label bindings
  if (typeof initA11y === 'function') safeRun(initA11y, 'initA11y');

  // ALWAYS initialize calendar vars first
  const now = new Date();
  calY = now.getFullYear();
  calM = now.getMonth();

  // Set today label safely
  const todayEl = document.getElementById('today-date');
  if (todayEl) todayEl.textContent = now.toLocaleDateString(
    (S && S.lang === 'vi') ? 'vi-VN' : 'en-GB',
    { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
  );

  // Run all render functions safely — a crash in one won't stop the rest
  safeRun(loadProfile, 'loadProfile');
  safeRun(renderDash, 'renderDash');
  safeRun(renderTripList, 'renderTripList');
  safeRun(renderCalendar, 'renderCalendar');
  safeRun(renderTasks, 'renderTasks');
  safeRun(initSig, 'initSig');
  safeRun(renderTemplates, 'renderTemplates');
  safeRun(renderDefaultTeam, 'renderDefaultTeam');
  safeRun(() => setLang((S && S.lang) || 'en'), 'setLang');
  safeRun(checkNotifPrompt, 'checkNotifPrompt');
  safeRun(updateGSStatus, 'updateGSStatus');
  safeRun(updateNetworkStatus, 'updateNetworkStatus');
  safeRun(refreshBackupStatus, 'refreshBackupStatus');
  safeRun(ensureAssetsInitialized, 'ensureAssetsInitialized');
  safeRun(initScratchpadStore, 'initScratchpadStore');

  // Auth controls app visibility & security gate
  safeRun(authInit, 'authInit');
  // Telegram: update status label + schedule daily notification check
  try {
    updateTelegramStatusLabel();
    if (typeof updateCalendarStatusLabel === 'function') updateCalendarStatusLabel();
    // Check reminders on startup
    setTimeout(() => { try { if (typeof checkRemindersToday === 'function') checkRemindersToday(); } catch (e) { } }, 2000);
    // Check once on startup (after 3s delay so UI is ready)
    setTimeout(() => { try { checkAndSendDailyNotifications(); } catch (e) { } }, 3000);
  } catch (e) { }

  // ── Auto-start trips and tasks whose date has arrived (once per day) ──
  try { autoStartTodayItems(); } catch (e) { console.warn('autoStart:', e); }

  // Auto-load from Google Sheets on start if URL is configured
  setTimeout(() => {
    try {
      const gsUrl = (S && S.gsUrl) ? S.gsUrl : '';
      if (gsUrl && gsUrl.includes('/exec')) {
        showToast('⟳ Syncing data…');
        loadFromSheets(false);
      }
    } catch (e) { console.warn('Auto-load error:', e); }
  }, 1000);

  // Auto-sync Google Calendar events (silent, 5s delay)
  setTimeout(() => {
    try { if (typeof autoSyncCalendar === 'function') autoSyncCalendar(); }
    catch (e) { }
  }, 5000);
}

// ═══════ SCREEN NAV ═══════
function showScreen(n) {
  // Gate Settings behind PIN if set
  if (n === 'settings' && hasPIN() && !_settingsUnlocked) {
    _pendingScreen = 'settings';
    modalPinBuffer = '';
    modalPinFirst = '';
    modalPinStep = 'old';
    document.getElementById('pin-modal-title').textContent = '🔒 Settings';
    document.getElementById('pin-modal-sub').textContent = 'Enter your PIN to access Settings';
    document.getElementById('pin-modal-error').textContent = '';
    document.getElementById('pin-modal-remove').style.display = 'none';
    updatePinDots('modal');
    openModal('modal-pin');
    return;
  }
  // Reset settings unlock when navigating away
  if (n !== 'settings') _settingsUnlocked = false;
  if (window._currentScreen && window._currentScreen !== n) {
    window._prevScreen = window._currentScreen;
  }
  window._currentScreen = n;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + n);
  if (target) target.classList.add('active');
  updateBottomNav(n);
  if (n === 'home') renderDash();
  if (n === 'trips') renderTripList();
  if (n === 'tasks') renderTasks();
  if (n === 'bills') {
    if (typeof currentBillsView !== 'undefined' && currentBillsView === 'claims') {
      if (typeof renderTripClaimsScreen === 'function') renderTripClaimsScreen();
    } else if (typeof currentBillsView !== 'undefined' && currentBillsView === 'card') {
      if (typeof renderCreditCardScreen === 'function') renderCreditCardScreen();
    } else {
      renderBillsScreen();
    }
  }
  if (n === 'export') { saveSignoff(); buildPDFPreview(); populateReportName(); }
  if (n === 'leave') renderCalendar();
  if (n === 'library') renderLibrary();
  if (n === 'reminders') renderRemindersScreen();
  if (n === 'inspection') renderInspectionScreen();
  if (n === 'toolbox') { if (typeof switchToolboxTab === 'function') switchToolboxTab(curToolboxTab || 'pressure'); }
  if (n === 'assets') { if (typeof renderAssetList === 'function') renderAssetList(); }
  if (n === 'bill-export') buildBillPDFPreview();
  if (n === 'settings') {
    if (typeof renderSettingsAbout === 'function') renderSettingsAbout();
    if (typeof updatePINStatusLabel === 'function') updatePINStatusLabel();
    if (typeof calculateStorageUsage === 'function') calculateStorageUsage();
  }
  if (n === 'tools') { if (typeof renderToolsScreen === 'function') renderToolsScreen(); }
}

// ── Unified Bottom Nav synchronization (IMP-10, IMP-50) ──
function updateBottomNav(activeScreen) {
  document.querySelectorAll('.bnav').forEach(nav => {
    nav.querySelectorAll('.nb').forEach(btn => {
      const onclickAttr = btn.getAttribute('onclick') || '';
      const dataScreen = btn.getAttribute('data-screen');
      const match = onclickAttr.match(/showScreen\(['"]([^'"]+)['"]\)/);
      const screenName = dataScreen || (match ? match[1] : null);
      if (screenName) {
        const isMatch = (screenName === activeScreen) ||
          (screenName === 'tools' && ['tools', 'toolbox', 'assets', 'library'].includes(activeScreen));
        if (isMatch) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      }
    });
  });
}

// ── CUSTOM DIALOGS SYSTEM: PROMPT & CONFIRM (IMP-11) ──
let _confirmPromiseResolve = null;
let _promptPromiseResolve = null;

function appConfirm(message, options = {}) {
  const {
    title = 'Confirm Action',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    danger = false,
    icon = danger ? '🗑️' : '❓'
  } = options;

  return new Promise(resolve => {
    _confirmPromiseResolve = resolve;
    const modal = document.getElementById('modal-app-confirm');
    if (!modal) {
      resolve(window.confirm(message));
      return;
    }
    const iconEl = document.getElementById('app-confirm-icon');
    const titleEl = document.getElementById('app-confirm-title');
    const msgEl = document.getElementById('app-confirm-msg');
    const btnConfirm = document.getElementById('app-confirm-btn-ok');
    const btnCancel = document.getElementById('app-confirm-btn-cancel');

    if (iconEl) {
      iconEl.textContent = icon;
      iconEl.className = 'cd-icon' + (danger ? ' danger' : '');
    }
    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    if (btnConfirm) {
      btnConfirm.textContent = confirmText;
      btnConfirm.className = 'cd-btn ' + (danger ? 'cd-btn-danger' : 'cd-btn-confirm');
    }
    if (btnCancel) btnCancel.textContent = cancelText;

    triggerHaptic('light');
    openModal('modal-app-confirm');
  });
}

function resolveAppConfirm(result) {
  closeModal('modal-app-confirm');
  if (result) triggerHaptic('medium');
  if (_confirmPromiseResolve) {
    const cb = _confirmPromiseResolve;
    _confirmPromiseResolve = null;
    cb(result);
  }
}

function appPrompt(message, defaultValue = '', options = {}) {
  const {
    title = 'Enter Value',
    placeholder = 'Type here…',
    confirmText = 'OK',
    cancelText = 'Cancel'
  } = options;

  return new Promise(resolve => {
    _promptPromiseResolve = resolve;
    const modal = document.getElementById('modal-app-prompt');
    if (!modal) {
      resolve(window.prompt(message, defaultValue));
      return;
    }
    const titleEl = document.getElementById('app-prompt-title');
    const msgEl = document.getElementById('app-prompt-msg');
    const inputEl = document.getElementById('app-prompt-input');
    const btnConfirm = document.getElementById('app-prompt-btn-ok');
    const btnCancel = document.getElementById('app-prompt-btn-cancel');

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    if (inputEl) {
      inputEl.value = defaultValue || '';
      inputEl.placeholder = placeholder;
    }
    if (btnConfirm) btnConfirm.textContent = confirmText;
    if (btnCancel) btnCancel.textContent = cancelText;

    triggerHaptic('light');
    openModal('modal-app-prompt');
    setTimeout(() => {
      if (inputEl) {
        inputEl.focus();
        inputEl.select();
      }
    }, 150);
  });
}

function resolveAppPrompt(isConfirm) {
  const inputEl = document.getElementById('app-prompt-input');
  const val = inputEl ? inputEl.value : '';
  closeModal('modal-app-prompt');
  if (isConfirm) triggerHaptic('light');
  if (_promptPromiseResolve) {
    const cb = _promptPromiseResolve;
    _promptPromiseResolve = null;
    cb(isConfirm ? val : null);
  }
}
function showToast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2800); }
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  // Prevent the opening click from immediately re-closing via backdrop listener
  el.addEventListener('click', e => e.stopPropagation(), { once: true });
  if (id === 'modal-check-templates') renderTemplates();
  if (id === 'modal-new-task') { populateTaskTripSelect(); populateMachineSelect(); populatePlanSelect(); }
  if (id === 'modal-add-reading') { rdType = 'condition'; setReadingType('condition'); }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
  if (id === 'modal-voice-input' && typeof _activeRecognition !== 'undefined' && _activeRecognition) {
    try { _activeRecognition.abort(); } catch (e) { }
    _activeRecognition = null;
  }
}
document.addEventListener('click', e => { if (e.target.classList.contains('mo')) closeModal(e.target.id); });

// ═══════ PROFILE ═══════
function loadProfile() {
  document.getElementById('pref-name').value = S.profile.name || '';
  document.getElementById('pref-title').value = S.profile.title || '';
  document.getElementById('pref-company').value = S.profile.company || '';
  const baseEl = document.getElementById('pref-plant-base');
  if (baseEl) baseEl.value = S.profile.plantBase !== undefined ? S.profile.plantBase : 'DaNang';
  document.getElementById('pref-empid').value = S.profile.empid || '';
  updateProfileDisplay();
  if (typeof renderSettingsAbout === 'function') renderSettingsAbout();
  if (typeof updatePINStatusLabel === 'function') updatePINStatusLabel();
}
function saveProfile() {
  S.profile.name = document.getElementById('pref-name').value;
  S.profile.title = document.getElementById('pref-title').value;
  S.profile.company = document.getElementById('pref-company').value;
  const baseEl = document.getElementById('pref-plant-base');
  if (baseEl) S.profile.plantBase = (baseEl.value || '').trim();
  S.profile.empid = document.getElementById('pref-empid').value;
  sv(); updateProfileDisplay();
}
function updateProfileDisplay() {
  const n = S.profile.name || 'PL';
  const ini = n.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const homeAv = document.getElementById('home-av');
  const setAv = document.getElementById('settings-av');
  if (homeAv) homeAv.textContent = ini;
  if (setAv) setAv.textContent = ini;
  const snd = document.getElementById('s-name-d');
  const std = document.getElementById('s-title-d');
  if (snd) snd.textContent = S.profile.name || 'Set your name';
  const subParts = [S.profile.title, S.profile.company, S.profile.plantBase ? '📍 ' + S.profile.plantBase : ''].filter(Boolean);
  if (std) std.textContent = subParts.join(' · ') || 'Add title & company';

  const sigPrev = document.getElementById('profile-sig-preview');
  if (sigPrev) {
    if (S.profile && S.profile.signature) {
      sigPrev.innerHTML = `<img src="${S.profile.signature}" style="max-width:100%;max-height:100%;object-fit:contain;display:block;">`;
    } else {
      sigPrev.innerHTML = `<span style="font-size:11px;color:var(--n400);">No signature</span>`;
    }
  }
}

/**
 * IMP-57: Determines if a trip is a business travel trip requiring expense claims.
 * - Trips at Plant Base (e.g. DaNang) -> regular factory on-site work, NO travel claim.
 * - Leave trips (e.g. plant or purpose contains 'leave' or 'nghỉ') -> personal time off, NO travel claim.
 */
function isTripClaimable(tr) {
  if (!tr) return false;
  const rawBase = (S.profile && (S.profile.plantBase || S.profile.base)) || 'DaNang';
  const base = String(rawBase).trim() || 'DaNang';
  const plant = (tr.plant || '').trim();
  const purpose = (tr.purpose || '').trim();
  const type = (tr.type || '').trim().toLowerCase();
  const location = (tr.location || '').trim();

  const stripTones = str => (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  const plantNorm = stripTones(plant);
  const baseNorm = stripTones(base);
  const purposeNorm = stripTones(purpose);
  const locationNorm = stripTones(location);

  // 1. Exclude trips at Plant Base
  const isBase = (baseNorm && (
    (plantNorm && (plantNorm.includes(baseNorm) || baseNorm.includes(plantNorm))) ||
    (locationNorm && (locationNorm.includes(baseNorm) || baseNorm.includes(locationNorm)))
  )) || (
      (baseNorm.includes('danang') || baseNorm === 'dn') && (
        plantNorm.includes('danang') || locationNorm.includes('danang') ||
        /\b(dn|dana)\b/i.test(plant) || /\b(dn|dana)\b/i.test(location)
      )
    );

  if (isBase) return false;

  // 2. Exclude Leave / Nghỉ phép trips
  const isLeave = plantNorm.includes('leave') || plantNorm.includes('nghiphep') || plantNorm.includes('phep') ||
    plantNorm.includes('annualleave') || plantNorm.includes('dayoff') || plantNorm.includes('nghibu') ||
    purposeNorm.includes('leave') || purposeNorm.includes('nghiphep') || purposeNorm.includes('phep') ||
    purposeNorm.includes('annualleave') || purposeNorm.includes('dayoff') || purposeNorm.includes('nghibu') ||
    type === 'leave' || tr.category === 'leave';

  if (isLeave) return false;

  return true;
}

/**
 * IMP-57: Returns a visual identification badge for Base Plant or Leave trips.
 */
function getTripTypeBadge(tr) {
  if (!tr) return '';
  const rawBase = (S.profile && (S.profile.plantBase || S.profile.base)) || 'DaNang';
  const base = String(rawBase).trim() || 'DaNang';
  const plant = (tr.plant || '').trim();
  const purpose = (tr.purpose || '').trim();
  const type = (tr.type || '').trim();
  const location = (tr.location || '').trim();

  const stripTones = str => (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  const plantNorm = stripTones(plant);
  const baseNorm = stripTones(base);
  const purposeNorm = stripTones(purpose);
  const typeNorm = stripTones(type);
  const locationNorm = stripTones(location);

  // 1. Leave Check
  if (plantNorm.includes('leave') || plantNorm.includes('nghiphep') || plantNorm.includes('phep') ||
    plantNorm.includes('annualleave') || plantNorm.includes('dayoff') || plantNorm.includes('nghibu') ||
    purposeNorm.includes('leave') || purposeNorm.includes('nghiphep') || purposeNorm.includes('phep') ||
    purposeNorm.includes('annualleave') || purposeNorm.includes('dayoff') || purposeNorm.includes('nghibu') ||
    typeNorm === 'leave' || tr.category === 'leave') {
    return `<span class="badge" style="font-size:10.5px;font-weight:700;color:#92400E;background:var(--al);padding:2px 8px;border-radius:12px;border:1px solid rgba(245,158,11,0.35);flex-shrink:0;">🌴 Leave</span>`;
  }

  // 2. Base Plant Check
  const isBase = (baseNorm && (
    (plantNorm && (plantNorm.includes(baseNorm) || baseNorm.includes(plantNorm))) ||
    (locationNorm && (locationNorm.includes(baseNorm) || baseNorm.includes(locationNorm)))
  )) || (
      (baseNorm.includes('danang') || baseNorm === 'dn') && (
        plantNorm.includes('danang') || locationNorm.includes('danang') ||
        /\b(dn|dana)\b/i.test(plant) || /\b(dn|dana)\b/i.test(location)
      )
    );

  if (isBase) {
    return `<span class="badge" style="font-size:10.5px;font-weight:700;color:var(--green);background:var(--gl);padding:2px 8px;border-radius:12px;border:1px solid rgba(0,132,61,0.25);flex-shrink:0;">📍 ${base} Base</span>`;
  }

  return '';
}

function clearProfileSignature() {
  if (!S.profile) S.profile = {};
  S.profile.signature = '';
  sv();
  updateProfileDisplay();
  showToast('Default signature cleared');
  triggerHaptic('light');
}

async function handleProfileSignatureUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    let b64 = '';
    if (typeof compressImageFile === 'function') {
      try { b64 = await compressImageFile(file, 600, 0.85); } catch (err) { }
    }
    if (!b64) {
      b64 = await new Promise(res => {
        const reader = new FileReader();
        reader.onload = ev => res(ev.target.result);
        reader.readAsDataURL(file);
      });
    }
    if (!S.profile) S.profile = {};
    S.profile.signature = b64;
    sv();
    updateProfileDisplay();
    showToast('Default signature updated ✓');
    triggerHaptic('success');
  } catch (err) {
    showToast('Failed to update signature');
  }
  e.target.value = '';
}

// ═══════ INDUSTRY TEMPLATES (FIXED) ═══════
function loadIndustryTemplate(ind) {
  const items = IND[ind]; if (!items || !items.length) return;
  S.templates = [...items]; sv();
  closeModal('modal-industry');
  showToast('Loaded ' + items.length + ' items ✓');
  // Immediately show in template editor
  openModal('modal-check-templates');
}

// ═══════ CHECKLIST TEMPLATES ═══════
function renderTemplates() {
  const el = document.getElementById('template-list'); if (!el) return;
  const tmpls = Array.isArray(S.templates) ? S.templates : [];
  el.innerHTML = tmpls.length
    ? tmpls.map((tmpl, i) => `<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--g100);"><div style="flex:1;font-size:13px;">${tmpl}</div><button class="db" onclick="rmTemplate(${i})">×</button></div>`).join('')
    : `<div style="font-size:12px;color:var(--g500);padding:8px 0;">No templates. Add below or use Industry Templates.</div>`;
}
function addTemplate() { const v = document.getElementById('tmpl-new').value.trim(); if (!v) return; S.templates.push(v); sv(); document.getElementById('tmpl-new').value = ''; renderTemplates(); }
function rmTemplate(i) { S.templates.splice(i, 1); sv(); renderTemplates(); }

// ═══════ UTILS ═══════
function fmtDate(d) {
  if (!d || d === '—' || d === 'undefined' || d === 'null' || d === '') return '—';
  // Reject time strings like '08:00', '17:30' — these are NOT dates
  if (/^\d{2}:\d{2}/.test(String(d).trim())) return '—';
  try {
    // Strip any existing time part, keep only YYYY-MM-DD
    const dateOnly = String(d).trim().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOnly)) return '—';
    const [y, m, day] = dateOnly.split('-').map(Number);
    if (isNaN(y) || isNaN(m) || isNaN(day)) return String(d);
    // Use explicit parts to avoid timezone offset issues
    const dt = new Date(y, m - 1, day);
    return dt.toLocaleDateString(S.lang === 'vi' ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch (e) { return String(d); }
}

// ── ISO-8601 Week Number Calculation (IMP-09) ─────────────────
function getWeekInfo(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const dateOnly = dateStr.trim().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOnly)) return null;
  const [y, m, day] = dateOnly.split('-').map(Number);
  if (isNaN(y) || isNaN(m) || isNaN(day)) return null;
  const d = new Date(y, m - 1, day);
  if (isNaN(d.getTime())) return null;

  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 4 - (d.getDay() || 7));
  const yearStart = new Date(d.getFullYear(), 0, 1);
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  const year2d = String(d.getFullYear()).slice(-2);
  return { week: weekNo, year2d, year: d.getFullYear() };
}

function getTripWeekLabel(startDateStr, endDateStr) {
  const startInfo = getWeekInfo(startDateStr);
  if (!startInfo) return '';
  const endInfo = (endDateStr && endDateStr !== startDateStr) ? getWeekInfo(endDateStr) : null;
  if (!endInfo || (startInfo.week === endInfo.week && startInfo.year === endInfo.year)) {
    return `W${startInfo.week}/${startInfo.year2d}`;
  }
  if (startInfo.year === endInfo.year) {
    return `W${startInfo.week}-W${endInfo.week}/${startInfo.year2d}`;
  }
  return `W${startInfo.week}/${startInfo.year2d}-W${endInfo.week}/${endInfo.year2d}`;
}

function getSortedTrips() {
  return [...(S.trips || [])].sort((a, b) => {
    const dateA = a.dateEnd || a.date || '';
    const dateB = b.dateEnd || b.date || '';
    if (dateA !== dateB) return dateB.localeCompare(dateA);
    return (b.id || '').localeCompare(a.id || '');
  });
}
// ── Auto-start trips and tasks whose date has arrived ────────
function autoStartTodayItems() {
  const today = localDateStr();
  let changed = false;

  // ── Trips: planned → in_progress if start date reached ──
  (S.trips || []).forEach(tr => {
    if (tr.status !== 'planned') return;
    const start = tr.date || '';
    const end = tr.dateEnd || tr.date || '';
    if (!start) return;
    // Trip starts today or has already started and not ended yet
    if (start <= today && end >= today) {
      tr.status = 'in_progress';
      changed = true;
      console.log('[AutoStart] Trip started:', tr.plant, start);
    }
  });

  // ── Tasks: pending → in_progress if start date reached ──
  (S.tasks || []).forEach(tk => {
    if (tk.status !== 'pending') return;
    const start = tk.dateStart || tk.date || '';
    if (!start) return;
    const end = tk.dateEnd || tk.dateStart || tk.date || '';
    // Task starts today or is overdue (started in the past, not yet done)
    if (start <= today && end >= today) {
      tk.status = 'in_progress';
      changed = true;
    }
  });

  if (changed) {
    sv();
    // Auto-sync status update (in_progress) to Google Sheets immediately
    if (typeof syncToSheets === 'function') {
      syncToSheets().catch(e => console.warn('[AutoStart] Sync error:', e));
    }
    // Re-render affected screens
    try { renderDash(); } catch (e) { }
    try { renderTripList(); } catch (e) { }
    try { renderTasks(); } catch (e) { }
    showToast('📅 Schedule updated — tasks & trips set to Active');
  }

  // Mark as run today
  localStorage.setItem('plpro_autostart_date', today);
}

async function clearAllData() {
  const ok = await appConfirm('Delete ALL data? Trips, tasks, reports, and bills will be permanently erased. This cannot be undone.', {
    title: 'Erase All Data',
    danger: true,
    confirmText: 'Delete All Data',
    icon: '⚠️'
  });
  if (!ok) return;
  S = {
    profile: { name: '', title: '', company: '', plantBase: 'DaNang', empid: '', signature: '' },
    gsUrl: '', gsApiKey: '',
    trips: [], reports: {}, tasks: [], leaveData: {},
    machines: [], plans: [], bills: [], inspections: [],
    assets: [], scratchpad: [], deletedIds: {}, library: [],
    reminders: [], tripClaims: [],
    creditCard: { budget: 50000000, cardName: 'Corporate Credit Card', transfers: [] },
    securityConfig: { exit: '1m', idle: '2m' },
    telegramConfig: { token: '', chatId: '', notifyTrips: true, notifyTasks: true, notifyLeave: true },
    calendarConfig: { calId: '', pushTrips: true, pushTasks: true, pullEvents: true },
    templates: ['Safety pressure valves', 'Fire suppression system', 'Emergency stop buttons', 'PPE compliance check', 'Electrical panel condition', 'Pipe insulation condition'],
    defaultTeam: [], lang: S.lang, theme: S.theme || 'auto'
  };
  sv(); loadProfile(); renderDash(); renderTripList(); renderCalendar(); renderTasks(); renderDefaultTeam();
  if (typeof updateGSStatus === 'function') updateGSStatus();
  showToast('All data cleared');
}


// ═══════ STORE — lightweight reactive state ═══════════════
const Store = {
  _listeners: {},
  on(event, fn) {
    if (!this._listeners[event]) this._listeners[event] = [];
    this._listeners[event].push(fn);
  },
  emit(event, data) {
    (this._listeners[event] || []).forEach(fn => {
      try { fn(data); } catch (e) { console.warn('Store.emit error', event, e); }
    });
  },
  // Commit saves data and fires the relevant event
  commit(action, payload) {
    sv(); // persist to localStorage
    this.emit(action, payload);
    this.emit('*', { action, payload }); // wildcard listener
  }
};

// Wire up global auto-render on data changes
Store.on('trip:save', () => { renderTripList(); renderDash(); });
Store.on('trip:delete', () => { renderTripList(); renderDash(); });
Store.on('task:save', () => { renderTasks(); renderDash(); renderCalendar(); });
Store.on('task:status', () => { renderTasks(); renderDash(); });
Store.on('bill:save', () => {
  renderBillsScreen();
  renderDash();
  if (typeof currentBillsView !== 'undefined' && currentBillsView === 'card' && typeof renderCreditCardScreen === 'function') {
    renderCreditCardScreen();
  } else if (typeof currentBillsView !== 'undefined' && currentBillsView === 'claims' && typeof renderTripClaimsScreen === 'function') {
    renderTripClaimsScreen();
  }
});
Store.on('leave:save', () => { renderCalendar(); renderDash(); });
Store.on('*', ({ action }) => {
  // Auto-sync to Google Sheets on any commit
  if (S.gsUrl) svAndSync(action);
});

// ═══════ VOICE INPUT & TRANSLATION TO ENGLISH (IMP-08) ═══════
let _activeRecognition = null;
let _voiceTargetInputId = null;
let _voiceCallback = null;
let _lastTranslatedText = '';

async function translateViToEn(text) {
  if (!text || !text.trim()) return '';
  try {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=vi&tl=en&dt=t&q=' + encodeURIComponent(text.trim());
    const res = await fetch(url);
    if (!res.ok) throw new Error('Translate status ' + res.status);
    const data = await res.json();
    if (data && Array.isArray(data[0])) {
      return data[0].map(x => x[0]).filter(Boolean).join('');
    }
  } catch (e) {
    console.warn('[translateViToEn] Error translating:', e);
  }
  return text; // Fallback to original text if offline or error
}

// ── Speech Deduplication & Normalization Helper (IMP-08) ────────
function cleanSpeechText(text) {
  if (!text) return '';
  let cleaned = text.replace(/\s+/g, ' ').trim();
  const words = cleaned.split(' ');
  const deduped = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (!w) continue;
    if (deduped.length > 0) {
      const prev = deduped[deduped.length - 1];
      const prevLower = prev.toLowerCase();
      const currLower = w.toLowerCase();
      // Exact duplicate consecutive word ("motor motor" -> "motor")
      if (currLower === prevLower) continue;
      // Partial interim stem duplicate ("Moto motor" -> "motor")
      if (prevLower.length >= 3 && currLower.startsWith(prevLower)) {
        deduped[deduped.length - 1] = w;
        continue;
      }
      if (currLower.length >= 3 && prevLower.startsWith(currLower)) {
        continue;
      }
    }
    deduped.push(w);
  }
  return deduped.join(' ').trim();
}

function mergeSpeechSegments(results) {
  const finalTexts = [];
  let interimText = '';
  for (let i = 0; i < results.length; ++i) {
    const item = results[i];
    const transcript = item[0] ? item[0].transcript.trim() : '';
    if (!transcript) continue;
    if (item.isFinal) {
      if (finalTexts.length > 0) {
        const last = finalTexts[finalTexts.length - 1].toLowerCase();
        const curr = transcript.toLowerCase();
        // If next segment already includes previous segment (Android Chrome accumulation bug)
        if (curr.startsWith(last)) {
          finalTexts[finalTexts.length - 1] = transcript;
          continue;
        }
        if (last.endsWith(curr)) {
          continue;
        }
      }
      finalTexts.push(transcript);
    } else {
      interimText = transcript;
    }
  }
  let raw = finalTexts.join(' ');
  if (interimText) {
    const rawLower = raw.toLowerCase();
    const interimLower = interimText.toLowerCase();
    if (!rawLower.endsWith(interimLower)) {
      raw = raw ? (raw + ' ' + interimText) : interimText;
    }
  }
  return cleanSpeechText(raw);
}

function startVoiceToEnglish(targetId, onSavedCb) {
  _voiceTargetInputId = targetId;
  _voiceCallback = typeof onSavedCb === 'function' ? onSavedCb : null;
  _lastTranslatedText = '';

  // Always open modal first so user sees the dialog immediately
  if (typeof openModal === 'function') openModal('modal-voice-input');

  const statusEl = document.getElementById('voice-status');
  const viBox = document.getElementById('voice-transcript-vi');
  const enBox = document.getElementById('voice-result-en');
  const stopBtn = document.getElementById('voice-stop-btn');
  const insertBtn = document.getElementById('voice-insert-btn');

  if (viBox) { viBox.value = ''; viBox.placeholder = 'Listening to Vietnamese speech...'; }
  if (enBox) { enBox.value = ''; enBox.placeholder = 'English translation will appear here...'; }
  if (insertBtn) insertBtn.style.display = 'none';

  const SpeechRec = (typeof window !== 'undefined') && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!SpeechRec) {
    if (statusEl) statusEl.textContent = 'ℹ️ Speech recognition not supported in this browser. You can type in Vietnamese below and tap Translate.';
    if (viBox) viBox.placeholder = 'Type Vietnamese here, then tap Translate below...';
    if (stopBtn) { stopBtn.style.display = ''; stopBtn.textContent = '🔄 Translate to English'; }
    return;
  }

  if (statusEl) statusEl.textContent = '🔴 Listening (Vietnamese)... Speak into microphone';
  if (stopBtn) { stopBtn.style.display = ''; stopBtn.textContent = '⏹ Stop & Translate to English'; }

  try {
    if (_activeRecognition) {
      try { _activeRecognition.abort(); } catch (x) { }
    }
    const rec = new SpeechRec();
    rec.lang = 'vi-VN';
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onresult = (event) => {
      const currentText = mergeSpeechSegments(event.results);
      if (viBox && currentText) viBox.value = currentText;
    };

    rec.onerror = (event) => {
      console.warn('[SpeechRec] Error:', event.error);
      if (event.error === 'not-allowed') {
        if (statusEl) statusEl.textContent = '⚠️ Microphone access denied. Please allow microphone in browser settings.';
      } else if (event.error !== 'no-speech') {
        if (statusEl) statusEl.textContent = '⚠️ Recognition error: ' + event.error;
      }
    };

    rec.onend = () => {
      _activeRecognition = null;
      if (statusEl && statusEl.textContent.includes('Listening')) {
        statusEl.textContent = '⏹ Recording stopped.';
      }
    };

    rec.start();
    _activeRecognition = rec;
  } catch (err) {
    console.error('[startVoiceToEnglish] Init error:', err);
    if (statusEl) statusEl.textContent = '⚠️ Cannot start microphone: ' + err.message;
  }
}

async function stopVoiceAndTranslate() {
  const statusEl = document.getElementById('voice-status');
  const viBox = document.getElementById('voice-transcript-vi');
  const enBox = document.getElementById('voice-result-en');
  const stopBtn = document.getElementById('voice-stop-btn');
  const insertBtn = document.getElementById('voice-insert-btn');

  if (_activeRecognition) {
    try { _activeRecognition.stop(); } catch (x) { }
    _activeRecognition = null;
  }

  const viText = viBox ? cleanSpeechText(viBox.value) : '';
  if (viBox) viBox.value = viText;
  if (!viText) {
    if (statusEl) statusEl.textContent = '⚠️ No speech detected. Please speak again.';
    return;
  }

  if (statusEl) statusEl.textContent = '⏳ Translating to English...';
  if (stopBtn) stopBtn.style.display = 'none';

  const enText = await translateViToEn(viText);
  _lastTranslatedText = enText;

  if (enBox) enBox.value = enText;
  if (statusEl) statusEl.textContent = '✅ Translated successfully!';
  if (insertBtn) {
    insertBtn.style.display = '';
    insertBtn.textContent = '💾 Insert to Notes & Save';
  }
}

function applyVoiceResultToInput() {
  const textToInsert = _lastTranslatedText || (document.getElementById('voice-result-en') && document.getElementById('voice-result-en').value) || (document.getElementById('voice-transcript-vi') && document.getElementById('voice-transcript-vi').value);
  if (!textToInsert) return;

  if (_voiceTargetInputId) {
    const el = document.getElementById(_voiceTargetInputId);
    if (el) {
      const cur = el.value.trim();
      el.value = cur ? cur + '\n' + textToInsert : textToInsert;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  if (_voiceCallback) {
    try { _voiceCallback(); } catch (x) { }
  }

  if (typeof closeModal === 'function') closeModal('modal-voice-input');
  if (typeof showToast === 'function') showToast('🎙️ English notes inserted & saved! ✓');
}

// ── App Version, PDF Text Normalizer & Settings About (IMP-34, IMP-53) ──
const APP_VERSION = 'v4.23';

function pdfSafeText(v) {
  if (v === null || v === undefined) return '';
  const raw = String(v);
  const leadMatch = raw.match(/^[ ]*/);
  const lead = leadMatch ? leadMatch[0] : '';
  let s = raw.slice(lead.length);
  s = s.replace(/[Đ]/g, 'D').replace(/[đ]/g, 'd');
  if (typeof s.normalize === 'function') {
    s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  s = s.replace(/[→➔➜]/g, '->')
    .replace(/[←]/g, '<-')
    .replace(/[—–]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[•·]/g, '-')
    .replace(/[…]/g, '...')
    .replace(/[✓✔]/g, 'OK')
    .replace(/[✗✘✕]/g, 'X');
  // Strip emojis, pictographs & unsupported glyphs while preserving ASCII + degree sign (°)
  s = s.replace(/[^\x09\x0A\x0D\x20-\x7E\xB0]+ ?/g, '');
  s = s.replace(/ +\n/g, '\n').replace(/\s+$/, '');
  if (!s) return '';
  return lead + s;
}

function attachPdfTextNormalizer(doc) {
  if (!doc || doc._pdfSafeWrapped) return doc;
  doc._pdfSafeWrapped = true;
  if (typeof doc.splitTextToSize === 'function') {
    const origSplit = doc.splitTextToSize.bind(doc);
    doc.splitTextToSize = function (text, maxWidth, options) {
      const clean = Array.isArray(text) ? text.map(pdfSafeText) : pdfSafeText(text);
      return origSplit(clean, maxWidth, options);
    };
  }
  if (typeof doc.getTextWidth === 'function') {
    const origWidth = doc.getTextWidth.bind(doc);
    doc.getTextWidth = function (text) {
      return origWidth(pdfSafeText(text));
    };
  }
  if (typeof doc.text === 'function') {
    const origText = doc.text.bind(doc);
    doc.text = function (text, x, y, options, transform) {
      const clean = Array.isArray(text) ? text.map(pdfSafeText) : pdfSafeText(text);
      return origText(clean, x, y, options, transform);
    };
  }
  return doc;
}

function renderSettingsAbout() {
  const verEl = document.getElementById('about-app-version');
  if (verEl) verEl.textContent = APP_VERSION;

  const swEl = document.getElementById('about-sw-badge');
  if (swEl) {
    const hasCtrl = (typeof navigator !== 'undefined' && navigator.serviceWorker && navigator.serviceWorker.controller);
    const hasSW = (typeof navigator !== 'undefined' && 'serviceWorker' in navigator);
    swEl.textContent = hasCtrl ? 'Offline Ready ✓' : (hasSW ? 'PWA Ready' : 'Web App');
  }

  const secEl = document.getElementById('about-sec-badge');
  if (secEl) {
    const hasKey = !!(S && S.gsApiKey && String(S.gsApiKey).trim());
    const hasPin = (typeof hasPIN === 'function' && hasPIN());
    secEl.textContent = hasKey ? 'API Key Protected ✓' : (hasPin ? 'PIN Protected ✓' : 'Local Only');
  }

  const counts = {
    'about-cnt-trips': (S.trips || []).length,
    'about-cnt-tasks': (S.tasks || []).length,
    'about-cnt-bills': (S.bills || []).length,
    'about-cnt-assets': (S.assets || []).length,
    'about-cnt-notes': (S.quickSnaps || []).length
  };
  Object.entries(counts).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  });

  if (typeof getStorageUsage === 'function') {
    const u = getStorageUsage();
    const txtEl = document.getElementById('about-storage-text');
    const barEl = document.getElementById('about-storage-bar');
    if (txtEl) txtEl.textContent = `${u.usedMB} MB / 5.00 MB (${u.percent}%)`;
    if (barEl) {
      barEl.style.width = `${Math.min(100, Math.max(2, u.percent))}%`;
      barEl.style.background = u.percent > 85 ? 'var(--red)' : (u.percent > 70 ? 'var(--amber)' : 'var(--green)');
    }
  }

  const syncEl = document.getElementById('about-last-sync');
  if (syncEl) {
    syncEl.textContent = S.lastSync ? new Date(S.lastSync).toLocaleString() : 'Not synced yet';
  }

  const gsEl = document.getElementById('about-gs-status');
  if (gsEl) {
    gsEl.textContent = S.gsUrl ? (S.gsApiKey ? 'GAS Secured (Key OK)' : 'GAS Connected (No Key)') : 'Offline / Local';
  }

  const jsPdfEl = document.getElementById('about-pdf-mode');
  if (jsPdfEl) {
    jsPdfEl.textContent = typeof window.jspdf !== 'undefined' ? 'Offline Vendor Loaded ✓' : 'Waiting / Fallback';
  }
}

function openAboutModal() {
  const modalVerEl = document.getElementById('about-modal-version');
  if (modalVerEl) modalVerEl.textContent = APP_VERSION;
  renderSettingsAbout();
  if (typeof openModal === 'function') openModal('modal-about-app');
}

async function quickSyncFromHome() {
  if (!S.gsUrl) {
    if (typeof showToast === 'function') showToast('Configure Cloud Sync URL in Settings first');
    showScreen('settings');
    return;
  }
  const btn = document.getElementById('home-sync-btn');
  if (btn && btn.classList.contains('syncing')) return;
  if (btn) { btn.classList.add('syncing'); btn.disabled = true; }
  try {
    if (typeof syncToSheets === 'function') {
      await syncToSheets();
    }
  } catch (e) {
    console.warn('[quickSyncFromHome] Error:', e);
  } finally {
    if (btn) { btn.classList.remove('syncing'); btn.disabled = false; }
    if (typeof renderDash === 'function') renderDash();
    renderSettingsAbout();
    if (typeof updateNetworkStatus === 'function') updateNetworkStatus();
  }
}

// Note: init() is invoked at the end of the final bundled module (sync.js)
// so all module-level let/const declarations are initialized first.
