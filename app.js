const API_URL = 'https://script.google.com/macros/s/AKfycbxwGALuyeu7lkBk2MWH7olrnpCDQ6cPXMM0m-3rbhnig-FNmEh9Ny05HIK6AgFyObCK/exec';

const LEGACY_CHECKLIST_KEY_MAP = {
  M: 'tapware', N: 'tiling', O: 'miele', P: 'pendant1', Q: 'pendant2',
  R: 'laundry', S: 'robe', T: 'wineFridge', U: 'fpFridge', V: 'variation', W: 'curtains'
};

let STATE = {
  user: null,
  activePage: 'lots',
  units: [],
  defectsByLot: {},
  adminChecks: {},
  bookings: [],
  summaryCharts: [],
  trades: ['Tiling', 'Plumbing', 'Electrical', 'Paint', 'Flooring', 'Caulking', 'Joinery', 'Carpentry/Drywalls'],
  bookingLink: 'https://calendar.app.google/TqgH1XL6NdbiNP6L8',
  selectedLevel: null,
  levelCategory: 'ALL',
  stackReverse: false,
  currentUnit: null,
  inspectUnit: null,
  pinMode: false,
  pendingPin: null,
  selectedTrade: 'Paint',
  pendingPhotoBase64: '',
  planScale: 1,
  planX: 0,
  planY: 0,
  sigHasInk: false
};

window.addEventListener('DOMContentLoaded', () => {
  registerServiceWorkerAndUpdates();
  const savedEmail = localStorage.getItem('murcia_staff_email');
  if (savedEmail) {
    document.getElementById('loginEmail').value = savedEmail;
    handleLogin();
  }
  if (typeof initPlanGestures === 'function') initPlanGestures();
  if (typeof initSignaturePad === 'function') initSignaturePad();
});

function registerServiceWorkerAndUpdates() {
  if (!('serviceWorker' in navigator)) return;
  let refreshing = false;
  const hadControllerAtBoot = Boolean(navigator.serviceWorker.controller);

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadControllerAtBoot || refreshing) return;
    refreshing = true;
    showToast('Updating Murcia app to latest version...', 1800);
    setTimeout(() => window.location.reload(), 350);
  });

  navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
    .then((reg) => {
      syncVersionBadge(reg.active || navigator.serviceWorker.controller);
      if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            newWorker.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      });
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
    })
    .catch(() => {});
}

function syncVersionBadge(worker) {
  if (!worker) return;
  try {
    const chan = new MessageChannel();
    chan.port1.onmessage = (e) => {
      if (e.data && e.data.version) {
        const el = document.getElementById('appVersionBadge');
        if (el) el.innerHTML = '&bull; ' + escapeHtml(e.data.version);
      }
    };
    worker.postMessage({ type: 'GET_VERSION' }, [chan.port2]);
  } catch (e) {}
}

function isYes(v) {
  if (v === true || v === 1) return true;
  const s = String(v || '').trim().toLowerCase();
  return s === 'yes' || s === 'y' || s === 'true' || s === '1';
}

function isAdminUser() {
  if (!STATE.user) return false;
  return String(STATE.user.role || '').toLowerCase() === 'admin' || isYes(STATE.user.menuAdmin);
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}

function showToast(msg, duration = 3200) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.add('hidden'), duration);
}

function normalizeAdminChecksMap(rawMap) {
  const cleanMap = {};
  if (!rawMap || typeof rawMap !== 'object') return cleanMap;
  Object.keys(rawMap).forEach(lotKey => {
    const entry = rawMap[lotKey];
    const src = (entry && entry.checklist && typeof entry.checklist === 'object')
      ? entry.checklist : (entry && typeof entry === 'object' ? entry : {});
    const norm = {};
    Object.keys(src).forEach(k => {
      const mappedKey = LEGACY_CHECKLIST_KEY_MAP[k] || k;
      const val = String(src[k] || '').trim().toUpperCase();
      const yn = (val === 'Y' || val === 'YES') ? 'Y' : ((val === 'N' || val === 'NO') ? 'N' : '');
      if (yn && !norm[mappedKey]) norm[mappedKey] = yn;
    });
    cleanMap[String(lotKey).trim()] = norm;
  });
  return cleanMap;
}

