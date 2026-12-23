const BUILTIN_FLOORPLAN_RULES = [
  { matrixType: 'TYPE A', minLvl: 3, maxLvl: 12, fileId: '1riw91_lZkVNj-vX46Jk-Zn38uX4X3s0x' },
  { matrixType: 'TYPE B', minLvl: 3, maxLvl: 20, fileId: '16ptUNiRPSLKs8l7cTI0T3g3xOjsCWGes' },
  { matrixType: 'TYPE C', minLvl: 3, maxLvl: 3, fileId: '1zB79PkFNEwn4fHf1S7clORhfCx_Zjz0H' },
  { matrixType: 'TYPE C', minLvl: 4, maxLvl: 4, fileId: '1SfiAvy3HXjyz_rXys6yIpjceVpoyEmBH' },
  { matrixType: 'TYPE C', minLvl: 5, maxLvl: 7, fileId: '19rGQNOeOEdU9F_hDT9wcl9aBABhTYIuh' },
  { matrixType: 'TYPE C', minLvl: 8, maxLvl: 20, fileId: '1fDkB8gl6g7YmQNg10VBwIOMRRHENS7Q1' },
  { matrixType: 'TYPE D', minLvl: 3, maxLvl: 3, fileId: '1HRnxIdTTTz6Q9nGfcCUsI1J2MbKNHUJY' },
  { matrixType: 'TYPE D', minLvl: 4, maxLvl: 4, fileId: '12_zgvSTbM0ABQZQNTSRfCDkAyngLFQI5' },
  { matrixType: 'TYPE D', minLvl: 5, maxLvl: 7, fileId: '15nwkFmSTlsqG2YHxKLsWBIVs7SPMrbd5' },
  { matrixType: 'TYPE D', minLvl: 8, maxLvl: 20, fileId: '1N0kJyfeoSZXWsSDTGp0RmTJXsXVWGmPo' },
  { matrixType: 'TYPE E', minLvl: 3, maxLvl: 3, fileId: '16V3cCf4QPikPaNcFhkz0Usq4kacyrp_6' },
  { matrixType: 'TYPE E', minLvl: 4, maxLvl: 4, fileId: '1mZrEIJnsfyBPCtheCoP-5ykzfn2FRH6F' },
  { matrixType: 'TYPE E', minLvl: 5, maxLvl: 20, fileId: '1AbK_GHoUki7GbIhX84wMCCNGixUEJH3E' },
  { matrixType: 'TYPE F', minLvl: 3, maxLvl: 3, fileId: '1z6rCQG4zkISB5CXRt7ix9aNbX6S9O7uF' },
  { matrixType: 'TYPE F', minLvl: 4, maxLvl: 4, fileId: '18FzwPRQioC3M6IXrZOoNGz0zG8j9Doj4' },
  { matrixType: 'TYPE F', minLvl: 5, maxLvl: 23, fileId: '1Xc1t_jW4mmZHWwG0sk6GLdWqjInnRJ8z' },
  { matrixType: 'TYPE G', minLvl: 3, maxLvl: 3, fileId: '1RI2QKePF5UQF0ZozhbmJpOXO7SOxCAbL' },
  { matrixType: 'TYPE G', minLvl: 4, maxLvl: 4, fileId: '14BrCKqU2gb6YXEDe2WTb1_H3TCAiQF5i' },
  { matrixType: 'TYPE G', minLvl: 5, maxLvl: 15, fileId: '1EHR2I97wfE97Dq3tNLjNjjHci6GgAisO' },
  { matrixType: 'TYPE G', minLvl: 16, maxLvl: 29, fileId: '1ciD1sYExPuJC4jNCOJgMNBYYRnT43tdy' },
  { matrixType: 'TYPE H', minLvl: 3, maxLvl: 3, fileId: '1zQ3mSDmniOAMfJiegrbU6r275aKyr88y' },
  { matrixType: 'TYPE H', minLvl: 4, maxLvl: 4, fileId: '1m-OMvm4OguLSo7fEO8m433YaHKfiry8z' },
  { matrixType: 'TYPE H', minLvl: 5, maxLvl: 15, fileId: '1CnYtRw-e1mMATOY4t-DKvXjO1zQu0FiU' },
  { matrixType: 'TYPE H', minLvl: 16, maxLvl: 28, fileId: '1lDOh91M_-9xW9S6YVozLpf_ZEiWQvh4A' },
  { matrixType: 'TYPE I', minLvl: 3, maxLvl: 3, fileId: '1368eCVLPJehBebJZNfXCpzZ2wlLovUga' },
  { matrixType: 'TYPE I', minLvl: 4, maxLvl: 4, fileId: '18bwaIuO5ZOqBy2NeIi8yqDxCJ8hppC2N' },
  { matrixType: 'TYPE I', minLvl: 5, maxLvl: 15, fileId: '1umGAd0LuCV58-u__vkLeTGDHetjDEhrz' },
  { matrixType: 'TYPE J', minLvl: 3, maxLvl: 3, fileId: '1ZfMZ1TnI0MKU93Dq3F26rjv-jsWA6ddV' },
  { matrixType: 'TYPE J', minLvl: 4, maxLvl: 4, fileId: '1A7bgKFetLsvhhyRNwb7pyZXChMLv8Hmq' },
  { matrixType: 'TYPE J', minLvl: 5, maxLvl: 15, fileId: '1HA6F2eB7_o4JLvvqPmrqPzs8f46D2WGM' },
  { matrixType: 'TYPE K', minLvl: 3, maxLvl: 3, fileId: '1azv1bk1ZBLWOKV7-AwpeXMDRSn5_3V_s' },
  { matrixType: 'TYPE K', minLvl: 4, maxLvl: 4, fileId: '1-px6uWFk5FJp3tMFmvcBoATAZaFW95ER' },
  { matrixType: 'TYPE K', minLvl: 5, maxLvl: 15, fileId: '1gjlqomp1BNVYKzb5qli77vtyouHx5OpJ' },
  { matrixType: 'TYPE L', minLvl: 3, maxLvl: 12, fileId: '1vT9tvecLi41rjcKx7p4n6JWNa1jF3D0i' },
  { matrixType: 'TYPE M', minLvl: 13, maxLvl: 23, fileId: '1MXw0N_LO_KEwtVQ5x036c3Qrqi-NdfIV' },
  { matrixType: 'TYPE O', minLvl: 17, maxLvl: 23, fileId: '16MXwTIo7--Rvvf4uXo-gVlt_R9qYXxJK' }
];

