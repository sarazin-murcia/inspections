function openInspectUnit(lot) {
  const unit = findUnitByLot(lot);
  if (!unit) {
    showToast('Could not locate Unit ' + String(lot || '').trim());
    return;
  }
  STATE.inspectUnit = unit;
  const picker = document.getElementById('inspectLotPicker');
  if (picker) picker.value = String(unit.lot ?? '').trim();
  if (STATE.activePage === 'inspect') {
    renderInspectUnit(unit);
    window.scrollTo(0, 0);
  } else {
    switchPage('inspect');
  }
}

function renderInspectUnit(unit) {
  document.getElementById('inspectEmptyState').classList.add('hidden');
  document.getElementById('inspectUnitContent').classList.remove('hidden');
  document.getElementById('inspectSuccessBox').classList.add('hidden');

  const buyerNames = unit.purchaserDisplay || (unit.purchasers || []).map(p => p.name).filter(Boolean).join(' & ');
  document.getElementById('iUnitHeader').textContent = `Apartment ${unit.lot} — ${unit.type}`;
  document.getElementById('iUnitSub').textContent = `Level ${unit.level} • ${formatConfig(unit)}${buyerNames ? ' • ' + buyerNames : ''}`;

  const pkg = hasUnitCielo(unit) ? 'CIELO Collection' : (hasUnitUpgrade(unit) ? 'Upgrade Package' : 'Standard');
  document.getElementById('iSchemeSummary').innerHTML = `
    <div class="meta-cell"><div class="k">Colour Scheme</div><div class="v">${escapeHtml(unit.colourScheme || 'CLASICO')}</div></div>
    <div class="meta-cell"><div class="k">Package</div><div class="v">${escapeHtml(pkg)}</div></div>
    <div class="meta-cell"><div class="k">Wine / F&amp;P Fridge</div><div class="v">${escapeHtml(unit.wineFridge || 'No')} / ${escapeHtml(unit.fpFridge || 'No')}</div></div>
    <div class="meta-cell"><div class="k">Contracted Curtains</div><div class="v">${hasUnitCurtains(unit) ? 'Yes — Included' : 'Not Applicable'}</div></div>
  `;

  const varRaw = String(unit.variations || '').trim();
  document.getElementById('iVariationsSummary').innerHTML =
    `<div style="font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--murcia-terracotta-dark);">Contract Variations</div>` +
    (varRaw ? `<ul>${varRaw.split(/\r?\n|\||•/).map(s => s.replace(/^[\s\-*]+/, '').trim()).filter(Boolean).map(l => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`
            : `<div style="font-size:12.5px;color:var(--murcia-muted);margin-top:4px;">Nil contract variations recorded.</div>`);

  document.getElementById('iChkSelections').checked = false;
  const curtainsWrap = document.getElementById('iCurtainsWrap');
  document.getElementById('iCurtainsStatus').value = '';
  if (hasUnitCurtains(unit)) curtainsWrap.classList.remove('hidden'); else curtainsWrap.classList.add('hidden');

  renderInspectDefectsPreview();
  setTimeout(resizeSignatureCanvas, 40);
}

function openWalkthroughDefectModal() {
  if (!STATE.inspectUnit) return;
  openDefectModal('', '');
}

function renderInspectDefectsPreview() {
  if (!STATE.inspectUnit) return;
  const openDefs = getOpenDefects(STATE.inspectUnit.lot);
  document.getElementById('iOpenDefectsCount').textContent = openDefs.length;
  const wrap = document.getElementById('iDefectsPreview');
  if (openDefs.length === 0) {
    wrap.innerHTML = '<p style="font-size:13px;color:var(--murcia-muted);margin:0;">Nil open items recorded. Tap <strong>+ Log Walkthrough Item</strong> above to record any items.</p>';
    return;
  }
  wrap.innerHTML = openDefs.map((d, idx) => `
    <div class="defect-row">
      <div class="defect-num">${idx + 1}</div>
      <div style="flex:1;">
        <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--murcia-green);">${escapeHtml(d.trade || 'Item')}${d.location ? ' &bull; ' + escapeHtml(d.location) : ''}</div>
        <div style="font-size:13.5px;margin-top:2px;">${escapeHtml(d.note)}</div>
        ${d.photoUrl ? `<a href="${escapeHtml(d.photoUrl)}" target="_blank" rel="noopener" style="font-size:12px;color:var(--murcia-terracotta);font-weight:600;text-decoration:none;display:inline-block;margin-top:4px;">View Photo &rarr;</a>` : ''}
      </div>
    </div>
  `).join('');
}

