/* Statistik deskriptif, korelasi, modal detail, dan rekomendasi otomatis. */
window.SIG_STATS = (function () {
  'use strict';

  const data = window.SIG_DATA;
  const modal = document.getElementById('detail-modal');
  const modalBody = document.getElementById('detail-modal-body');
  const modalTitle = document.getElementById('detail-modal-title');
  const modalSub = document.getElementById('detail-modal-sub');
  const modalClose = document.getElementById('detail-modal-close');

  const fmt = (n, digits) =>
    Number(n).toLocaleString('id-ID', {
      minimumFractionDigits: digits || 0,
      maximumFractionDigits: digits || 0
    });

  const fmtSigned = (n, digits) => (n >= 0 ? '+' : '−') + fmt(Math.abs(n), digits);

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (modalClose) modalClose.focus();
  }

  function openModal(row) {
    if (!modal || !modalBody) return;
    const a = data.averages;

    if (modalTitle) modalTitle.textContent = row.kecamatan;
    if (modalSub) {
      modalSub.textContent = `Peringkat ${data.sortedByTenaga.findIndex((r) => r.kecamatan === row.kecamatan) + 1} dari ${data.totals.kecamatan} kecamatan berdasarkan total tenaga kesehatan.`;
    }

    const cell = (key, label, unit) => {
      const value = row[key];
      const avg = a[key];
      const diff = value - avg;
      const cls = diff >= 0 ? 'up' : 'down';
      const arrow = diff >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
      return `<div class="modal-cell">
        <div class="k">${label}</div>
        <div class="v">${fmt(value)}${unit || ''}</div>
        <div class="d ${cls}"><i class="fa-solid ${arrow}" aria-hidden="true"></i>
          ${diff >= 0 ? '+' : '−'}${fmt(Math.abs(diff), 1)} dari rata-rata (${fmt(avg, 1)})
        </div>
      </div>`;
    };

    const flagNote = row.flag
      ? `<p class="note warn" role="status"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
          <span><strong>${row.kecamatan}</strong> ditandai <em>${row.flag}</em>. Nilai dibiarkan sesuai sumber dan tidak diubah.</span>
        </p>`
      : '';

    modalBody.innerHTML = `
      ${flagNote}
      <div class="modal-grid">
        ${cell('medis', 'Tenaga Medis')}
        ${cell('perawat', 'Perawat')}
        ${cell('bidan', 'Bidan')}
        ${cell('farmasi', 'Farmasi')}
        ${cell('klinik', 'Klinik (fasilitas)')}
        ${cell('total', 'Total Tenaga')}
      </div>
      <p class="chart-note">Total tenaga = medis + perawat + bidan + farmasi. Klinik adalah fasilitas dan tidak dijumlahkan.
      Sumber: ${data.source}</p>
    `;

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function initModal() {
    if (!modal) return;
    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  function renderKPIs() {
    const t = data.totals;
    const a = data.averages;
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    set('kpi-kecamatan', fmt(t.kecamatan));
    set('kpi-tenaga', fmt(t.tenaga));
    set('kpi-avg', fmt(a.tenaga, 1));
    set('kpi-klinik', fmt(t.klinik));

    const high = data.sortedByTenaga[0];
    const low = data.sortedByTenaga[data.sortedByTenaga.length - 1];
    set('kpi-high', high ? `${high.kecamatan} · ${fmt(high.total)}` : '—');
    set('kpi-low', low ? `${low.kecamatan} · ${fmt(low.total)}` : '—');
  }

  function renderCorrelation() {
    const c = data.correlation;
    const badge = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    badge('corr-r', `r = ${fmt(c.r, 3)}`);
    badge('corr-r2', `R² = ${fmt(c.r2, 3)}`);
    badge('corr-equation', `ŷ = ${fmt(c.slope, 2)}x ${c.intercept >= 0 ? '+' : '−'} ${fmt(Math.abs(c.intercept), 2)}`);

    // Interpretasi kekuatan korelasi (deskriptif)
    const abs = Math.abs(c.r);
    let strength = 'sangat lemah';
    if (abs >= 0.8) strength = 'sangat kuat';
    else if (abs >= 0.6) strength = 'kuat';
    else if (abs >= 0.4) strength = 'sedang';
    else if (abs >= 0.2) strength = 'lemah';
    const el = document.getElementById('corr-strength');
    if (el) el.textContent = `Korelasi ${strength} (|r| = ${fmt(abs, 3)})`;
  }

  function init() {
    initModal();
    renderKPIs();
    renderCorrelation();
  }

  return {
    init,
    openModal,
    closeModal,
    fmt,
    fmtSigned,
    renderKPIs,
    renderCorrelation
  };
})();