function buildUnitChecklistItems(u) {
  const scheme = String(u.colourScheme || 'CLASICO').toUpperCase();
  const schemeLabel = scheme === 'TERRACOTTA' ? 'TERRACOTTA' : 'CLASICO';
  const items = [{ key: 'baseSpec', label: schemeLabel, isCurtain: false }];
  if (isYes(u.tapware))  items.push({ key: 'tapware',  label: 'Tapware (bronze)', isCurtain: false });
  if (isYes(u.tiling))   items.push({ key: 'tiling',   label: 'Tiling (full height)', isCurtain: false });
  if (isYes(u.miele))    items.push({ key: 'miele',    label: 'Miele Appliances', isCurtain: false });
  if (isYes(u.pendant1)) items.push({ key: 'pendant1', label: 'Pendant Light x 1', isCurtain: false });
  if (isYes(u.pendant2)) items.push({ key: 'pendant2', label: 'Pendant Light x 2', isCurtain: false });
  if (isYes(u.laundry))  items.push({ key: 'laundry',  label: 'Laundry Joinery', isCurtain: false });
  if (isYes(u.robe))     items.push({ key: 'robe',     label: 'Robe Joinery', isCurtain: false });

  const wf = String(u.wineFridge || '').trim();
  if (wf && !/^n(o|\/a)?$/i.test(wf) && wf !== '0') {
    items.push({ key: 'wineFridge', label: /^\d+$/.test(wf) ? `Wine Fridge (${wf} Bottles)` : 'Wine Fridge', isCurtain: false });
  }
  const fp = String(u.fpFridge || '').trim();
  if (fp && !/^n(o|\/a)?$/i.test(fp) && fp !== '0') {
    items.push({ key: 'fpFridge', label: 'F&P Integrated Fridge', isCurtain: false });
  }
  if (hasUnitVariation(u)) items.push({ key: 'variation', label: 'Variations Confirmed', isCurtain: false });
  if (hasUnitCurtains(u)) {
    items.push({ key: 'curtains', label: 'Curtains Installed', isCurtain: true });
  }
  return items;
}

function getChecklistPayloadMeta(unit) {
  const items = buildUnitChecklistItems(unit);
  const requiredKeys = items.map(it => it.key);
  const itemLabels = {};
  items.forEach(it => { itemLabels[it.key] = it.label; });
  return { items, requiredKeys, itemLabels };
}