function initSignaturePad() {
  const canvas = document.getElementById('sigCanvas');
  const ctx = canvas.getContext('2d');
  let drawing = false;
  const getPos = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault(); canvas.setPointerCapture(e.pointerId); drawing = true; STATE.sigHasInk = true;
    const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return; e.preventDefault(); const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke();
  });
  const stop = () => { drawing = false; };
  canvas.addEventListener('pointerup', stop); canvas.addEventListener('pointercancel', stop);
}

function resizeSignatureCanvas() {
  const canvas = document.getElementById('sigCanvas');
  if (!canvas || !canvas.clientWidth) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr;
  const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
  ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1B2A29';
  STATE.sigHasInk = false;
}

function clearSignaturePad() { resizeSignatureCanvas(); }

async function submitCompletedInspection() {
  if (!STATE.inspectUnit) return;
  const unit = STATE.inspectUnit;
  if (!document.getElementById('iChkSelections').checked) { alert('Please tick the Contract Selections & Variations acknowledgement checkbox before signing off.'); return; }
  const needsCurtains = hasUnitCurtains(unit);
  const curtainsStatus = document.getElementById('iCurtainsStatus').value;
  if (needsCurtains && !curtainsStatus) { alert('Please select the Contracted Curtains verification status before signing off.'); return; }
  if (!STATE.sigHasInk) { alert('Please capture the purchaser or representative signature on the pad before completing.'); return; }

  const btn = document.getElementById('btnSubmitInspection');
  btn.disabled = true; btn.textContent = 'Generating Signed PDF & Sending Emails...';

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({
        action: 'completeInspection', email: STATE.user.email, lot: String(unit.lot),
        purchaserName: unit.purchaserDisplay || '', purchaserEmail: (unit.purchaserEmails && unit.purchaserEmails[0]) || '',
        signatureBase64: document.getElementById('sigCanvas').toDataURL('image/png'),
        selectionsConfirmed: true, curtainsConfirmed: needsCurtains ? curtainsStatus : 'Not Applicable',
        attendeeType: document.getElementById('iAttendeeType').value
      })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Failed to finalize inspection');

    const r = data.result || {};
    unit.completedDateTime = r.completedTimestamp || '';
    const box = document.getElementById('inspectSuccessBox');
    box.innerHTML = `<strong>Pre-Settlement Inspection Completed (${escapeHtml(r.completedTimestamp || '')})</strong><br>Signed PDF packaged (${r.defectCount || 0} open item${r.defectCount === 1 ? '' : 's'}) and notifications dispatched.<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">${r.pdfUrl ? `<a href="${escapeHtml(r.pdfUrl)}" target="_blank" rel="noopener" class="btn btn-sm">Open Signed PDF</a>` : ''}${r.folderUrl ? `<a href="${escapeHtml(r.folderUrl)}" target="_blank" rel="noopener" class="btn btn-sm btn-secondary">Open Drive Folder</a>` : ''}</div>`;
    box.classList.remove('hidden');
    showToast(`Apartment ${unit.lot} signed off & packaged!`);
  } catch (err) {
    alert('Error completing inspection: ' + err.message);
  } finally {
    btn.disabled = false; btn.textContent = 'Complete Inspection & Email Signed PDF';
  }
}
