const api = {
  get: (url) => fetch(url).then(r => r.json()),
  post: (url, data) => fetch(url, { method: 'POST', headers: jsonHeaders(), body: JSON.stringify(data) }).then(r => r.json()),
  put: (url, data) => fetch(url, { method: 'PUT', headers: jsonHeaders(), body: JSON.stringify(data) }).then(r => r.json()),
  del: (url) => fetch(url, { method: 'DELETE' }).then(r => r.json()),
};

function jsonHeaders() {
  return { 'Content-Type': 'application/json' };
}

const icons = {
  menu: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  users: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  pay: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  report: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>',
  dash: '<svg viewBox="0 0 24 24"><path d="M3 13h8V3H3zM13 21h8V11h-8zM13 9h8V3h-8zM3 21h8v-6H3z"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3z"/><path d="M9 3v15M15 6v15"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 8.92 4a1.65 1.65 0 0 0 1-1.51V2a2 2 0 1 1 4 0v.09A1.65 1.65 0 0 0 15 3.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.47.51.84.98.98H21a2 2 0 1 1 0 4h-.09c-.47.14-.84.51-.98 1z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>',
  print: '<svg viewBox="0 0 24 24"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
};

for (const key of Object.keys(icons)) {
  icons[key] = icons[key].replace('<svg ', '<svg aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ');
}

const i18n = {
  fr: {
    app: 'Gestion Eau', secure: 'Acces securise', secureHint: 'Entrez le code PIN pour ouvrir l application', wrongPin: 'Code incorrect',
    beneficiaries: 'Beneficiaires', payments: 'Paiements', reports: 'Releves', dashboard: 'Dashboard', map: 'Carte', settings: 'Parametres',
    menu: 'Menu', add: 'Ajouter', save: 'Enregistrer', reset: 'Reinitialiser', edit: 'Modifier', delete: 'Supprimer', close: 'Fermer',
    search: 'Recherche', filter: 'Filtre', all: 'Tous', nameFr: 'Nom francais', nameAr: 'Nom arabe', meter: 'N compteur', phone: 'Telephone',
    no: 'N', actions: 'Actions', currentIndex: 'Index actuel', previousIndex: 'Index precedent', consumption: 'Consommation', amount: 'Montant',
    month: 'Mois', status: 'Statut', paid: 'Paye', unpaid: 'Non paye', markPaid: 'Marquer paye', history: 'Historique',
    generateReport: 'Generer PDF', download: 'Telecharger', print: 'Imprimer', whatsapp: 'WhatsApp',
    totalBeneficiaries: 'Total beneficiaires', totalConsumption: 'Consommation totale', delays: 'Retards', anomalies: 'Anomalies',
    paymentDelays: 'Retards de paiement', abnormal: 'Consommation anormale', light: 'Clair', dark: 'Sombre', language: 'Langue',
    pin: 'Code PIN', changePin: 'Changer le code', logout: 'Deconnexion', routeName: 'Nom de route', saveRoute: 'Sauver route',
    clearRoute: 'Effacer', routes: 'Routes sauvegardees', selectClient: 'Selectionner un beneficiaire', saved: 'Enregistre',
    reportMessage: 'Bonjour, voici votre releve de consommation d eau.', receiptMessage: 'Paiement recu. Merci ! Voici votre recu.',
  },
  ar: {
    app: 'تدبير الماء', secure: 'دخول آمن', secureHint: 'أدخل الرمز السري لفتح التطبيق', wrongPin: 'الرمز غير صحيح',
    beneficiaries: 'المستفيدون', payments: 'الأداءات', reports: 'الكشوفات', dashboard: 'لوحة القيادة', map: 'الخريطة', settings: 'الإعدادات',
    menu: 'القائمة', add: 'إضافة', save: 'حفظ', reset: 'مسح', edit: 'تعديل', delete: 'حذف', close: 'إغلاق',
    search: 'بحث', filter: 'تصفية', all: 'الكل', nameFr: 'الاسم بالفرنسية', nameAr: 'الاسم بالعربية', meter: 'رقم العداد', phone: 'الهاتف',
    no: 'رقم', actions: 'إجراءات', currentIndex: 'المؤشر الحالي', previousIndex: 'المؤشر السابق', consumption: 'الاستهلاك', amount: 'المبلغ',
    month: 'الشهر', status: 'الحالة', paid: 'مؤدى', unpaid: 'غير مؤدى', markPaid: 'تعليم كمؤدى', history: 'السجل',
    generateReport: 'إنشاء PDF', download: 'تحميل', print: 'طباعة', whatsapp: 'واتساب',
    totalBeneficiaries: 'مجموع المستفيدين', totalConsumption: 'مجموع الاستهلاك', delays: 'التأخرات', anomalies: 'الشذوذ',
    paymentDelays: 'المتأخرون عن الأداء', abnormal: 'استهلاك غير عادي', light: 'فاتح', dark: 'داكن', language: 'اللغة',
    pin: 'الرمز السري', changePin: 'تغيير الرمز', logout: 'خروج', routeName: 'اسم المسار', saveRoute: 'حفظ المسار',
    clearRoute: 'مسح', routes: 'المسارات المحفوظة', selectClient: 'اختر مستفيدا', saved: 'تم الحفظ',
    reportMessage: 'Bonjour, voici votre relevé de consommation d’eau.', receiptMessage: 'Paiement reçu. Merci ! Voici votre reçu.',
  }
};