function recomputeLocalUnitState(lot) {
  const unit = findUnitByLot(lot);
  if (!unit) return;
  const { requiredKeys, itemLabels } = getChecklistPayloadMeta(unit);
  const checklist = STATE.adminChecks[String(lot)] || {};
  const failedBullets = [];
  let anyChecked = false;
  Object.keys(checklist).forEach(k => {
    if (k === 'curtains') return;
    const val = String(checklist[k] || '').toUpperCase();
    if (val === 'Y' || val === 'N') anyChecked = true;
    if (val === 'N') failedBullets.push('• [Not Compliant] ' + (itemLabels[k] || k));
  });
  const nonCurtainReq = requiredKeys.filter(k => k !== 'curtains');
  let allRequiredYes = nonCurtainReq.length > 0;
  nonCurtainReq.forEach(k => { if (String(checklist[k] || '').toUpperCase() !== 'Y') allRequiredYes = false; });
  const defBullets = getOpenDefects(lot).map(d => {
    const prefix = d.trade && d.trade !== 'Admin Inspection' ? (`[${d.trade}${d.location ? ' - ' + d.location : ''}] `) : '';
    return '• ' + prefix + String(d.note || '').trim();
  });
  const combined = failedBullets.concat(defBullets);
  unit.notesRequired = combined.join('\n');
  if (combined.length > 0) unit.compliance = 'N';
  else if (allRequiredYes || (nonCurtainReq.length === 0 && anyChecked)) unit.compliance = 'Y';
  else unit.compliance = '';
}

function toggleAdminSummaryDrawer() {
  if (!isAdminUser()) return;
  const drawer = document.getElementById('adminSummaryDrawer');
  drawer.classList.toggle('hidden');
  if (!drawer.classList.contains('hidden')) renderAdminSummaryAnalytics();
}

function renderAdminSummaryAnalytics() {
  const total = STATE.units.length || 1;
  let sold = 0, comp = 0, defs = 0, pending = 0, clasico = 0, terracotta = 0, cieloScheme = 0, upg = 0, cieloPkg = 0, varCnt = 0, curtainsCnt = 0, wineCnt = 0, fpCnt = 0, totalRevenue = 0, openDefectItems = 0, rectifiedItems = 0;
  const tradeCounts = {};

  STATE.units.forEach(u => {
    if (isUnitSold(u)) sold++;
    const st = getUnitComplianceState(u);
    if (st === 'COMPLIANT') comp++; else if (st === 'DEFECTS') defs++; else pending++;
    const sch = String(u.colourScheme || 'CLASICO').toUpperCase();
    if (sch === 'TERRACOTTA') terracotta++; else if (sch === 'CIELO') cieloScheme++; else clasico++;
    if (hasUnitUpgrade(u)) upg++; if (hasUnitCielo(u)) cieloPkg++; if (hasUnitVariation(u)) varCnt++; if (hasUnitCurtains(u)) curtainsCnt++;
    if (u.wineFridge) wineCnt++; if (u.fpFridge) fpCnt++;
    if (u.purchasePriceNum && Number(u.purchasePriceNum) > 0) totalRevenue += Number(u.purchasePriceNum);
    (STATE.defectsByLot[String(u.lot)] || []).forEach(d => {
      if (isDefectClosed(d)) rectifiedItems++;
      else { openDefectItems++; const tr = d.trade || 'Other'; tradeCounts[tr] = (tradeCounts[tr] || 0) + 1; }
    });
  });

  const sixthKpi = totalRevenue > 0
    ? `<div class="kpi-box"><div class="k">Sold Contract Value</div><div class="v">$${(totalRevenue / 1e6).toFixed(1)}M</div></div>`
    : `<div class="kpi-box"><div class="k">Bookings Synced</div><div class="v">${STATE.bookings.length}</div></div>`;

  document.getElementById('summaryKpis').innerHTML = `
    <div class="kpi-box"><div class="k">Sold / Total Units</div><div class="v">${sold} / ${STATE.units.length}</div></div>
    <div class="kpi-box"><div class="k">Compliant (Y)</div><div class="v" style="color:var(--sold-fg);">${comp}</div></div>
    <div class="kpi-box"><div class="k">Deficiencies (N)</div><div class="v" style="color:var(--unsold-fg);">${defs}</div></div>
    <div class="kpi-box"><div class="k">Not Yet Inspected</div><div class="v" style="color:var(--murcia-muted);">${pending}</div></div>
    <div class="kpi-box"><div class="k">Open / Rectified</div><div class="v" style="color:var(--murcia-terracotta);">${openDefectItems} <span style="font-size:14px;color:var(--sold-fg);">/ ${rectifiedItems}</span></div></div>
    ${sixthKpi}
  `;

  const mkBar = (label, count, denom, cls) => {
    const pct = denom > 0 ? Math.round((count / denom) * 100) : 0;
    return `<div class="bar-row"><div class="bar-label"><span>${escapeHtml(label)}</span><span>${count} (${pct}%)</span></div><div class="bar-track"><div class="bar-fill ${cls || ''}" style="width:${pct}%;"></div></div></div>`;
  };

  let html = '<div class="summary-sec-title">QA &amp; Contract Compliance</div>';
  html += mkBar('Contract Compliant (Y)', comp, total, '') + mkBar('Deficiencies (N)', defs, total, 'terracotta') + mkBar('Not Yet Inspected', pending, total, 'gold');
  html += '<div class="summary-sec-title">Schemes &amp; Inclusions</div>';
  html += mkBar('Clasico', clasico, total, 'gold') + mkBar('Terracotta', terracotta, total, 'terracotta') + mkBar('Cielo', cieloScheme, total, 'blue');
  html += mkBar('Upgrade Packages', upg, total, '') + mkBar('Contract Variations', varCnt, total, 'gold') + mkBar('Curtains (Separate)', curtainsCnt, total, 'plum');
  document.getElementById('summaryBars').innerHTML = html;

  const noteEl = document.getElementById('summarySheetChartsNote');
  if (STATE.summaryCharts && STATE.summaryCharts.length) {
    noteEl.textContent = 'Synced Summary Data Tables views: ' + STATE.summaryCharts.join(' • ');
    noteEl.classList.remove('hidden');
  } else noteEl.classList.add('hidden');
}

