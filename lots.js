function levelSortKey(lvl) {
  const s = String(lvl ?? '').trim().toUpperCase();
  if (s === '0' || s === 'G' || s === 'GROUND') return 0;
  const n = Number(s.replace(/[^0-9.-]/g, ''));
  return isNaN(n) ? 999 : n;
}

function formatLevelLabel(sortKey, rawLevel) {
  if (sortKey === 0) return 'G';
  if (sortKey < 999) return `Level ${sortKey}`;
  return String(rawLevel || 'Level');
}

function toggleStackDirection() {
  STATE.stackReverse = !STATE.stackReverse;
  renderLotsPage();
}

function handleLotsSearchOrFilter() {
  renderLotsPage();
}

function updateLotsTopStats() {
  let soldCnt = 0, compCnt = 0, openDefTotal = 0, defUnitsCnt = 0, uninspCnt = 0;
  STATE.units.forEach(u => {
    if (isUnitSold(u)) soldCnt++;
    const st = getUnitComplianceState(u);
    if (st === 'COMPLIANT') compCnt++;
    else if (st === 'DEFECTS') defUnitsCnt++;
    else uninspCnt++;
    openDefTotal += getOpenDefects(u.lot).length;
  });
  document.getElementById('statTotal').textContent = STATE.units.length;
  document.getElementById('statSold').textContent = soldCnt;
  document.getElementById('statCompliant').textContent = compCnt;
  document.getElementById('statOpenDef').textContent = openDefTotal;
  document.getElementById('lotsCountsSummary').textContent =
    `${compCnt} Compliant • ${defUnitsCnt} Deficiencies • ${uninspCnt} Not Inspected`;
}

