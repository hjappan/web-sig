/* Tabel data: pencarian, filter, sorting, pagination, ekspor, cetak, modal. */
window.SIG_TABLE = (function () {
  'use strict';

  const data = window.SIG_DATA;
  const exporter = window.SIG_EXPORT;
  const state = { search: '', kecamatan: '', sortKey: 'no', sortDir: 'asc', page: 1, pageSize: 8 };
  let tbody, meta, pager, searchInput, filterSelect, onDetail = null;

  const columns = [
    { key: 'no', label: 'No' }, { key: 'kecamatan', label: 'Kecamatan' },
    { key: 'medis', label: 'Medis' }, { key: 'perawat', label: 'Perawat' },
    { key: 'bidan', label: 'Bidan' }, { key: 'farmasi', label: 'Farmasi' },
    { key: 'klinik', label: 'Klinik' }, { key: 'total', label: 'Total Tenaga' }
  ];

  function filteredRows() {
    const q = state.search.trim().toLowerCase();
    return data.rows
      .filter((row) => (!q || row.kecamatan.toLowerCase().includes(q)) &&
        (!state.kecamatan || row.kecamatan === state.kecamatan))
      .sort((a, b) => {
        const av = a[state.sortKey], bv = b[state.sortKey];
        const cmp = typeof av === 'string'
          ? av.localeCompare(bv, 'id', { sensitivity: 'base' }) : av - bv;
        return state.sortDir === 'asc' ? cmp : -cmp;
      });
  }

  function renderHead() {
    const thead = document.querySelector('#data-table thead tr');
    if (!thead) return;
    thead.innerHTML = columns.map((col) => {
      const sorted = state.sortKey === col.key;
      const ariaSort = sorted ? (state.sortDir === 'asc' ? 'ascending' : 'descending') : 'none';
      const indicator = sorted ? (state.sortDir === 'asc' ? '↑' : '↓') : '↕';
      return `<th scope="col" class="sortable" tabindex="0" data-key="${col.key}" aria-sort="${ariaSort}">${col.label}<span class="sort-ind" aria-hidden="true">${indicator}</span></th>`;
    }).join('');
    thead.querySelectorAll('th[data-key]').forEach((th) => {
      const activate = () => {
        const key = th.dataset.key;
        if (state.sortKey === key) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        else { state.sortKey = key; state.sortDir = key === 'kecamatan' ? 'asc' : 'desc'; }
        state.page = 1;
        render();
      };
      th.addEventListener('click', activate);
      th.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); }
      });
    });
  }

  function renderBody(rows) {
    if (!tbody) return;
    if (!rows.length) {
      tbody.innerHTML = `<tr class="empty-row"><td colspan="${columns.length}">Tidak ada data yang cocok. Ubah kata kunci atau filter kecamatan.</td></tr>`;
      return;
    }
    const start = (state.page - 1) * state.pageSize;
    tbody.innerHTML = rows.slice(start, start + state.pageSize).map((row) => {
      const flag = row.flag
        ? `<span class="row-flag" title="${row.flag}" aria-label="${row.flag}"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>` : '';
      return `<tr tabindex="0" data-kecamatan="${row.kecamatan}" aria-label="Lihat detail ${row.kecamatan}">
        <td>${row.no}</td><td class="strong">${row.kecamatan}${flag}</td>
        <td>${row.medis}</td><td>${row.perawat}</td><td>${row.bidan}</td>
        <td>${row.farmasi}</td><td>${row.klinik}</td><td class="total">${row.total}</td></tr>`;
    }).join('');
    tbody.querySelectorAll('tr[data-kecamatan]').forEach((tr) => {
      const open = () => {
        const row = data.rows.find((r) => r.kecamatan === tr.dataset.kecamatan);
        if (row && onDetail) onDetail(row);
      };
      tr.addEventListener('click', open);
      tr.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
      });
    });
  }

  function renderPager(total) {
    if (!pager) return;
    const pages = Math.max(1, Math.ceil(total / state.pageSize));
    state.page = Math.min(state.page, pages);
    pager.innerHTML = '';
    const add = (label, page, disabled, current) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.disabled = disabled;
      if (current) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', () => { state.page = page; render(); });
      pager.appendChild(button);
    };
    add('‹', state.page - 1, state.page === 1, false);
    for (let p = 1; p <= pages; p++) add(String(p), p, false, p === state.page);
    add('›', state.page + 1, state.page === pages, false);
  }

  function render() {
    const rows = filteredRows();
    renderBody(rows);
    renderPager(rows.length);
    if (meta) {
      const start = rows.length ? (state.page - 1) * state.pageSize + 1 : 0;
      const end = Math.min(state.page * state.pageSize, rows.length);
      meta.textContent = `Menampilkan ${start}–${end} dari ${rows.length} kecamatan`;
    }
  }

  function init(detailHandler) {
    tbody = document.querySelector('#data-table tbody');
    meta = document.getElementById('data-meta');
    pager = document.getElementById('data-pagination');
    searchInput = document.getElementById('data-search');
    filterSelect = document.getElementById('data-filter-kecamatan');
    onDetail = detailHandler;
    if (!tbody) return;
    renderHead();
    if (filterSelect) {
      filterSelect.innerHTML = '<option value="">Semua kecamatan</option>' +
        data.rows.map((row) => `<option value="${row.kecamatan}">${row.kecamatan}</option>`).join('');
      filterSelect.addEventListener('change', () => {
        state.kecamatan = filterSelect.value; state.page = 1; render();
      });
    }
    if (searchInput) searchInput.addEventListener('input', () => {
      state.search = searchInput.value; state.page = 1; render();
    });
    const exportBtn = document.getElementById('export-csv');
    if (exportBtn) exportBtn.addEventListener('click', () => exporter.exportCSV(filteredRows()));
    const printBtn = document.getElementById('print-data');
    if (printBtn) printBtn.addEventListener('click', exporter.printTable);
    render();
  }

  return { init, render, filteredRows };
})();