function openAdminUnit(lot) {
  const unit = findUnitByLot(lot);
  if (!unit) {
    showToast('Could not locate Unit ' + String(lot || '').trim());
    return;
  }
  STATE.currentUnit = unit;
  STATE.pinMode = false;
  updatePinModeUI();
  const picker = document.getElementById('adminLotPicker');
  if (picker) picker.value = String(unit.lot ?? '').trim();
  if (STATE.activePage === 'admin') {
    renderAdminUnit(unit);
    window.scrollTo(0, 0);
  } else {
    switchPage('admin');
  }
}

function renderAdminUnit(unit) {
  document.getElementById('adminEmptyState').classList.add('hidden');
  document.getElementById('adminUnitContent').classList.remove('hidden');
  const lot = String(unit.lot);
  const soldMeta = getSoldBadgeMeta(unit);
  const defCnt = getBuilderDeficiencyCount(unit);

  document.getElementById('aUnitNum').textContent = lot;
  document.getElementById('aUnitType').textContent = `Level ${unit.level} • ${unit.type || ''}${unit.builderTypeRef ? ' (' + unit.builderTypeRef + ')' : ''}`;
  document.getElementById('aUnitConfig').textContent = formatConfig(unit);
  const statusBadge = document.getElementById('aStatusBadge');
  statusBadge.textContent = soldMeta.text; statusBadge.className = 'badge ' + soldMeta.cls;
  const defChip = document.getElementById('aDefCountChip');
  defChip.textContent = `${defCnt} ${defCnt === 1 ? 'Deficiency' : 'Deficiencies'}`;
  defChip.className = 'def-count-chip' + (defCnt === 0 ? ' zero' : '');

  const purpRaw = String(unit.purpose || '').trim().toUpperCase();
  const purpText = purpRaw === 'PERS' ? 'Personal' : (purpRaw === 'INV' ? 'Investment' : (purpRaw === 'UKN' ? 'Unknown' : (unit.purpose || '-')));
  document.getElementById('aPurpose').textContent = purpText;
  document.getElementById('aPrice').textContent = formatUnitPrice(unit);
  document.getElementById('aExchange').textContent = unit.exchangeDate || '-';

  const compVal = String(unit.compliance || '').trim().toUpperCase();
  const compEl = document.getElementById('aComplianceVal');
  compEl.textContent = compVal === 'Y' ? 'CONFIRMED' : (compVal === 'N' ? 'DEFICIENT' : 'Not Inspected');
  compEl.style.color = compVal === 'Y' ? 'var(--sold-fg)' : (compVal === 'N' ? 'var(--unsold-fg)' : 'var(--murcia-muted)');

  document.getElementById('aLastDate').textContent = unit.lastInspectionDate || 'Not inspected';
  document.getElementById('aLastBy').textContent = unit.lastInspectedBy || '-';
  document.getElementById('aAgent').textContent = unit.salesAgent || 'Unassigned';

  const compDate = String(unit.completedAt || unit.completedDateTime || '').trim();
  const bookDate = String(unit.bookingDateTime || unit.bookingSlot || '').trim();
  document.getElementById('aBookingVal').textContent = compDate ? `COMP ${compDate}` : (bookDate || 'Not Booked');

  const mgrVal = String(unit.presettlementManager || unit.manager || '').trim();
  document.getElementById('aManagerVal').textContent = mgrVal || 'Not Assisgned';

  const valComp = String(unit.valuationCompleted || unit.valuationComp || '').trim();
  const valBook = String(unit.valuationDate || unit.valuationBooking || '').trim();
  document.getElementById('aValuationVal').textContent = valComp ? `COMP ${valComp}` : (valBook || 'Not Booked');

  const pWrap = document.getElementById('aPurchasersWrap');
  const purchasers = unit.purchasers || [];
  pWrap.innerHTML = purchasers.length === 0
    ? '<div style="font-size:12px;color:var(--murcia-muted);margin-top:8px;">No purchaser recorded for this unit.</div>'
    : purchasers.map((p, i) => {
        const telClean = String(p.phone || '').replace(/[^\d+]/g, '');
        const emailClean = String(p.email || '').trim();
        return `<div class="purchaser-card"><div style="flex:1;min-width:160px;"><div class="p-name">${escapeHtml(p.name || ('Purchaser ' + (i + 1)))}</div>${emailClean ? `<div class="p-email"><a class="purchaser-email-link" href="mailto:${encodeURIComponent(emailClean)}">${escapeHtml(emailClean)}</a></div>` : ''}</div>${telClean ? `<a class="btn-call" href="tel:${telClean}">${escapeHtml(p.phone)}</a>` : ''}</div>`;
      }).join('');

  const solLine = document.getElementById('aSolicitorLine');
  if (unit.solicitor && unit.solicitor !== 'Restricted') { solLine.innerHTML = `<strong>Solicitor:</strong> ${escapeHtml(unit.solicitor)}`; solLine.classList.remove('hidden'); }
  else solLine.classList.add('hidden');

  const effectivePlanLink = resolveEffectivePlanUrl(unit);
  const btnPlan = document.getElementById('aBtnFloorPlan');
  if (effectivePlanLink) { btnPlan.href = effectivePlanLink; btnPlan.classList.remove('hidden'); } else btnPlan.classList.add('hidden');

  const scheme = String(unit.colourScheme || 'CLASICO').toUpperCase();
  document.getElementById('aSchemeBox').textContent = scheme;
  document.getElementById('aSchemeBox').className = 'visual-pill-box ' + (scheme === 'TERRACOTTA' ? 'vp-terracotta' : (scheme === 'CIELO' ? 'vp-cielo' : 'vp-clasico'));
  const upgBox = document.getElementById('aUpgradeBox');
  if (hasUnitCielo(unit)) { upgBox.textContent = 'CIELO'; upgBox.className = 'visual-pill-box vp-cielo'; }
  else if (hasUnitUpgrade(unit)) { upgBox.textContent = 'UPGRADE'; upgBox.className = 'visual-pill-box vp-upgrade'; }
  else { upgBox.textContent = 'STANDARD'; upgBox.className = 'visual-pill-box vp-standard'; }

  renderAdminChecklist(unit);

  const combinedLines = [];
  const varRaw = String(unit.variations || '').trim();
  const notesRaw = String(unit.contractNotes || '').trim();
  if (varRaw) varRaw.split(/\r?\n|\||•/).map(s => s.replace(/^[\s\-*]+/, '').trim()).filter(Boolean).forEach(l => combinedLines.push(l));
  if (notesRaw && notesRaw !== varRaw) notesRaw.split(/\r?\n|•/).map(s => s.replace(/^[\s\-*]+/, '').trim()).filter(Boolean).forEach(l => { if (!combinedLines.includes(l)) combinedLines.push(l); });
  document.getElementById('aContractNotesBody').innerHTML = combinedLines.length === 0
    ? '<div style="font-size:12.5px;color:var(--murcia-muted);">Nil contract variations recorded.</div>'
    : '<ul>' + combinedLines.map(l => `<li>${escapeHtml(l)}</li>`).join('') + '</ul>';

  document.getElementById('aFreeNotesInput').value = '';
  updateRequiredNotesMirror(unit.notesRequired);
  loadUnitFloorPlan(effectivePlanLink, unit.lot, unit.type);
  resetPlanView();
  renderUnitDefects();
}