const months = ['Janvier','Fevrier','Mars','Avril','Mai','Juin','Juillet','Aout','Septembre','Octobre','Novembre','Decembre'];
const state = {
  authenticated: sessionStorage.getItem('auth') === '1',
  settings: { theme: 'light', language: 'fr' },
  page: 'home',
  beneficiaries: [],
  selected: null,
  modal: null,
  toast: '',
  routePoints: [],
};

function t(key) {
  return (i18n[state.settings.language] || i18n.fr)[key] || key;
}

function h(strings, ...values) {
  return strings.reduce((acc, part, i) => acc + part + (values[i] ?? ''), '');
}

async function init() {
  state.settings = await api.get('/api/settings');
  applyPrefs();
  render();
}

function applyPrefs() {
  document.body.classList.toggle('dark', state.settings.theme === 'dark');
  document.body.classList.toggle('rtl', state.settings.language === 'ar');
  document.documentElement.lang = state.settings.language;
  document.documentElement.dir = state.settings.language === 'ar' ? 'rtl' : 'ltr';
}

function render() {
  const app = document.querySelector('#app');
  if (!state.authenticated) {
    app.innerHTML = securityView();
    bindSecurity();
    return;
  }
  app.innerHTML = state.page === 'home' ? homeView() : pageShell();
  bindCommon();
  if (state.page === 'settings') bindSettings();
  if (state.page === 'beneficiaries') loadBeneficiaries();
  if (state.page === 'reports') reportsPage();
  if (state.page === 'payments') paymentsPage();
  if (state.page === 'dashboard') dashboardPage();
  if (state.page === 'map') mapPage();
  if (state.modal) bindModal();
}

function securityView() {
  return h`<main class="security">
    <section class="security-card" id="securityCard">
      <div class="lock">${icons.lock}</div>
      <h1>${t('secure')}</h1>
      <p>${t('secureHint')}</p>
      <div class="pin-row">${[0,1,2,3].map(i => `<input class="pin-box" inputmode="numeric" maxlength="1" data-pin="${i}" type="password">`).join('')}</div>
      <button class="primary-btn" id="unlock">${icons.lock}${t('secure')}</button>
      <div class="error" id="pinError"></div>
    </section>
  </main>`;
}

function bindSecurity() {
  const boxes = [...document.querySelectorAll('.pin-box')];
  boxes[0].focus();
  boxes.forEach((box, idx) => {
    box.addEventListener('input', () => {
      box.value = box.value.replace(/\D/g, '').slice(0, 1);
      if (box.value && boxes[idx + 1]) boxes[idx + 1].focus();
      if (boxes.every(b => b.value)) unlock();
    });
    box.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !box.value && boxes[idx - 1]) boxes[idx - 1].focus();
    });
  });
  document.querySelector('#unlock').onclick = unlock;
}

async function unlock() {
  const pin = [...document.querySelectorAll('.pin-box')].map(b => b.value).join('');
  const res = await api.post('/api/auth', { pin });
  if (res.ok) {
    sessionStorage.setItem('auth', '1');
    state.authenticated = true;
    render();
  } else {
    const card = document.querySelector('#securityCard');
    document.querySelector('#pinError').textContent = t('wrongPin');
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
  }
}