function renderLotsPage() {
  updateLotsTopStats();
  const q = document.getElementById('searchInput').value.trim();
  const globalFilter = document.getElementById('statusFilter').value;
  const hasGlobalOverride = Boolean(q) || globalFilter !== 'ALL';

  const stackEl = document.getElementById('buildingStackContainer');
  const unitsSec = document.getElementById('levelUnitsSection');
  const btnBack = document.getElementById('btnBackToLevels');
  const btnFlip = document.getElementById('btnToggleStackOrder');
  const viewLbl = document.getElementById('lotsViewLabel');
  const breadBar = document.getElementById('levelBreadcrumbBar');
  if (btnFlip) btnFlip.classList.add('hidden');
  if (viewLbl) viewLbl.classList.add('hidden');

  if (STATE.selectedLevel === null && !hasGlobalOverride) {
    stackEl.classList.remove('hidden');
    stackEl.classList.remove('stack-reverse');
    unitsSec.classList.add('hidden');
    btnBack.classList.add('hidden');

    const groups = new Map();
    [
      { sortKey: 0, label: 'G', podiumSub: 'Ground Lobby & Retail' },
      { sortKey: 1, label: 'Level 1', podiumSub: 'Podium Level 1' },
      { sortKey: 2, label: 'Level 2', podiumSub: 'Podium & Resident Amenities' }
    ].forEach(base => groups.set(base.sortKey, { sortKey: base.sortKey, rawLevel: base.label, podiumSub: base.podiumSub, total: 0, ok: 0, bad: 0, none: 0 }));

    STATE.units.forEach(u => {
      const sk = levelSortKey(u.level);
      if (!groups.has(sk)) groups.set(sk, { sortKey: sk, rawLevel: u.level, podiumSub: '', total: 0, ok: 0, bad: 0, none: 0 });
      const g = groups.get(sk);
      g.total++;
      const st = getUnitComplianceState(u);
      if (st === 'COMPLIANT') g.ok++;
      else if (st === 'DEFECTS') g.bad++;
      else g.none++;
    });

    const sorted = Array.from(groups.values()).sort((a, b) => a.sortKey - b.sortKey);
    stackEl.innerHTML = sorted.map(g => {
      const lvlTitle = formatLevelLabel(g.sortKey, g.rawLevel);
      if (g.total === 0) {
        return `<div class="level-tile podium-tier"><div><div class="level-name" style="color:var(--murcia-muted);">${escapeHtml(lvlTitle)}</div><div class="level-total">${escapeHtml(g.podiumSub || 'Non-Residential Level')}</div></div><span class="badge badge-pending">Podium / Base</span></div>`;
      }
      let taperCls = '';
      if (g.sortKey === 29) taperCls = 'tier-taper-5';
      else if (g.sortKey >= 24 && g.sortKey <= 28) taperCls = 'tier-taper-4';
      else if (g.sortKey >= 21 && g.sortKey <= 23) taperCls = 'tier-taper-3';
      else if (g.sortKey >= 16 && g.sortKey <= 20) taperCls = 'tier-taper-2';
      else if (g.sortKey >= 13 && g.sortKey <= 15) taperCls = 'tier-taper-1';

      const shortLvl = g.sortKey === 0 ? 'G' : (g.sortKey === 29 ? 'L29' : lvlTitle);
      return `
        <div class="level-tile ${taperCls}" onclick="openLevelUnits(${g.sortKey}, 'ALL')">
          <div><div class="level-name">${escapeHtml(shortLvl)}</div><div class="level-total">${g.total} ${g.total === 1 ? 'Unit' : 'Units'}</div></div>
          <div class="level-boxes" onclick="event.stopPropagation()">
            <button type="button" class="lvl-box lvl-box-ok" onclick="openLevelUnits(${g.sortKey}, 'COMPLIANT')">${g.ok}</button>
            <button type="button" class="lvl-box lvl-box-bad" onclick="openLevelUnits(${g.sortKey}, 'DEFECTS')">${g.bad}</button>
            <button type="button" class="lvl-box lvl-box-none" onclick="openLevelUnits(${g.sortKey}, 'UNINSPECTED')">${g.none}</button>
          </div>
        </div>
      `;
    }).join('');
  } else {
    stackEl.classList.add('hidden');
    unitsSec.classList.remove('hidden');
    btnBack.classList.remove('hidden');
    btnFlip.classList.add('hidden');

    if (STATE.selectedLevel !== null) {
      const lvlName = formatLevelLabel(STATE.selectedLevel, STATE.selectedLevel);
      document.getElementById('lotsViewLabel').textContent = lvlName;
      document.getElementById('selectedLevelTitle').textContent = lvlName;
      const catMap = { ALL: 'All Units', COMPLIANT: 'Compliant (Y)', DEFECTS: 'Deficiencies (N)', UNINSPECTED: 'Not Inspected' };
      document.getElementById('selectedCategoryLabel').textContent = catMap[STATE.levelCategory] || STATE.levelCategory;
      breadBar.classList.remove('hidden');
    } else {
      document.getElementById('lotsViewLabel').textContent = 'Filtered Building Search';
      breadBar.classList.add('hidden');
    }
    renderUnitList();
  }
}

function returnToBuildingStack() {
  STATE.selectedLevel = null;
  STATE.levelCategory = 'ALL';
  document.getElementById('searchInput').value = '';
  document.getElementById('statusFilter').value = 'ALL';
  renderLotsPage();
}

function openLevelUnits(sortKey, category) {
  STATE.selectedLevel = sortKey;
  STATE.levelCategory = category || 'ALL';
  renderLotsPage();
  window.scrollTo(0, 0);
}

function setLevelCategoryFilter(cat) {
  STATE.levelCategory = cat;
  renderLotsPage();
}