function renderAdminChecklist(unit) {
  const lot = String(unit.lot);
  const items = buildUnitChecklistItems(unit);
  if (!STATE.adminChecks[lot]) STATE.adminChecks[lot] = {};
  const lotState = STATE.adminChecks[lot];
  document.getElementById('aChecklistContainer').innerHTML = items.map(it => {
    const st = String(lotState[it.key] || '').toUpperCase();
    const rowCls = [it.isCurtain ? 'is-curtain-row' : '', st === 'Y' ? 'state-yes' : (st === 'N' ? 'state-no' : '')].filter(Boolean).join(' ');
    return `<div class="admin-chk-item ${rowCls}" id="chkRow_${it.key}"><div class="chk-label">${escapeHtml(it.label)}${it.sub ? `<span class="chk-sub">${escapeHtml(it.sub)}</span>` : ''}</div><div class="yn-toggle"><button type="button" class="${st === 'Y' ? 'sel-yes' : ''}" onclick="setChecklistAnswer('${it.key}','Y')">YES</button><button type="button" class="${st === 'N' ? 'sel-no' : ''}" onclick="setChecklistAnswer('${it.key}','N')">NO</button></div></div>`;
  }).join('');
}

function setChecklistAnswer(itemKey, val) {
  if (!STATE.currentUnit) return;
  const lot = String(STATE.currentUnit.lot);
  if (!STATE.adminChecks[lot]) STATE.adminChecks[lot] = {};
  STATE.adminChecks[lot][itemKey] = (STATE.adminChecks[lot][itemKey] === val) ? '' : val;
  renderAdminChecklist(STATE.currentUnit);
}

