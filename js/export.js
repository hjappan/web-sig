/* Ekspor CSV dan cetak seluruh hasil filter tabel. */
window.SIG_EXPORT = (function () {
  'use strict';

  function csvCell(value) {
    return '"' + String(value).replace(/"/g, '""') + '"';
  }

  function exportCSV(rows) {
    if (!rows || !rows.length) {
      window.alert('Tidak ada data untuk diekspor.');
      return;
    }
    const header = ['No', 'Kecamatan', 'Medis', 'Perawat', 'Bidan', 'Farmasi', 'Klinik', 'Total Tenaga', 'Catatan'];
    const lines = rows.map((row) => [
      row.no, row.kecamatan, row.medis, row.perawat, row.bidan,
      row.farmasi, row.klinik, row.total, row.flag || ''
    ]);
    const csv = [header, ...lines].map((line) => line.map(csvCell).join(',')).join('\r\n');
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sig-kesehatan-pati.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function printTable() {
    document.body.classList.add('print-table-only');
    const restore = () => {
      document.body.classList.remove('print-table-only');
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
    setTimeout(restore, 1000);
  }

  return { exportCSV, printTable };
})();