function homeView() {
  const pages = [
    ['beneficiaries', 'users'], ['payments', 'pay'], ['reports', 'report'],
    ['dashboard', 'dash'], ['map', 'map'], ['settings', 'settings']
  ];
  return h`<main class="shell home">
    <div class="home-grid">
      ${pages.map(([page, icon]) => `<button class="home-btn" data-page="${page}"><span class="icon">${icons[icon]}</span><strong>${t(page)}</strong></button>`).join('')}
    </div>
  </main>`;
}

function pageShell() {
  if (state.page === 'settings') return settingsView();
  return h`<main class="shell">
    <header class="topbar">
      <div class="title-block"><h1>${t(state.page)}</h1><span>BD EAU 2026</span></div>
      <div class="actions">
        <button class="ghost-btn" data-page="home">${icons.menu}${t('menu')}</button>
        <button class="icon-btn" title="${t('settings')}" data-page="settings">${icons.settings}</button>
      </div>
    </header>
    <section id="pageContent"></section>
    ${modalView()}
    ${toastView()}
  </main>`;
}

function bindCommon() {
  document.querySelectorAll('[data-page]').forEach(btn => {
    btn.onclick = () => {
      state.page = btn.dataset.page;
      state.modal = null;
      render();
    };
  });
}

async function loadBeneficiaries() {
  if (state.page !== 'beneficiaries') return;
  const q = document.querySelector('#search')?.value || '';
  const field = document.querySelector('#filter')?.value || 'all';
  state.beneficiaries = await api.get(`/api/beneficiaries?q=${encodeURIComponent(q)}&field=${encodeURIComponent(field)}`);
  document.querySelector('#pageContent').innerHTML = beneficiariesView();
  bindBeneficiaries();
}

function beneficiariesView() {
  return h`<div class="panel">
    <div class="toolbar">
      <div class="field"><label>${t('search')}</label><input id="search" placeholder="${t('search')}"></div>
      <div class="field"><label>${t('filter')}</label><select id="filter">
        <option value="all">${t('all')}</option><option value="name_fr">${t('nameFr')}</option><option value="name_ar">${t('nameAr')}</option><option value="meter_no">${t('meter')}</option><option value="phone_number">${t('phone')}</option>
      </select></div>
      <button class="primary-btn" id="addBeneficiary">${icons.plus}${t('add')}</button>
    </div>
    <div class="table-wrap"><table><thead><tr><th>${t('no')}</th><th>${t('nameFr')}</th><th>${t('nameAr')}</th><th>${t('meter')}</th><th>${t('phone')}</th><th>${t('actions')}</th></tr></thead><tbody>
    ${state.beneficiaries.map(b => `<tr><td>${b.source_no ?? b.id}</td><td>${b.name_fr}</td><td>${b.name_ar}</td><td>${b.meter_no}</td><td>${b.phone_number}</td><td><div class="row-actions"><button class="icon-btn" title="${t('edit')}" data-edit="${b.id}">${icons.edit}</button><button class="icon-btn" title="${t('delete')}" data-delete="${b.id}">${icons.trash}</button></div></td></tr>`).join('')}
    </tbody></table></div>
  </div>`;
}

function bindBeneficiaries() {
  document.querySelector('#search').oninput = debounce(loadBeneficiaries, 250);
  document.querySelector('#filter').onchange = loadBeneficiaries;
  document.querySelector('#addBeneficiary').onclick = () => openBeneficiaryModal();
  document.querySelectorAll('[data-edit]').forEach(btn => btn.onclick = () => openBeneficiaryModal(state.beneficiaries.find(b => b.id == btn.dataset.edit)));
  document.querySelectorAll('[data-delete]').forEach(btn => btn.onclick = async () => {
    if (!confirm(`${t('delete')} ?`)) return;
    await api.del(`/api/beneficiaries/${btn.dataset.delete}`);
    toast(t('saved'));
    loadBeneficiaries();
  });
}