async function saveAdminChecklist() {
  if (!STATE.currentUnit) return;
  const unit = STATE.currentUnit;
  const lot = String(unit.lot);
  const adminNotesText = document.getElementById('aFreeNotesInput').value.trim();
  const { requiredKeys, itemLabels } = getChecklistPayloadMeta(unit);
  const btn = document.getElementById('btnSaveChecklist');
  btn.disabled = true; btn.textContent = 'Saving to Master Sheet...';

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'saveAdminChecklist', email: STATE.user.email, lot, checklist: STATE.adminChecks[lot] || {}, requiredKeys, itemLabels, adminNotesText })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Save failed');

    if (data.result && Array.isArray(data.result.createdDefects) && data.result.createdDefects.length > 0) {
      if (!STATE.defectsByLot[lot]) STATE.defectsByLot[lot] = [];
      STATE.defectsByLot[lot].push(...data.result.createdDefects);
      document.getElementById('aFreeNotesInput').value = '';
    }
    applyComplianceSyncToUnit(lot, data.result);
    renderUnitDefects();
    showToast(data.result.compliance === 'Y' ? `Unit ${lot} verified & marked CONTRACT COMPLIANT (Y)!` : `Saved for Unit ${lot}.`);
  } catch (err) {
    alert('Error saving inspection check: ' + err.message);
  } finally {
    btn.disabled = false; btn.textContent = 'Save Inspection Check';
  }
}

function applyComplianceSyncToUnit(lot, syncRes) {
  const unit = findUnitByLot(lot);
  if (!unit || !syncRes) return;
  if (syncRes.compliance !== undefined) unit.compliance = syncRes.compliance;
  if (syncRes.lastInspectionDate) unit.lastInspectionDate = syncRes.lastInspectionDate;
  if (syncRes.lastInspectedBy) unit.lastInspectedBy = syncRes.lastInspectedBy;
  if (syncRes.notesRequired !== undefined) unit.notesRequired = syncRes.notesRequired;
  if (syncRes.checklist) STATE.adminChecks[lot] = normalizeAdminChecksMap({ [lot]: { checklist: syncRes.checklist } })[lot] || STATE.adminChecks[lot];

  if (STATE.currentUnit && String(STATE.currentUnit.lot) === String(lot)) {
    const compVal = String(unit.compliance || '').trim().toUpperCase();
    const compEl = document.getElementById('aComplianceVal');
    compEl.textContent = compVal === 'Y' ? 'Y — Compliant' : (compVal === 'N' ? 'N — Deficiencies' : 'Blank — Not Inspected');
    compEl.style.color = compVal === 'Y' ? 'var(--sold-fg)' : (compVal === 'N' ? 'var(--unsold-fg)' : 'var(--murcia-muted)');
    document.getElementById('aLastDate').textContent = unit.lastInspectionDate || 'Not inspected';
    document.getElementById('aLastBy').textContent = unit.lastInspectedBy || '-';
    const defCnt = getBuilderDeficiencyCount(unit);
    const defChip = document.getElementById('aDefCountChip');
    defChip.textContent = `${defCnt} ${defCnt === 1 ? 'Deficiency' : 'Deficiencies'}`;
    defChip.className = 'def-count-chip' + (defCnt === 0 ? ' zero' : '');
    updateRequiredNotesMirror(unit.notesRequired);
  }
}

function updateRequiredNotesMirror(txt) {
  const box = document.getElementById('aRequiredNotesBox');
  const clean = String(txt || '').trim();
  if (clean) { box.innerHTML = '<strong>Required Work / Follow-Up Notes:</strong>\n' + escapeHtml(clean); box.classList.remove('hidden'); }
  else box.classList.add('hidden');
}

