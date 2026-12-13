/**
 * SIG KESEHATAN KABUPATEN PATI — Sumber data tunggal.
 * Sumber: tabel atribut QGIS layer batas kecamatan (21 fitur), edisi Juli 2026.
 * Urutan nilai: medis, perawat, bidan, farmasi, klinik.
 * Total tenaga = medis + perawat + bidan + farmasi. Klinik = fasilitas, TIDAK dijumlahkan.
 */
window.SIG_DATA = (function () {
  'use strict';

  const RAW = [
    { kecamatan: 'Sukolilo',      medis: 16,  perawat: 40,  bidan: 57,  farmasi: 18,  klinik: 1 },
    { kecamatan: 'Kayen',         medis: 72,  perawat: 145, bidan: 82,  farmasi: 33,  klinik: 2 },
    { kecamatan: 'Tambakromo',    medis: 8,   perawat: 20,  bidan: 37,  farmasi: 17,  klinik: 0 },
    { kecamatan: 'Winong',        medis: 24,  perawat: 46,  bidan: 59,  farmasi: 21,  klinik: 2 },
    { kecamatan: 'Pucakwangi',    medis: 10,  perawat: 36,  bidan: 40,  farmasi: 17,  klinik: 0 },
    { kecamatan: 'Jaken',         medis: 7,   perawat: 21,  bidan: 32,  farmasi: 13,  klinik: 0 },
    { kecamatan: 'Batangan',      medis: 9,   perawat: 31,  bidan: 27,  farmasi: 20,  klinik: 1 },
    { kecamatan: 'Juwana',        medis: 73,  perawat: 110, bidan: 79,  farmasi: 65,  klinik: 6 },
    { kecamatan: 'Jakenan',       medis: 13,  perawat: 36,  bidan: 38,  farmasi: 18,  klinik: 1 },
    { kecamatan: 'Pati',          medis: 424, perawat: 817, bidan: 232, farmasi: 269, klinik: 27 },
    { kecamatan: 'Gabus',         medis: 31,  perawat: 41,  bidan: 53,  farmasi: 33,  klinik: 2 },
    { kecamatan: 'Margorejo',     medis: 13,  perawat: 325, bidan: 65,  farmasi: 70,  klinik: 6, flag: 'perlu diperiksa kembali' },
    { kecamatan: 'Gembong',       medis: 22,  perawat: 31,  bidan: 25,  farmasi: 14,  klinik: 1 },
    { kecamatan: 'Tlogowungu',    medis: 22,  perawat: 18,  bidan: 27,  farmasi: 14,  klinik: 2 },
    { kecamatan: 'Wedarijaksa',   medis: 18,  perawat: 28,  bidan: 51,  farmasi: 21,  klinik: 2 },
    { kecamatan: 'Margoyoso',     medis: 89,  perawat: 136, bidan: 69,  farmasi: 57,  klinik: 2 },
    { kecamatan: 'Gunungwungkal', medis: 7,   perawat: 14,  bidan: 28,  farmasi: 72,  klinik: 1 },
    { kecamatan: 'Cluwak',        medis: 16,  perawat: 33,  bidan: 33,  farmasi: 20,  klinik: 1 },
    { kecamatan: 'Tayu',          medis: 133, perawat: 237, bidan: 91,  farmasi: 72,  klinik: 2 },
    { kecamatan: 'Dukuhseti',     medis: 10,  perawat: 12,  bidan: 26,  farmasi: 15,  klinik: 0 },
    { kecamatan: 'Trangkil',      medis: 50,  perawat: 79,  bidan: 70,  farmasi: 30,  klinik: 1 }
  ];

  const PROFESSIONS = [
    { key: 'medis',   label: 'Medis' },
    { key: 'perawat', label: 'Perawat' },
    { key: 'bidan',   label: 'Bidan' },
    { key: 'farmasi', label: 'Farmasi' }
  ];

  const rows = RAW.map((r, i) => {
    if (!r.kecamatan || !['medis', 'perawat', 'bidan', 'farmasi', 'klinik'].every((key) => Number.isInteger(r[key]) && r[key] >= 0)) {
      throw new Error('Dataset tidak valid pada baris ' + (i + 1));
    }
    const total = r.medis + r.perawat + r.bidan + r.farmasi;
    return Object.assign({ no: i + 1, total: total }, r);
  });

  const sum = (key) => rows.reduce((a, r) => a + r[key], 0);

  const totals = {
    kecamatan: rows.length,
    medis: sum('medis'),
    perawat: sum('perawat'),
    bidan: sum('bidan'),
    farmasi: sum('farmasi'),
    klinik: sum('klinik'),
    tenaga: sum('total')
  };

  // Rata-rata per kategori
  const averages = {
    medis: totals.medis / totals.kecamatan,
    perawat: totals.perawat / totals.kecamatan,
    bidan: totals.bidan / totals.kecamatan,
    farmasi: totals.farmasi / totals.kecamatan,
    klinik: totals.klinik / totals.kecamatan,
    tenaga: totals.tenaga / totals.kecamatan,
    total: totals.tenaga / totals.kecamatan
  };

  // Korelasi Pearson klinik vs total tenaga (deskriptif)
  function pearson(xs, ys) {
    const n = xs.length;
    const mx = xs.reduce((a, b) => a + b, 0) / n;
    const my = ys.reduce((a, b) => a + b, 0) / n;
    let num = 0, dx = 0, dy = 0;
    for (let i = 0; i < n; i++) {
      num += (xs[i] - mx) * (ys[i] - my);
      dx += (xs[i] - mx) ** 2;
      dy += (ys[i] - my) ** 2;
    }
    return dx && dy ? num / Math.sqrt(dx * dy) : 0;
  }

  const x = rows.map(r => r.klinik);
  const y = rows.map(r => r.total);
  const r = pearson(x, y);
  const slope = (() => {
    const mx = x.reduce((a, b) => a + b, 0) / x.length;
    const my = y.reduce((a, b) => a + b, 0) / y.length;
    let num = 0, den = 0;
    for (let i = 0; i < x.length; i++) { num += (x[i] - mx) * (y[i] - my); den += (x[i] - mx) ** 2; }
    return den ? num / den : 0;
  })();
  const intercept = (y.reduce((a, b) => a + b, 0) / y.length) - slope * (x.reduce((a, b) => a + b, 0) / x.length);

  const correlation = { r: r, r2: r * r, slope: slope, intercept: intercept };

  const sortedByTenaga = rows.slice().sort((a, b) => b.total - a.total);
  const zeroKlinik = rows.filter(row => row.klinik === 0).map(row => row.kecamatan);
  const flagged = rows.filter(row => row.flag);

  // Konfigurasi — ubah di sini saja. Kosongkan string untuk menyembunyikan.
  const INFO = {
    instansi: 'Universitas PGRI Semarang (UPGRIS)',
    mataKuliah: 'Sistem Informasi Geografis',
    email: ''
  };

  const TEAM = [
    { nama: 'Affan Affandi', peran: 'Peneliti', inisial: 'AA', npm: '24670067', prodi: 'Informatika' }
  ];

  const CONTACT_EMAIL = '';

  return {
    rows: rows,
    raw: RAW,
    professions: PROFESSIONS,
    totals: totals,
    averages: averages,
    correlation: correlation,
    sortedByTenaga: sortedByTenaga,
    zeroKlinik: zeroKlinik,
    flagged: flagged,
    info: INFO,
    team: TEAM,
    contactEmail: CONTACT_EMAIL,
    source: 'Tabel atribut QGIS layer batas kecamatan (21 fitur), edisi Juli 2026.'
  };
})();