function openBeneficiaryModal(b = {}) {
  state.modal = h`<div class="modal-backdrop"><form class="modal" id="beneficiaryForm">
    <div class="modal-head"><h2>${b.id ? t('edit') : t('add')}</h2><button type="button" class="icon-btn" data-close>${icons.menu}</button></div>
    <div class="grid-2">
      <div class="field"><label>${t('no')}</label><input name="source_no" value="${b.source_no ?? ''}"></div>
      <div class="field"><label>${t('meter')}</label><input name="meter_no" required value="${b.meter_no ?? ''}"></div>
      <div class="field"><label>${t('nameFr')}</label><input name="name_fr" required value="${b.name_fr ?? ''}"></div>
      <div class="field"><label>${t('nameAr')}</label><input name="name_ar" required value="${b.name_ar ?? ''}"></div>
      <div class="field"><label>${t('phone')}</label><input name="phone_number" required value="${b.phone_number ?? '0000000000'}"></div>
    </div>
    <div class="actions" style="margin-top:18px"><button class="primary-btn">${t('save')}</button><button type="button" class="ghost-btn" data-close>${t('close')}</button></div>
  </form></div>`;
  render();
  document.querySelector('#beneficiaryForm').onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    if (b.id) await api.put(`/api/beneficiaries/${b.id}`, data);
    else await api.post('/api/beneficiaries', data);
    state.modal = null;
    toast(t('saved'));
    render();
  };
}

function bindModal() {
  document.querySelectorAll('[data-close]').forEach(btn => btn.onclick = () => { state.modal = null; render(); });
}

function modalView() {
  return state.modal || '';
}

function toastView() {
  return state.toast ? `<div class="toast">${state.toast}</div>` : '';
}

function toast(text) {
  state.toast = text;
  render();
  setTimeout(() => { state.toast = ''; render(); }, 1800);
}

async function reportsPage() {
  const content = document.querySelector('#pageContent');
  const beneficiaries = await api.get('/api/beneficiaries');
  content.innerHTML = h`<div class="split">
    <section class="panel">
      <div class="grid-2">
        <div class="field"><label>${t('selectClient')}</label><select id="reportBeneficiary">${beneficiaries.map(b => `<option value="${b.id}">${b.name_fr} - ${b.meter_no}</option>`).join('')}</select></div>
        <div class="field"><label>${t('month')}</label><select id="reportMonth">${months.map((m,i) => `<option value="${i+1}">${m}</option>`).join('')}</select></div>
        <div class="field"><label>${t('previousIndex')}</label><input id="previousIndex" readonly></div>
        <div class="field"><label>${t('currentIndex')}</label><input id="currentIndex" type="number" step="0.01"></div>
      </div>
      <div class="summary" style="margin-top:16px"><span>${t('consumption')}</span><strong id="consumptionValue">0</strong><span>${t('amount')}: <b id="amountValue">0</b></span></div>
      <div class="actions" style="margin-top:16px"><button class="primary-btn" id="saveReading">${t('save')}</button><button class="ghost-btn" id="resetReading">${t('reset')}</button><button class="ghost-btn" id="pdfReport">${icons.print}${t('print')}</button><button class="ghost-btn" id="downloadReport">${icons.download}${t('download')}</button><button class="ghost-btn" id="whReport">${icons.send}${t('whatsapp')}</button></div>
    </section>
    <section class="panel"><h2>${t('history')}</h2><div id="readingHistory"></div></section>
  </div>`;
  bindReports(beneficiaries);
}

function calcConsumption() {
  const p = parseFloat(document.querySelector('#previousIndex')?.value || 0);
  const c = parseFloat(document.querySelector('#currentIndex')?.value || 0);
  const val = ((c - p) * 5 + 10);
  document.querySelector('#consumptionValue').textContent = Number.isFinite(val) ? val.toFixed(2) : '0';
  document.querySelector('#amountValue').textContent = Number.isFinite(val) ? val.toFixed(2) : '0';
  return val;
}

async function bindReports(beneficiaries) {
  const refresh = async () => {
    const id = document.querySelector('#reportBeneficiary').value;
    const month = document.querySelector('#reportMonth').value;
    const data = await api.get(`/api/readings?beneficiary_id=${id}&month=${month}`);
    document.querySelector('#previousIndex').value = data.previous_index;
    document.querySelector('#readingHistory').innerHTML = historyTable(data.history);
    calcConsumption();
  };
  document.querySelector('#reportBeneficiary').onchange = refresh;
  document.querySelector('#reportMonth').onchange = refresh;
  document.querySelector('#currentIndex').oninput = calcConsumption;
  document.querySelector('#resetReading').onclick = () => { document.querySelector('#currentIndex').value = ''; calcConsumption(); };
  document.querySelector('#saveReading').onclick = async () => {
    await api.post('/api/readings', { beneficiary_id: document.querySelector('#reportBeneficiary').value, month: document.querySelector('#reportMonth').value, current_index: document.querySelector('#currentIndex').value || 0 });
    toast(t('saved'));
    refresh();
  };
  document.querySelector('#pdfReport').onclick = () => printDocument('report', currentBeneficiary(beneficiaries, 'reportBeneficiary'));
  document.querySelector('#downloadReport').onclick = () => downloadPdf('report', currentBeneficiary(beneficiaries, 'reportBeneficiary'));
  document.querySelector('#whReport').onclick = () => openWhatsApp(currentBeneficiary(beneficiaries, 'reportBeneficiary'), t('reportMessage'));
  await refresh();
}

