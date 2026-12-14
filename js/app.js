/* Inisialisasi halaman, grafik Chart.js, rekomendasi, dan formulir kontak. */
window.SIG_APP = (function () {
  'use strict';

  const data = window.SIG_DATA;
  const stats = window.SIG_STATS;
  const charts = [];
  let textureEnabled = false;
  let lastFocused = null;

  const fmt = (n, digits) => Number(n).toLocaleString('id-ID', {
    minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0
  });

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function showError(message) {
    const el = document.getElementById('app-error');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
  }

  function initTheme() {
    const root = document.documentElement;
    const button = document.getElementById('theme-toggle');
    let saved = null;
    try { saved = localStorage.getItem('sig-pati-theme'); } catch (_) {}
    const initial = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(initial);
    if (button) button.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });

    function applyTheme(theme) {
      root.dataset.theme = theme;
      const dark = theme === 'dark';
      if (button) {
        button.setAttribute('aria-pressed', String(dark));
        button.setAttribute('aria-label', dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
        button.innerHTML = `<i class="fa-${dark ? 'regular' : 'solid'} fa-${dark ? 'sun' : 'moon'}" aria-hidden="true"></i>`;
      }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.content = dark ? '#0E1511' : '#14532D';
      try { localStorage.setItem('sig-pati-theme', theme); } catch (_) {}
      charts.forEach((chart) => chart.update());
    }
  }

  function initLogos() {
    document.querySelectorAll('.logo-slot').forEach((slot) => {
      const img = new Image();
      img.src = slot.dataset.logo;
      img.alt = slot.dataset.alt;
      img.addEventListener('load', () => { slot.replaceChildren(img); });
      img.addEventListener('error', () => { slot.title = 'Logo belum tersedia: ' + slot.dataset.logo; });
    });
  }

  function renderSummary() {
    const t = data.totals;
    const high = data.sortedByTenaga[0];
    setText('hero-high-name', high.kecamatan);
    setText('hero-high-detail', `${fmt(high.total)} tenaga · ${fmt(high.klinik)} klinik`);
    const composition = document.getElementById('hero-composition');
    if (composition) {
      composition.innerHTML = data.professions.map((p) => {
        const pct = t[p.key] / t.tenaga * 100;
        return `<div class="comp-row"><div class="comp-row-head"><span>${p.label}</span><span class="pct">${fmt(pct, 1)}%</span></div><div class="comp-track" role="img" aria-label="${p.label}: ${fmt(t[p.key])} orang, ${fmt(pct, 1)} persen"><div class="comp-fill ${p.key}" style="width:${pct}%"></div></div></div>`;
      }).join('');
    }
    const counters = document.getElementById('background-counters');
    if (counters) {
      counters.innerHTML = [
        [t.kecamatan, 'Kecamatan'], [t.tenaga, 'Total tenaga kesehatan'],
        [t.klinik, 'Total klinik'], [data.professions.length, 'Kategori tenaga']
      ].map(([value, label]) => `<div class="stat"><div class="value" data-count="${value}">0</div><div class="label">${label}</div></div>`).join('');
    }
    const params = document.getElementById('parameter-cards');
    if (params) {
      const icons = { medis: 'fa-user-doctor', perawat: 'fa-user-nurse', bidan: 'fa-baby', farmasi: 'fa-prescription-bottle-medical', klinik: 'fa-hospital' };
      params.innerHTML = [...data.professions.map((p) => ({ key: p.key, label: p.label, value: t[p.key], desc: 'Tenaga kesehatan' })),
        { key: 'klinik', label: 'Klinik', value: t.klinik, desc: 'Fasilitas kesehatan' }]
        .map((p) => `<article class="card param-card"><span class="param-icon"><i class="fa-solid ${icons[p.key]}" aria-hidden="true"></i></span><h3>${p.label}</h3><div class="value">${fmt(p.value)}</div><p>${p.desc}</p></article>`).join('');
    }
    document.querySelectorAll('[data-source]').forEach((el) => { el.textContent = data.source; });
    setText('footer-year', String(new Date().getFullYear()));
  }

  function initSelects() {
    const options = data.rows.map((r) => `<option value="${r.kecamatan}">${r.kecamatan}</option>`).join('');
    const heroSelect = document.getElementById('hero-kecamatan');
    if (heroSelect) heroSelect.insertAdjacentHTML('beforeend', options);
    const form = document.getElementById('hero-detail-form');
    if (form) form.addEventListener('submit', (event) => {
      event.preventDefault();
      const select = document.getElementById('hero-kecamatan');
      const row = data.rows.find((r) => r.kecamatan === select.value);
      if (!row) { select.focus(); return; }
      stats.openModal(row);
    });
  }

  const MAPS = [
    { key: 'medis', label: 'Tenaga Medis' },
    { key: 'perawat', label: 'Perawat' },
    { key: 'bidan', label: 'Bidan' },
    { key: 'farmasi', label: 'Tenaga Farmasi' },
    { key: 'klinik', label: 'Klinik (Fasilitas)' }
  ];

  function initMapFilters() {
    const select = document.getElementById('map-select');
    const frame = document.getElementById('map-frame');
    const fullscreen = document.getElementById('map-fullscreen');
    const caption = document.getElementById('map-caption-label');
    if (!select || !frame) return;

    const base = 'peta/';
    const show = (key) => {
      const map = MAPS.find((m) => m.key === key) || MAPS[0];
      frame.src = `${base}${map.key}/index.html`;
      frame.title = `Peta tematik ${map.label} — Kabupaten Pati`;
      if (fullscreen) fullscreen.href = `${base}${map.key}/index.html`;
      if (caption) caption.innerHTML = `<i class="fa-solid fa-layer-group" aria-hidden="true"></i> Peta tematik · ${map.label.toLowerCase()}`;
    };

    select.innerHTML = MAPS.map((m) => `<option value="${m.key}">${m.label}</option>`).join('');
    select.addEventListener('change', () => show(select.value));

    const reset = document.getElementById('map-reset');
    if (reset) {
      reset.addEventListener('click', (event) => {
        event.preventDefault();
        select.value = MAPS[0].key;
        show(MAPS[0].key);
      });
    }
    show(select.value || MAPS[0].key);
  }

  function chartColors() {
    const dark = document.documentElement.dataset.theme === 'dark';
    return {
      text: dark ? '#E6EDE8' : '#1F2937',
      muted: dark ? '#9AA79E' : '#6B7280',
      grid: dark ? 'rgba(230,237,232,.10)' : 'rgba(31,41,55,.09)',
      surface: dark ? '#151F18' : '#FFFFFF',
      series: dark ? ['#0aac23', '#338ced', '#d28e05', '#9887ef'] : ['#008a17', '#257de0', '#D4A72C', '#6a4ce2']
    };
  }

  function makePattern(color, index) {
    const canvas = document.createElement('canvas');
    canvas.width = 12; canvas.height = 12;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = color; ctx.fillRect(0, 0, 12, 12);
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2;
    ctx.beginPath();
    if (index % 2) { ctx.moveTo(0, 12); ctx.lineTo(12, 0); }
    else { ctx.moveTo(0, 0); ctx.lineTo(12, 12); }
    ctx.stroke();
    return ctx.createPattern(canvas, 'repeat');
  }

  function baseOptions(type, extra) {
    const c = chartColors();
    return Object.assign({
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 500 },
      interaction: { mode: type === 'scatter' ? 'nearest' : 'index', intersect: false },
      plugins: {
        legend: { display: false, labels: { color: c.text } },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text,
          bodyColor: c.text,
          borderColor: c.grid,
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: (ctx) => `${ctx.dataset.label || ''}: ${fmt(ctx.parsed.y ?? ctx.parsed.x ?? ctx.parsed)}`
          }
        }
      },
      scales: {
        x: { grid: { color: c.grid }, ticks: { color: c.muted }, border: { color: c.grid } },
        y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted }, border: { color: c.grid } }
      }
    }, extra || {});
  }

  function registerChart(id, config) {
    const canvas = document.getElementById(id);
    if (!canvas || !window.Chart) return;
    charts.push(new Chart(canvas, config));
  }

  function initCharts() {
    if (!window.Chart) {
      showError('Chart.js gagal dimuat. Tabel data tetap dapat digunakan; periksa koneksi lalu muat ulang halaman.');
      return;
    }
    const c = chartColors();
    const labels = data.rows.map((r) => r.kecamatan);
    const totals = data.rows.map((r) => r.total);
    const klinik = data.rows.map((r) => r.klinik);
    const seriesColors = textureEnabled ? c.series.map((color, i) => makePattern(color, i)) : c.series;

    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
    Chart.defaults.color = c.muted;

    const scatterPoints = data.rows.map((r) => ({ x: r.klinik, y: r.total, name: r.kecamatan }));
    const regression = {
      label: 'Regresi linier',
      data: [{ x: 0, y: data.correlation.intercept }, { x: Math.max(...klinik), y: data.correlation.slope * Math.max(...klinik) + data.correlation.intercept }],
      type: 'line', borderColor: c.series[2], borderWidth: 2, pointRadius: 0, fill: false, order: 2
    };
    registerChart('chart-scatter', {
      type: 'scatter',
      data: { datasets: [
        { label: 'Kecamatan', data: scatterPoints, backgroundColor: c.series[0], pointRadius: 6, pointHoverRadius: 9, pointBorderWidth: 2, pointBorderColor: c.surface, order: 1 },
        regression
      ] },
      options: baseOptions('scatter', {
        scales: {
          x: { title: { display: true, text: 'Jumlah klinik', color: c.text }, grid: { color: c.grid }, ticks: { color: c.muted, precision: 0 } },
          y: { title: { display: true, text: 'Total tenaga kesehatan', color: c.text }, beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted } }
        },
        plugins: { legend: { display: true, labels: { color: c.text, usePointStyle: true } }, tooltip: { callbacks: { label: (ctx) => ctx.datasetIndex === 0 ? `${ctx.raw.name}: ${ctx.raw.x} klinik · ${fmt(ctx.raw.y)} tenaga` : `Regresi: ${fmt(ctx.parsed.y, 1)}` } } }
      })
    });

    const barOptions = (horizontal) => baseOptions('bar', {
      indexAxis: horizontal ? 'y' : 'x',
      scales: horizontal ? {
        x: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted } },
        y: { grid: { display: false }, ticks: { color: c.text } }
      } : {
        x: { grid: { display: false }, ticks: { color: c.muted, maxRotation: 55, minRotation: 55 } },
        y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted, precision: 0 } }
      }
    });

    registerChart('chart-tenaga', { type: 'bar', data: { labels, datasets: [{ label: 'Total tenaga', data: totals, backgroundColor: c.series[0], borderRadius: 4, borderSkipped: false, barPercentage: .8, categoryPercentage: .85 }] }, options: barOptions(false) });
    registerChart('chart-klinik', { type: 'bar', data: { labels, datasets: [{ label: 'Klinik', data: klinik, backgroundColor: c.series[2], borderRadius: 4, borderSkipped: false, barPercentage: .8, categoryPercentage: .85 }] }, options: barOptions(false) });

    registerChart('chart-composition', {
      type: 'doughnut',
      data: { labels: data.professions.map((p) => p.label), datasets: [{ data: data.professions.map((p) => data.totals[p.key]), backgroundColor: seriesColors, borderColor: c.surface, borderWidth: 2, hoverOffset: 6 }] },
      options: baseOptions('doughnut', {
        cutout: '62%',
        scales: { x: { display: false }, y: { display: false } },
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${fmt(ctx.parsed)} (${fmt(ctx.parsed / data.totals.tenaga * 100, 1)}%)` } } }
      })
    });
    const legend = document.getElementById('composition-legend');
    if (legend) legend.innerHTML = data.professions.map((p, i) => `<li><span class="legend-swatch" style="background:${c.series[i]}"></span><span>${p.label}</span><strong>${fmt(data.totals[p.key])}</strong><span class="muted">${fmt(data.totals[p.key] / data.totals.tenaga * 100, 1)}%</span></li>`).join('');

    registerChart('chart-stacked', {
      type: 'bar',
      data: { labels, datasets: data.professions.map((p, i) => ({ label: p.label, data: data.rows.map((r) => r[p.key]), backgroundColor: seriesColors[i], borderRadius: 3, borderSkipped: false, barPercentage: .8, categoryPercentage: .85 })) },
      options: baseOptions('bar', {
        scales: {
          x: { stacked: true, grid: { display: false }, ticks: { color: c.muted, maxRotation: 55, minRotation: 55 } },
          y: { stacked: true, beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted } }
        },
        plugins: { legend: { display: true, position: 'bottom', labels: { color: c.text, usePointStyle: true } } }
      })
    });

    const sorted = data.sortedByTenaga;
    registerChart('chart-ranking', {
      type: 'bar',
      data: { labels: sorted.map((r) => r.kecamatan), datasets: [{ label: 'Total tenaga', data: sorted.map((r) => r.total), backgroundColor: sorted.map((r) => r.kecamatan === 'Pati' ? c.series[2] : c.series[0]), borderRadius: 4, borderSkipped: false }] },
      options: baseOptions('bar', {
        indexAxis: 'y',
        scales: {
          x: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted } },
          y: { grid: { display: false }, ticks: { color: c.text } }
        },
        onClick: (event, elements) => {
          if (!elements.length) return;
          const row = sorted[elements[0].index];
          if (row) stats.openModal(row);
        }
      })
    });

    const withoutPati = data.rows.filter((r) => r.kecamatan !== 'Pati');
    const xs = withoutPati.map((r) => r.klinik), ys = withoutPati.map((r) => r.total);
    const mx = xs.reduce((a, b) => a + b, 0) / xs.length, my = ys.reduce((a, b) => a + b, 0) / ys.length;
    let num = 0, dx = 0, dy = 0;
    xs.forEach((x, i) => { num += (x - mx) * (ys[i] - my); dx += (x - mx) ** 2; dy += (ys[i] - my) ** 2; });
    const rWithout = num / Math.sqrt(dx * dy);
    setText('corr-without-pati', `Sensitivitas: tanpa kecamatan Pati, r = ${fmt(rWithout, 3)} (20 kecamatan). Ini hanya pemeriksaan pengaruh satu titik, bukan model alternatif.`);

    const texture = document.getElementById('chart-texture');
    if (texture) texture.addEventListener('change', () => {
      textureEnabled = texture.checked;
      charts.forEach((chart) => chart.destroy());
      charts.length = 0;
      initCharts();
    });
  }

  function renderRankings(category) {
    const sorted = data.rows.slice().sort((a, b) => b[category] - a[category] || a.kecamatan.localeCompare(b.kecamatan, 'id'));
    const item = (row, index) => `<li class="rank-item"><span class="rank-no">${index + 1}</span><span class="rank-name">${row.kecamatan}</span><strong class="rank-val">${fmt(row[category])}</strong></li>`;
    const top = document.getElementById('top-five');
    const bottom = document.getElementById('bottom-five');
    if (top) top.innerHTML = sorted.slice(0, 5).map(item).join('');
    if (bottom) bottom.innerHTML = sorted.slice(-5).reverse().map((row, i) => item(row, i)).join('');
    const panel = document.getElementById('rank-panel');
    if (panel) panel.setAttribute('aria-labelledby', 'rank-' + category);
  }

  function initRankTabs() {
    const tabs = Array.from(document.querySelectorAll('.rank-tab'));
    const activate = (tab) => {
      tabs.forEach((t) => { t.setAttribute('aria-selected', String(t === tab)); t.tabIndex = t === tab ? 0 : -1; });
      renderRankings(tab.dataset.category);
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === 'Home') next = tabs[0];
        if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) { event.preventDefault(); activate(next); next.focus(); }
      });
    });
    renderRankings('total');
  }

  function renderRecommendations() {
    const t = data.totals;
    const high = data.sortedByTenaga[0];
    const low = data.sortedByTenaga[data.sortedByTenaga.length - 1];
    const share = high.total / t.tenaga * 100;
    const cards = [
      { icon: 'fa-hospital', title: 'Kecamatan tanpa klinik', text: data.zeroKlinik.length ? `${data.zeroKlinik.join(', ')} memiliki nilai klinik 0 dalam dataset. Verifikasi apakah artinya tidak ada fasilitas, belum tercatat, atau memerlukan pembaruan sumber.` : 'Semua kecamatan memiliki nilai klinik lebih dari 0 dalam dataset.' },
      { icon: 'fa-users', title: 'Konsentrasi tenaga', text: `${high.kecamatan} mencatat ${fmt(high.total)} tenaga, ${fmt(share, 1)}% dari total kabupaten. Konsentrasi jumlah ini tidak menunjukkan distribusi penduduk atau kecukupan layanan.` },
      { icon: 'fa-arrow-down-wide-short', title: 'Total tenaga terendah', text: `${low.kecamatan} memiliki total ${fmt(low.total)} tenaga. Bandingkan dengan data kebutuhan, jarak tempuh, dan kapasitas fasilitas sebelum menyusun prioritas.` },
      { icon: 'fa-magnifying-glass-chart', title: 'Verifikasi data', text: data.flagged.length ? `${data.flagged.map((r) => `${r.kecamatan} (perawat ${r.perawat})`).join(', ')} perlu diperiksa kembali. Nilai asli dipertahankan dan memengaruhi total, rata-rata, serta korelasi.` : 'Tidak ada penanda verifikasi pada dataset saat ini.' }
    ];
    const container = document.getElementById('recommendation-cards');
    if (container) container.innerHTML = cards.map((card) => `<article class="card reco-card"><span class="reco-icon"><i class="fa-solid ${card.icon}" aria-hidden="true"></i></span><div><h3>${card.title}</h3><p>${card.text}</p></div></article>`).join('');
    const info = document.getElementById('project-info');
    if (info) {
      const entries = [['Instansi', data.info.instansi], ['Mata Kuliah', data.info.mataKuliah], ['Email', data.info.email]].filter(([, value]) => value);
      info.innerHTML = entries.map(([key, value]) => `<div class="info-line"><dt>${key}</dt><dd>${key === 'Email' ? `<a href="mailto:${value}">${value}</a>` : value}</dd></div>`).join('');
    }
  }

  function renderTeam() {
    const container = document.getElementById('team-cards');
    if (!container) return;
    container.innerHTML = data.team.map((member) => {
      const meta = [member.npm ? `NPM ${member.npm}` : '', member.prodi || ''].filter(Boolean).join(' · ');
      return `<article class="card team-card"><span class="team-avatar" aria-hidden="true">${member.inisial}</span><h3>${member.nama}</h3><p class="role">${member.peran}</p>${meta ? `<p class="bio">${meta}</p>` : ''}</article>`;
    }).join('');
  }

  function initContact() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    const email = data.contactEmail.trim();
    const label = document.getElementById('contact-email-label');
    const note = document.getElementById('contact-config-note');
    const status = document.getElementById('contact-status');
    if (label) label.textContent = email || 'Belum dikonfigurasi';
    if (email && note) note.hidden = true;

    const fields = [
      { input: document.getElementById('contact-name'), error: document.getElementById('name-error'), valid: (v) => v.trim().length >= 2 && v.trim().length <= 100 },
      { input: document.getElementById('contact-email'), error: document.getElementById('email-error'), valid: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) && v.length <= 254 },
      { input: document.getElementById('contact-message'), error: document.getElementById('message-error'), valid: (v) => v.trim().length >= 10 && v.trim().length <= 3000 }
    ];
    fields.forEach((field) => {
      if (!field.input) return;
      field.input.addEventListener('blur', () => {
        field.input.closest('.field').classList.toggle('has-error', !field.valid(field.input.value));
        field.input.setAttribute('aria-invalid', String(!field.valid(field.input.value)));
      });
      field.input.addEventListener('input', () => {
        if (field.input.closest('.field').classList.contains('has-error')) {
          const valid = field.valid(field.input.value);
          field.input.closest('.field').classList.toggle('has-error', !valid);
          field.input.setAttribute('aria-invalid', String(!valid));
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;
      fields.forEach((field) => {
        if (!field.input) return;
        const valid = field.valid(field.input.value);
        field.input.closest('.field').classList.toggle('has-error', !valid);
        field.input.setAttribute('aria-invalid', String(!valid));
        if (!valid && !firstInvalid) firstInvalid = field.input;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }
      if (!email) {
        status.className = 'alert err show';
        status.textContent = 'Email tujuan belum dikonfigurasi. Isi CONTACT_EMAIL di js/data.js terlebih dahulu.';
        return;
      }
      const name = fields[0].input.value.trim();
      const sender = fields[1].input.value.trim();
      const message = fields[2].input.value.trim();
      const subject = `[SIG Kesehatan Pati] Pesan dari ${name}`;
      const body = `${message}\n\n—\nNama: ${name}\nEmail: ${sender}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.className = 'alert ok show';
      status.textContent = 'Aplikasi email disiapkan. Periksa jendela email lalu tekan Kirim untuk mengirim pesan.';
    });
  }

  function initModalFocus() {
    const modal = document.getElementById('detail-modal');
    if (!modal) return;
    const observer = new MutationObserver(() => {
      if (modal.classList.contains('is-open')) {
        lastFocused = document.activeElement;
        modal.removeAttribute('inert');
        modal.setAttribute('aria-hidden', 'false');
      } else {
        modal.setAttribute('inert', '');
        modal.setAttribute('aria-hidden', 'true');
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
      }
    });
    observer.observe(modal, { attributes: true, attributeFilter: ['class'] });
    modal.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const focusable = Array.from(modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter((el) => !el.disabled);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
  }

  function init() {
    if (!data || !data.rows || !data.rows.length) {
      showError('Dataset tidak tersedia. Periksa js/data.js lalu muat ulang halaman.');
      return;
    }
    initTheme();
    initLogos();
    renderSummary();
    initSelects();
    initMapFilters();
    stats.init();
    window.SIG_TABLE.init(stats.openModal);
    initCharts();
    initRankTabs();
    renderRecommendations();
    renderTeam();
    initContact();
    initModalFocus();
    window.SIG_NAV.init();
    window.SIG_NAV.animateCounters();
  }

  return { init, charts };
})();

document.addEventListener('DOMContentLoaded', () => window.SIG_APP.init());