async function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const errEl = document.getElementById('loginError');
  const btn = document.getElementById('btnLogin');
  if (!email) return;

  errEl.classList.add('hidden');
  btn.disabled = true;
  btn.textContent = 'Verifying Access...';

  try {
    const res = await fetch(`${API_URL}?action=init&email=${encodeURIComponent(email)}`);
    const data = await res.json();
    if (!data.ok) {
      errEl.textContent = data.error || 'Access denied.';
      errEl.classList.remove('hidden');
      return;
    }

    localStorage.setItem('murcia_staff_email', email);
    STATE.user = data.user;
    STATE.units = (data.units || []).map(u => {
      const bookingSlot = String(u.bookingDateTime || u.bookingSlot || '').trim();
      const completedAt = String(u.completedDateTime || u.completedAt || '').trim();
      const manager = String(u.presettlementManager || u.manager || '').trim();
      const valuationDate = String(u.valuationDate || u.valuationBooking || '').trim();
      const valuationComp = String(u.valuationCompleted || u.valuationComp || '').trim();
      return Object.assign({}, u, {
        bookingSlot,
        completedAt,
        manager,
        valuationDate,
        valuationComp
      });
    });
    STATE.defectsByLot = data.defectsByLot || {};
    STATE.adminChecks = normalizeAdminChecksMap(data.adminChecksByLot || data.adminChecks);
    STATE.bookings = data.bookings || [];
    STATE.summaryCharts = data.summaryCharts || [];
    if (data.trades && data.trades.length) STATE.trades = data.trades;
    if (data.bookingLink) STATE.bookingLink = data.bookingLink;

    document.getElementById('headerSub').textContent = `${STATE.user.name} • ${STATE.user.org} (${STATE.user.role})`;
    document.getElementById('bookingLinkDisplay').textContent = STATE.bookingLink;
    document.getElementById('btnOpenBookingPage').href = STATE.bookingLink;
    document.getElementById('viewLogin').classList.add('hidden');
    document.getElementById('btnLogout').classList.remove('hidden');
    document.getElementById('appMenuBar').classList.remove('hidden');

    const allowLots = isAdminUser() || isYes(STATE.user.menuLots ?? STATE.user.menuUnit ?? 'Yes');
    const allowBook = isAdminUser() || isYes(STATE.user.menuBook);
    const allowInspect = isAdminUser() || isYes(STATE.user.menuInspect ?? STATE.user.menuDefect ?? 'Yes');

    document.getElementById('navLots').disabled = !allowLots;
    document.getElementById('navAdmin').disabled = !isAdminUser();
    document.getElementById('navBook').disabled = !allowBook;
    document.getElementById('navInspect').disabled = !allowInspect;

    populateUnitPickers();
    switchPage('lots');
  } catch (e) {
    errEl.textContent = 'Network error connecting to Murcia server: ' + e.message;
    errEl.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Sign In';
  }
}

function logout() {
  localStorage.removeItem('murcia_staff_email');
  location.reload();
}

function switchPage(page) {
  if (page === 'admin' && !isAdminUser()) {
    showToast('ADMIN page is restricted to Admin staff.');
    return;
  }
  STATE.activePage = page;
  ['pageLots', 'pageAdmin', 'pageBook', 'pageInspect'].forEach(id => document.getElementById(id).classList.add('hidden'));
  ['navLots', 'navAdmin', 'navBook', 'navInspect'].forEach(id => document.getElementById(id).classList.remove('active'));

  if (page === 'lots') {
    document.getElementById('pageLots').classList.remove('hidden');
    document.getElementById('navLots').classList.add('active');
    renderLotsPage();
  } else if (page === 'admin') {
    document.getElementById('pageAdmin').classList.remove('hidden');
    document.getElementById('navAdmin').classList.add('active');
    if (STATE.currentUnit) renderAdminUnit(STATE.currentUnit);
  } else if (page === 'book') {
    document.getElementById('pageBook').classList.remove('hidden');
    document.getElementById('navBook').classList.add('active');
    renderBookingsPage();
  } else if (page === 'inspect') {
    document.getElementById('pageInspect').classList.remove('hidden');
    document.getElementById('navInspect').classList.add('active');
    if (STATE.inspectUnit) renderInspectUnit(STATE.inspectUnit);
  }
  window.scrollTo(0, 0);
}

function copyBookingLink() {
  navigator.clipboard.writeText(STATE.bookingLink);
  showToast('Booking link copied!');
}

function isUnitSold(u) {
  if (typeof u.isSold === 'boolean') return u.isSold;
  const s = String(u.saleStatus || u.soldStatus || '').trim().toUpperCase();
  return s.startsWith('SOLD') || s.includes('EXCHANGE');
}