function renderUnitList() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const filter = document.getElementById('statusFilter').value;
  const container = document.getElementById('unitListContainer');

  const filtered = STATE.units.filter(u => {
    if (STATE.selectedLevel !== null && levelSortKey(u.level) !== STATE.selectedLevel) return false;
    const compState = getUnitComplianceState(u);
    if (STATE.selectedLevel !== null && STATE.levelCategory !== 'ALL' && compState !== STATE.levelCategory) return false;

    const lotStr = String(u.lot || '').toLowerCase();
    const typeStr = String(u.type || '').toLowerCase();
    const buyerStr = String(u.purchaserDisplay || (u.purchasers || []).map(p => p.name).join(' ')).toLowerCase();

    if (q && !lotStr.includes(q) && !typeStr.includes(q) && !buyerStr.includes(q)) return false;
    if (filter === 'SOLD' && !isUnitSold(u)) return false;
    if (filter === 'UNSOLD' && isUnitSold(u)) return false;
    if (filter === 'COMPLIANT' && compState !== 'COMPLIANT') return false;
    if (filter === 'DEFECTS' && compState !== 'DEFECTS') return false;
    if (filter === 'UNINSPECTED' && compState !== 'UNINSPECTED') return false;
    if (filter === 'UPGRADE' && !hasUnitUpgrade(u)) return false;
    if (filter === 'CIELO' && !hasUnitCielo(u)) return false;
    if (filter === 'VARIATION' && !hasUnitVariation(u)) return false;
    if (filter === 'CURTAINS' && !hasUnitCurtains(u)) return false;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = '<div class="card"><p style="margin:0;color:var(--murcia-muted);font-size:13px;">No matching units found.</p></div>';
    return;
  }

  const canClick = isAdminUser() || !document.getElementById('navInspect').disabled;
  container.innerHTML = filtered.map(u => {
    const lot = String(u.lot);
    const soldMeta = getSoldBadgeMeta(u);
    const scheme = String(u.colourScheme || 'CLASICO').toUpperCase();
    const compState = getUnitComplianceState(u);
    const tileCls = compState === 'COMPLIANT' ? 'state-compliant' : (compState === 'DEFECTS' ? 'state-defects' : '');
    const compBadgeCls = compState === 'COMPLIANT' ? 'badge-compliant' : (compState === 'DEFECTS' ? 'badge-noncompliant' : 'badge-pending');
    const compBadgeTxt = compState === 'COMPLIANT' ? 'CONTRACT COMPLIANT (Y)' : (compState === 'DEFECTS' ? 'DEFICIENCIES (N)' : 'NOT YET INSPECTED');
    const defCnt = getBuilderDeficiencyCount(u);
    const buyerNames = u.purchaserDisplay || (u.purchasers || []).map(p => p.name).filter(Boolean).join(' & ');

    return `
      <div class="unit-tile ${tileCls} ${canClick ? 'clickable' : ''}" data-lot="${escapeHtml(lot.trim())}" onclick="handleLotTileClick(this.getAttribute('data-lot'))">
        <div class="tile-row-top">
          <div class="tile-unit-id"><span class="tile-unit-num">${escapeHtml(lot)}</span><span class="tile-unit-type">Level ${escapeHtml(u.level)} &bull; ${escapeHtml(u.type)}</span></div>
          <span class="badge ${soldMeta.cls}">${soldMeta.text}</span>
        </div>
        <div class="tile-config">${escapeHtml(formatConfig(u))}</div>
        ${buyerNames ? `<div class="tile-buyer">${escapeHtml(buyerNames)}</div>` : ''}
        <div class="tile-tags">
          <span class="badge ${getSchemeBadgeClass(scheme)}">${escapeHtml(scheme)}</span>
          ${hasUnitUpgrade(u) ? '<span class="badge badge-upgrade">UPGRADE</span>' : ''}
          ${hasUnitCielo(u) ? '<span class="badge badge-cielo-upg">CIELO</span>' : ''}
          ${hasUnitVariation(u) ? '<span class="badge badge-var">VARIATION</span>' : ''}
          ${hasUnitCurtains(u) ? '<span class="badge badge-curtains">CURTAINS</span>' : ''}
        </div>
        <div class="tile-bottom">
          <span class="badge ${compBadgeCls}">${compBadgeTxt}</span>
          <span class="def-count-chip ${defCnt === 0 ? 'zero' : ''}">${defCnt} ${defCnt === 1 ? 'Deficiency' : 'Deficiencies'}</span>
        </div>
      </div>
    `;
  }).join('');
}

function handleLotTileClick(lot) {
  const cleanLot = String(lot ?? '').trim();
  if (!cleanLot) return;
  if (isAdminUser() && typeof openAdminUnit === 'function') {
    openAdminUnit(cleanLot);
  } else if (!document.getElementById('navInspect').disabled && typeof openInspectUnit === 'function') {
    openInspectUnit(cleanLot);
  } else {
    showToast('Unit ' + cleanLot + ' — Admin inspection is restricted to Admin staff.');
  }
}