function historyTable(history) {
  return `<div class="table-wrap"><table><thead><tr><th>${t('month')}</th><th>${t('currentIndex')}</th><th>${t('consumption')}</th><th>${t('amount')}</th></tr></thead><tbody>${history.map(r => `<tr><td>${months[r.month-1]} ${r.year}</td><td>${r.current_index}</td><td>${Number(r.consumption).toFixed(2)}</td><td>${Number(r.amount).toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`;
}

function currentBeneficiary(list, selectId) {
  const id = document.querySelector(`#${selectId}`).value;
  return list.find(b => String(b.id) === String(id));
}

async function paymentsPage() {
  const content = document.querySelector('#pageContent');
  const beneficiaries = await api.get('/api/beneficiaries');
  content.innerHTML = h`<section class="panel">
    <div class="toolbar">
      <div class="field"><label>${t('selectClient')}</label><select id="paymentBeneficiary">${beneficiaries.map(b => `<option value="${b.id}">${b.name_fr} - ${b.meter_no}</option>`).join('')}</select></div>
      <span></span><span></span>
    </div>
    <div id="paymentsTable"></div>
  </section>`;
  const refresh = async () => {
    const id = document.querySelector('#paymentBeneficiary').value;
    const rows = await api.get(`/api/payments?beneficiary_id=${id}`);
    document.querySelector('#paymentsTable').innerHTML = `<div class="table-wrap"><table><thead><tr><th>${t('month')}</th><th>${t('amount')}</th><th>${t('status')}</th><th>${t('actions')}</th></tr></thead><tbody>${rows.map(r => `<tr><td>${months[r.month-1]}</td><td>${Number(r.amount || 0).toFixed(2)}</td><td><span class="badge ${r.status === 'paid' ? 'paid' : 'unpaid'}">${t(r.status === 'paid' ? 'paid' : 'unpaid')}</span></td><td><button class="primary-btn" data-paid="${r.month}">${t('markPaid')}</button></td></tr>`).join('')}</tbody></table></div>`;
    document.querySelectorAll('[data-paid]').forEach(btn => btn.onclick = async () => {
      const row = rows.find(item => String(item.month) === String(btn.dataset.paid)) || {};
      await api.post('/api/payments/mark-paid', { beneficiary_id: id, month: btn.dataset.paid });
      const b = currentBeneficiary(beneficiaries, 'paymentBeneficiary');
      printDocument('receipt', b, btn.dataset.paid, { amount: row.amount || 0, consumption: row.amount || 0, current_index: row.current_index || '', previous_index: row.previous_index || '' });
      downloadPdf('receipt', b, btn.dataset.paid, { amount: row.amount || 0, consumption: row.amount || 0, current_index: row.current_index || '', previous_index: row.previous_index || '' });
      openWhatsApp(b, t('receiptMessage'));
      refresh();
    });
  };
  document.querySelector('#paymentBeneficiary').onchange = refresh;
  refresh();
}

async function dashboardPage() {
  const content = document.querySelector('#pageContent');
  const d = await api.get('/api/dashboard');
  content.innerHTML = h`<section class="kpis">
    <button class="kpi"><span>${t('totalBeneficiaries')}</span><div class="value">${d.totalBeneficiaries}</div></button>
    <button class="kpi"><span>${t('totalConsumption')}</span><div class="value">${Number(d.totalConsumption).toFixed(0)}</div></button>
    <button class="kpi" id="showDelays"><span>${t('delays')}</span><div class="value">${d.delays}</div></button>
    <button class="kpi" id="showAnomalies"><span>${t('anomalies')}</span><div class="value">${d.anomalies}</div></button>
  </section><section class="panel" style="margin-top:16px" id="dashboardDetails"></section>`;
  document.querySelector('#showDelays').onclick = async () => {
    const rows = await api.get('/api/dashboard/delays');
    document.querySelector('#dashboardDetails').innerHTML = detailTable(t('paymentDelays'), rows);
  };
  document.querySelector('#showAnomalies').onclick = async () => {
    const rows = await api.get('/api/dashboard/anomalies');
    document.querySelector('#dashboardDetails').innerHTML = detailTable(t('abnormal'), rows);
  };
}

function detailTable(title, rows) {
  return `<h2>${title}</h2><div class="table-wrap"><table><thead><tr><th>${t('nameFr')}</th><th>${t('nameAr')}</th><th>${t('meter')}</th><th>${t('month')}</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.name_fr}</td><td>${r.name_ar}</td><td>${r.meter_no}</td><td>${r.month || ''}</td></tr>`).join('')}</tbody></table></div>`;
}

async function mapPage() {
  const content = document.querySelector('#pageContent');
  const routes = await api.get('/api/routes');
  content.innerHTML = h`<div class="split">
    <section class="panel">
      <div class="actions" style="margin-bottom:12px"><input id="routeName" class="field-input" placeholder="${t('routeName')}"><button class="primary-btn" id="saveRoute">${t('saveRoute')}</button><button class="ghost-btn" id="clearRoute">${t('clearRoute')}</button></div>
      <div class="map-canvas" id="mapCanvas"></div>
    </section>
    <section class="panel"><h2>${t('routes')}</h2><div class="table-wrap"><table><thead><tr><th>${t('routeName')}</th><th>Km</th><th>${t('actions')}</th></tr></thead><tbody>${routes.map(r => `<tr><td>${r.name}</td><td>${Number(r.distance_km).toFixed(2)}</td><td><button class="icon-btn" data-route-delete="${r.id}">${icons.trash}</button></td></tr>`).join('')}</tbody></table></div></section>
  </div>`;
  bindMap();
}

function bindMap() {
  const canvas = document.querySelector('#mapCanvas');
  const draw = () => {
    canvas.innerHTML = '';
    state.routePoints.forEach((p, i) => {
      const point = document.createElement('span');
      point.className = 'map-point';
      point.style.left = `${p.x}%`;
      point.style.top = `${p.y}%`;
      canvas.appendChild(point);
      if (i > 0) {
        const a = state.routePoints[i - 1];
        const b = p;
        const dx = (b.x - a.x) * canvas.clientWidth / 100;
        const dy = (b.y - a.y) * canvas.clientHeight / 100;
        const line = document.createElement('span');
        line.className = 'route-line';
        line.style.left = `${a.x}%`;
        line.style.top = `${a.y}%`;
        line.style.width = `${Math.hypot(dx, dy)}px`;
        line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
        canvas.appendChild(line);
      }
    });
  };
  canvas.onclick = e => {
    const rect = canvas.getBoundingClientRect();
    state.routePoints.push({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
    draw();
  };
  document.querySelector('#clearRoute').onclick = () => { state.routePoints = []; draw(); };
  document.querySelector('#saveRoute').onclick = async () => {
    await api.post('/api/routes', { name: document.querySelector('#routeName').value || t('routeName'), points: state.routePoints, distance_km: routeDistance() });
    state.routePoints = [];
    toast(t('saved'));
    render();
  };
  document.querySelectorAll('[data-route-delete]').forEach(btn => btn.onclick = async () => { if (!confirm(`${t('delete')} ?`)) return; await api.del(`/api/routes/${btn.dataset.routeDelete}`); render(); });
  draw();
}

function routeDistance() {
  let d = 0;
  for (let i = 1; i < state.routePoints.length; i++) {
    const a = state.routePoints[i - 1], b = state.routePoints[i];
    d += Math.hypot(b.x - a.x, b.y - a.y) * 0.12;
  }
  return d;
}

function settingsView() {
  return h`<main class="shell">
    <header class="topbar"><div class="title-block"><h1>${t('settings')}</h1><span>BD EAU</span></div><button class="ghost-btn" data-page="home">${icons.menu}${t('menu')}</button></header>
    <section class="panel">
      <div class="grid-3">
        <div class="field"><label>${t('language')}</label><select id="language"><option value="fr">Francais</option><option value="ar">العربية</option></select></div>
        <div class="field"><label>Theme</label><select id="theme"><option value="light">${t('light')}</option><option value="dark">${t('dark')}</option></select></div>
        <form class="field" id="pinForm"><label>${t('pin')}</label><input id="newPin" maxlength="4" inputmode="numeric" placeholder="0000"><button class="primary-btn">${t('changePin')}</button></form>
      </div>
      <div class="actions" style="margin-top:20px"><button class="danger-btn" id="logout">${t('logout')}</button></div>
    </section>
    ${toastView()}
  </main>`;
}

function bindSettings() {
  const language = document.querySelector('#language');
  const theme = document.querySelector('#theme');
  if (language) language.value = state.settings.language;
  if (theme) theme.value = state.settings.theme;
}

document.addEventListener('change', async e => {
  if (e.target.id === 'language' || e.target.id === 'theme') {
    state.settings[e.target.id] = e.target.value;
    await api.post('/api/settings', { [e.target.id]: e.target.value });
    applyPrefs();
    render();
  }
});

document.addEventListener('submit', async e => {
  if (e.target.id === 'pinForm') {
    e.preventDefault();
    const pin = document.querySelector('#newPin').value.replace(/\D/g, '').slice(0,4);
    if (pin.length === 4) {
      state.settings = await api.post('/api/settings', { pin });
      toast(t('saved'));
    }
  }
});

document.addEventListener('click', e => {
  if (e.target.closest('#logout')) {
    sessionStorage.removeItem('auth');
    state.authenticated = false;
    state.page = 'home';
    render();
  }
});

function printDocument(type, beneficiary, forcedMonth, override = {}) {
  const html = documentHtml(type, beneficiary, forcedMonth, override);
  const win = window.open('', '_blank');
  win.document.write(html.replace('</body>', '<script>window.print()</script></body>'));
  win.document.close();
}

async function downloadPdf(type, beneficiary, forcedMonth, override = {}) {
  const payload = documentPayload(type, beneficiary, forcedMonth, override);
  const res = await fetch('/api/document/pdf', { method: 'POST', headers: jsonHeaders(), body: JSON.stringify(payload) });
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${type}-${beneficiary?.meter_no || 'client'}-2026.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function documentPayload(type, beneficiary, forcedMonth, override = {}) {
  const month = forcedMonth ? months[forcedMonth - 1] : months[(document.querySelector('#reportMonth')?.value || 1) - 1];
  const previous = override.previous_index ?? document.querySelector('#previousIndex')?.value ?? '';
  const current = override.current_index ?? document.querySelector('#currentIndex')?.value ?? '';
  const amount = override.amount ?? document.querySelector('#amountValue')?.textContent ?? '';
  const cons = override.consumption ?? document.querySelector('#consumptionValue')?.textContent ?? amount;
  return { type, beneficiary, month_label: month, previous_index: previous, current_index: current, consumption: cons, amount };
}

function documentHtml(type, beneficiary, forcedMonth, override = {}) {
  const payload = documentPayload(type, beneficiary, forcedMonth, override);
  const title = type === 'receipt' ? 'Recu de paiement' : 'Releve de consommation';
  return `<!doctype html><html><head><title>${title}</title><style>body{font-family:Segoe UI,Arial;padding:40px;color:#102532} .doc{border:1px solid #d5e7ef;border-radius:18px;padding:28px} h1{color:#0077b6}.row{display:flex;justify-content:space-between;border-bottom:1px solid #e5eef3;padding:12px 0}.total{font-size:28px;font-weight:800;color:#0077b6}</style></head><body><div class="doc"><h1>${title}</h1><div class="row"><b>Beneficiaire</b><span>${payload.beneficiary?.name_fr || ''}</span></div><div class="row"><b>الاسم</b><span>${payload.beneficiary?.name_ar || ''}</span></div><div class="row"><b>Compteur</b><span>${payload.beneficiary?.meter_no || ''}</span></div><div class="row"><b>Mois</b><span>${payload.month_label} 2026</span></div><div class="row"><b>Index precedent</b><span>${payload.previous_index}</span></div><div class="row"><b>Index actuel</b><span>${payload.current_index}</span></div><div class="row"><b>Consommation</b><span>${payload.consumption}</span></div><p class="total">Montant: ${payload.amount}</p></div></body></html>`;
}

function openWhatsApp(beneficiary, message) {
  const phone = (beneficiary?.phone_number || '0000000000').replace(/\D/g, '');
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

function debounce(fn, wait) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), wait);
  };
}

document.addEventListener('DOMContentLoaded', init);
