function renderBookingsPage() {
  document.getElementById('bookingsCountBadge').textContent = STATE.bookings.length;
  const el = document.getElementById('bookingsListContainer');
  if (STATE.bookings.length === 0) {
    el.innerHTML = '<p style="font-size:13px;color:var(--murcia-muted);margin:0;">No calendar bookings synced yet. Tap <strong>Sync Calendar Now</strong> when new appointments are booked.</p>';
    return;
  }
  el.innerHTML = STATE.bookings.map(b => `
    <div class="booking-row">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div><strong style="color:var(--murcia-green);font-size:15px;">Unit ${escapeHtml(b.lot)}</strong><span style="font-size:12.5px;font-weight:600;color:var(--murcia-ink);margin-left:6px;">${escapeHtml(b.purchaserName || 'Purchaser')}</span></div>
        <span class="badge badge-sold">${escapeHtml(b.status || 'Confirmed')}</span>
      </div>
      <div style="font-size:12.5px;font-weight:600;color:var(--murcia-terracotta-dark);margin-top:4px;">${escapeHtml(b.bookingDateTime || '-')}${b.endDateTime ? ' &rarr; ' + escapeHtml(b.endDateTime) : ''}</div>
      <div style="font-size:11.5px;color:var(--murcia-muted);margin-top:3px;">${b.salesAgent ? 'Agent: ' + escapeHtml(b.salesAgent) + ' &bull; ' : ''}${b.inspector ? 'Inspector: ' + escapeHtml(b.inspector) : ''}${b.purchaserPhone ? ' &bull; ' + escapeHtml(b.purchaserPhone) : ''}</div>
    </div>
  `).join('');
}

async function triggerManualBookingSync() {
  const btn = document.getElementById('btnSyncBookings');
  btn.disabled = true; btn.textContent = 'Syncing...';
  try {
    const res = await fetch(API_URL, { method: 'POST', body: JSON.stringify({ action: 'syncBookings', email: STATE.user.email }) });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Sync failed');
    if (Array.isArray(data.bookings)) STATE.bookings = data.bookings;
    renderBookingsPage();
    const added = (data.result && data.result.synced) || 0;
    showToast(`Calendar synced (${added} new appointment${added === 1 ? '' : 's'} imported).`);
  } catch (err) {
    alert('Calendar sync error: ' + err.message);
  } finally {
    btn.disabled = false; btn.textContent = 'Sync Calendar Now';
  }
}