function resolveEffectivePlanUrl(unit) {
  const raw = String(unit.floorPlanUrl || unit.floorPlan || '').trim();
  if (/^https?:\/\//i.test(raw)) return raw;
  const mType = String(unit.type || '').trim().toUpperCase();
  const lvl = levelSortKey(unit.level);
  const hit = BUILTIN_FLOORPLAN_RULES.find(r => r.matrixType === mType && lvl >= r.minLvl && lvl <= r.maxLvl);
  return hit ? `https://drive.google.com/file/d/${hit.fileId}/view` : '';
}

function buildFallbackPlanSvg(lot, unitType) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#FCF9F7"/><rect x="60" y="60" width="680" height="480" fill="none" stroke="#00645F" stroke-width="4"/><text x="400" y="290" font-family="Georgia, serif" font-size="26" font-weight="bold" fill="#00645F" text-anchor="middle">Apartment ${lot} &bull; ${unitType}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function loadUnitFloorPlan(rawUrl, lot, unitType) {
  const imgEl = document.getElementById('planImage');
  const loader = document.getElementById('planLoading');
  imgEl.onerror = null; imgEl.onload = null;
  if (!rawUrl) { loader.classList.add('hidden'); imgEl.src = buildFallbackPlanSvg(lot, unitType); return; }
  const driveMatch = rawUrl.match(/\/d\/([a-zA-Z0-9_-]+)/) || rawUrl.match(/id=([a-zA-Z0-9_-]+)/);
  if (!driveMatch) { loader.classList.remove('hidden'); imgEl.onload = () => loader.classList.add('hidden'); imgEl.onerror = () => { loader.classList.add('hidden'); imgEl.src = buildFallbackPlanSvg(lot, unitType); }; imgEl.src = rawUrl; return; }
  const fileId = driveMatch[1];
  loader.classList.remove('hidden');
  imgEl.onload = () => loader.classList.add('hidden');
  imgEl.onerror = () => { imgEl.onerror = () => { imgEl.onerror = null; loader.classList.add('hidden'); imgEl.src = buildFallbackPlanSvg(lot, unitType); }; imgEl.src = `https://lh3.googleusercontent.com/d/${fileId}=w1800`; };
  imgEl.src = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1800`;
}

function zoomPlan(delta) { STATE.planScale = Math.min(4, Math.max(1, STATE.planScale + delta)); if (STATE.planScale === 1) { STATE.planX = 0; STATE.planY = 0; } applyPlanTransform(); }
function resetPlanView() { STATE.planScale = 1; STATE.planX = 0; STATE.planY = 0; applyPlanTransform(); }
function applyPlanTransform() { document.getElementById('planStage').style.transform = `translate(${STATE.planX}px, ${STATE.planY}px) scale(${STATE.planScale})`; }
function togglePinMode() { STATE.pinMode = !STATE.pinMode; updatePinModeUI(); }
function updatePinModeUI() {
  const vp = document.getElementById('planViewport'); const btn = document.getElementById('btnTogglePinMode');
  if (!vp || !btn) return;
  vp.classList.toggle('pin-mode', STATE.pinMode);
  btn.textContent = STATE.pinMode ? 'Tap Plan...' : '+ Drop Pin';
}

function initPlanGestures() {
  const vp = document.getElementById('planViewport');
  const pointers = new Map();
  let startX = 0, startY = 0, moved = false, wasMultiTouch = false, startPinchDist = 0, startPinchScale = 1;
  const getDist = () => { const pts = Array.from(pointers.values()); return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y); };

  vp.addEventListener('pointerdown', (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { moved = false; wasMultiTouch = false; startX = e.clientX - STATE.planX; startY = e.clientY - STATE.planY; }
    else if (pointers.size === 2) { wasMultiTouch = true; moved = true; startPinchDist = getDist(); startPinchScale = STATE.planScale; }
  });
  vp.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2 && startPinchDist > 0) { STATE.planScale = Math.min(4, Math.max(1, startPinchScale * (getDist() / startPinchDist))); if (STATE.planScale === 1) { STATE.planX = 0; STATE.planY = 0; } applyPlanTransform(); return; }
    if (pointers.size === 1 && !wasMultiTouch) {
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx - STATE.planX) > 5 || Math.abs(dy - STATE.planY) > 5) moved = true;
      if (STATE.planScale > 1 && !STATE.pinMode) { STATE.planX = dx; STATE.planY = dy; applyPlanTransform(); }
    }
  });
  const endPointer = (e) => {
    const wasSingleTap = pointers.size === 1 && !wasMultiTouch && !moved;
    pointers.delete(e.pointerId);
    if (wasSingleTap && STATE.pinMode && e.type === 'pointerup') {
      const rect = document.getElementById('planStage').getBoundingClientRect();
      const xPct = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100)).toFixed(1);
      const yPct = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100)).toFixed(1);
      openDefectModal(xPct, yPct);
    }
  };
  vp.addEventListener('pointerup', endPointer); vp.addEventListener('pointercancel', endPointer);
}

function renderUnitDefects() {
  if (!STATE.currentUnit) return;
  const lot = String(STATE.currentUnit.lot);
  const defects = STATE.defectsByLot[lot] || [];
  document.getElementById('defectCount').textContent = getOpenDefects(lot).length;
  document.getElementById('pinsLayer').innerHTML = defects.map((d, idx) => {
    const hasCoords = d.planX !== '' && d.planX !== null && d.planX !== undefined && d.planY !== '' && d.planY !== null && d.planY !== undefined;
    if (!hasCoords) return '';
    return `<div class="plan-pin ${isDefectClosed(d) ? 'cleared' : ''}" style="left:${d.planX}%;top:${d.planY}%;"><span>${idx + 1}</span></div>`;
  }).join('');

  const listEl = document.getElementById('defectListContainer');
  if (defects.length === 0) { listEl.innerHTML = '<p style="font-size:13px;color:var(--murcia-muted);margin:0;">No inspection notes or defects recorded for this unit.</p>'; return; }
  listEl.innerHTML = defects.map((d, idx) => {
    const closed = isDefectClosed(d);
    const rectStamp = d.rectifiedDate || d.clearedDate || '';
    return `
      <div class="defect-row ${closed ? 'is-cleared' : ''}">
        <div class="defect-num ${closed ? 'cleared' : ''}">${idx + 1}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--murcia-green);">${escapeHtml(d.trade || 'Inspection')}${d.location ? ' &bull; ' + escapeHtml(d.location) : ''}</div>
            <span class="badge ${closed ? 'badge-sold' : 'badge-unsold'}">${closed ? 'RECTIFIED' : 'OPEN'}</span>
          </div>
          <div style="font-size:13.5px;margin-top:3px;word-break:break-word;">${escapeHtml(d.note)}</div>
          <div style="font-size:11px;color:var(--murcia-muted);margin-top:3px;">Logged: ${escapeHtml(d.dateLogged || '-')}${d.loggedBy ? ' by ' + escapeHtml(d.loggedBy) : ''}</div>
          ${closed && (d.clearedBy || rectStamp) ? `<div style="font-size:11px;color:var(--sold-fg);font-weight:600;margin-top:2px;">Rectified${d.clearedBy ? ' by ' + escapeHtml(d.clearedBy) : ''}${rectStamp ? ' (' + escapeHtml(rectStamp) + ')' : ''}</div>` : ''}
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap;">
            <div>${d.photoUrl ? `<a href="${escapeHtml(d.photoUrl)}" target="_blank" rel="noopener" style="font-size:12px;color:var(--murcia-terracotta);font-weight:600;text-decoration:none;">View Photo &rarr;</a>` : ''}</div>
            ${isAdminUser() ? (closed ? `<button class="btn btn-sm btn-secondary" onclick="toggleDefectStatus('${escapeHtml(d.defectId)}','Open')">Reopen</button>` : `<button class="btn btn-sm btn-success" onclick="toggleDefectStatus('${escapeHtml(d.defectId)}','Rectified')">Mark Rectified</button>`) : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

async function toggleDefectStatus(defectId, newStatus) {
  if (!STATE.currentUnit) return;
  const unit = STATE.currentUnit;
  const lot = String(unit.lot);
  if (!confirm(newStatus === 'Rectified' ? 'Confirm this item has been reinspected and rectified?' : 'Reopen this item for rectification follow-up?')) return;
  const { requiredKeys, itemLabels } = getChecklistPayloadMeta(unit);

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'updateDefectStatus', email: STATE.user.email, defectId, lot, status: newStatus, requiredKeys, itemLabels })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Status update failed');
    const resObj = data.result || {};
    const item = (STATE.defectsByLot[lot] || []).find(x => x.defectId === defectId);
    if (item) { item.status = resObj.status || newStatus; item.rectifiedDate = resObj.rectifiedDate || ''; item.clearedBy = resObj.clearedBy || ''; }
    applyComplianceSyncToUnit(lot, { compliance: resObj.compliance, notesRequired: resObj.notesRequired });
    renderUnitDefects();
    showToast(newStatus === 'Rectified' ? 'Marked RECTIFIED & compliance updated.' : 'Item reopened.');
  } catch (err) {
    alert('Error updating defect status: ' + err.message);
  }
}