function getSoldBadgeMeta(u) {
  const raw = String(u.saleStatus || u.soldStatus || '').trim().toUpperCase();
  if (!isUnitSold(u) && (!raw || raw === 'UNSOLD' || raw === 'FOR SALE')) return { text: 'UNSOLD', cls: 'badge-unsold' };
  if (raw.includes('CONDITIONAL') || raw.includes('PARTIAL') || raw.includes('HOLD')) return { text: 'SOLD', cls: 'badge-cond' };
  return { text: 'SOLD', cls: 'badge-sold' };
}

function hasUnitUpgrade(u) { return isYes(u.upgrade); }
function hasUnitCielo(u) { return isYes(u.cielo) || String(u.colourScheme || '').toUpperCase() === 'CIELO'; }
function hasUnitVariation(u) {
  if (typeof u.hasVariation === 'boolean') return u.hasVariation;
  return isYes(u.variationYN) || Boolean(String(u.variations || '').trim());
}
function hasUnitCurtains(u) { return isYes(u.curtains); }

function formatConfig(u) {
  const parts = [];
  if (u.bedrooms !== '' && u.bedrooms !== null && u.bedrooms !== undefined) parts.push(`${u.bedrooms} Bed`);
  if (u.bathrooms !== '' && u.bathrooms !== null && u.bathrooms !== undefined) parts.push(`${u.bathrooms} Bath`);
  if (isYes(u.mpr) || String(u.mpr || '').toUpperCase() === 'MPR') parts.push('MPR');
  if (u.cars !== '' && u.cars !== null && u.cars !== undefined) parts.push(`${u.cars} Car`);
  return parts.join(', ');
}

function getSchemeBadgeClass(schemeRaw) {
  const s = String(schemeRaw || '').toUpperCase();
  if (s === 'TERRACOTTA') return 'badge-terracotta';
  if (s === 'CIELO') return 'badge-cielo';
  return 'badge-clasico';
}

function formatUnitPrice(u) {
  if (u.purchasePriceFormatted !== undefined && u.purchasePriceFormatted !== '') return u.purchasePriceFormatted;
  if (u.purchasePriceNum && Number(u.purchasePriceNum) > 0) return '$' + Number(u.purchasePriceNum).toLocaleString('en-AU');
  if (u.purchasePrice !== undefined && u.purchasePrice !== '') {
    const cleaned = String(u.purchasePrice).replace(/[^0-9.-]/g, '');
    return cleaned && !isNaN(Number(cleaned)) ? ('$' + Number(cleaned).toLocaleString('en-AU')) : String(u.purchasePrice);
  }
  return '-';
}

function isDefectClosed(d) {
  const st = String((d && d.status) || 'Open').trim().toLowerCase();
  return st === 'rectified' || st === 'closed' || st === 'cleared';
}

function getOpenDefects(lot) {
  return (STATE.defectsByLot[String(lot)] || []).filter(d => !isDefectClosed(d));
}

function getFailedNonCurtainChecklistCount(lot) {
  const checks = STATE.adminChecks[String(lot)] || {};
  let cnt = 0;
  Object.keys(checks).forEach(k => {
    if (k !== 'curtains' && String(checks[k] || '').toUpperCase() === 'N') cnt++;
  });
  return cnt;
}

function getBuilderDeficiencyCount(u) {
  return getOpenDefects(u.lot).length + getFailedNonCurtainChecklistCount(u.lot);
}

function getUnitComplianceState(u) {
  const comp = String(u.compliance || '').trim().toUpperCase();
  const openDefs = getBuilderDeficiencyCount(u);
  const hasNotes = Boolean(String(u.notesRequired || '').trim());
  if (openDefs > 0 || hasNotes || comp === 'N') return 'DEFECTS';
  if (comp === 'Y') return 'COMPLIANT';
  return 'UNINSPECTED';
}

function findUnitByLot(lotRaw) {
  const target = String(lotRaw ?? '').trim();
  if (!target) return null;
  return STATE.units.find(u => String(u.lot ?? '').trim() === target)
      || STATE.units.find(u => String(u.lot ?? '').trim().toLowerCase() === target.toLowerCase())
      || null;
}

function populateUnitPickers() {
  const optsHtml = STATE.units.map(u => {
    const lotVal = String(u.lot ?? '').trim();
    const s = isUnitSold(u) ? 'SOLD' : 'UNSOLD';
    return `<option value="${escapeHtml(lotVal)}">Unit ${escapeHtml(lotVal)} — Lvl ${escapeHtml(u.level)} ${escapeHtml(u.type)} (${s})</option>`;
  }).join('');
  const lotsPicker = document.getElementById('lotsQuickUnitPicker');
  if (lotsPicker) lotsPicker.innerHTML = '<option value="">Quick jump to individual unit...</option>' + optsHtml;
  const adminPicker = document.getElementById('adminLotPicker');
  if (adminPicker) adminPicker.innerHTML = '<option value="">Select a unit to inspect...</option>' + optsHtml;
  const inspectPicker = document.getElementById('inspectLotPicker');
  if (inspectPicker) inspectPicker.innerHTML = '<option value="">Select apartment for pre-settlement walkthrough...</option>' + optsHtml;
}

function openDefectModal(xPct, yPct) {
  const hasCoords = xPct !== '' && xPct !== undefined && yPct !== '' && yPct !== undefined;
  STATE.pendingPin = hasCoords ? { x: xPct, y: yPct } : { x: '', y: '' };
  STATE.pendingPhotoBase64 = '';
  STATE.pinMode = false;
  if (typeof updatePinModeUI === 'function') updatePinModeUI();

  document.getElementById('modalPinLabel').textContent = hasCoords ? `Pin (${xPct}%, ${yPct}%)` : 'Walkthrough Item';
  document.getElementById('btnSaveDefect').textContent = hasCoords ? 'Save Note & Pin to Plan' : 'Save Walkthrough Item';
  document.getElementById('defectLocation').value = '';
  document.getElementById('defectNote').value = '';
  document.getElementById('defectPhotoInput').value = '';
  document.getElementById('photoPreview').classList.add('hidden');
  renderTradeButtons();
  document.getElementById('defectModal').classList.remove('hidden');
}

function closeDefectModal() { document.getElementById('defectModal').classList.add('hidden'); }

function renderTradeButtons() {
  document.getElementById('tradeGrid').innerHTML = STATE.trades.map(t =>
    `<div class="trade-btn ${STATE.selectedTrade === t ? 'active' : ''}" onclick="selectTrade('${escapeHtml(t)}')">${escapeHtml(t)}</div>`
  ).join('');
}
function selectTrade(t) { STATE.selectedTrade = t; renderTradeButtons(); }

function handlePhotoSelected(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, 1280 / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      STATE.pendingPhotoBase64 = canvas.toDataURL('image/jpeg', 0.78);
      const prev = document.getElementById('photoPreview');
      prev.src = STATE.pendingPhotoBase64;
      prev.classList.remove('hidden');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

async function saveDefect() {
  const targetUnit = STATE.activePage === 'inspect' ? STATE.inspectUnit : STATE.currentUnit;
  if (!targetUnit) return;
  const note = document.getElementById('defectNote').value.trim();
  const location = document.getElementById('defectLocation').value.trim();
  if (!note) { alert('Please enter a note describing the item.'); return; }

  const btn = document.getElementById('btnSaveDefect');
  const origText = btn.textContent;
  btn.disabled = true; btn.textContent = 'Saving...';
  const lot = String(targetUnit.lot);
  const pName = targetUnit.purchaserDisplay || (targetUnit.purchasers || []).map(p => p.name).join(' & ');
  const attendeeType = STATE.activePage === 'inspect' ? document.getElementById('iAttendeeType').value : '';

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({
        action: 'addDefect', email: STATE.user.email, lot, level: targetUnit.level,
        unitType: targetUnit.type, purchaserName: pName, trade: STATE.selectedTrade,
        location, note, attendeeType,
        planX: STATE.pendingPin ? STATE.pendingPin.x : '',
        planY: STATE.pendingPin ? STATE.pendingPin.y : '',
        photoBase64: STATE.pendingPhotoBase64
      })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Failed to save note');

    if (!STATE.defectsByLot[lot]) STATE.defectsByLot[lot] = [];
    STATE.defectsByLot[lot].push(data.defect);
    if (typeof recomputeLocalUnitState === 'function') recomputeLocalUnitState(lot);
    if (typeof applyComplianceSyncToUnit === 'function') {
      applyComplianceSyncToUnit(lot, { compliance: targetUnit.compliance, notesRequired: targetUnit.notesRequired });
    }
    closeDefectModal();
    if (STATE.activePage === 'inspect' && typeof renderInspectDefectsPreview === 'function') renderInspectDefectsPreview();
    else if (typeof renderUnitDefects === 'function') renderUnitDefects();
    showToast('Item logged & added to Required Work.');
  } catch (err) {
    alert('Error saving note: ' + err.message);
  } finally {
    btn.disabled = false; btn.textContent = origText;
  }
}
