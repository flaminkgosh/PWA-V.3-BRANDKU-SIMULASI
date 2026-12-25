/* DATA CONTOH untuk Memo Recon, PoSM, dan kerja SPG. Semua fiktif. */
(function (B, make) { const d = make(B); if (typeof module === 'object' && module.exports) module.exports = d; else window.SIM_WORK_DATA = d; })(typeof module === 'object' && module.exports ? require('./brand.js') : window.SIM_BRAND, B => ({
  /* Nomor outlet yang memakai kontrak contoh. Daftarnya ada di outlet-data.js. */
  contoh: Array.from({ length: 20 }, (_, i) => String(i + 1)),
  idLama: {},
  companies: ['PT CONTOH MAKMUR SATU', 'PT CONTOH RASA NUSANTARA', 'PT CONTOH KULINER KOTA', 'CV CONTOH JAYA BERSAMA', 'UD CONTOH SUMBER SEGAR'],
  /* kode, nama, kategori, satuan, harga (0 = belum diisi), beredar, stok, ikon */
  posm: [
    ['BOOTH', `BOOTH PORTABLE ${B.nama}`, 'Inventaris', 'SET', 8500000, 6, 4, 'store'],
    ['COOLER', 'COOLER BOX DISPLAY', 'Inventaris', 'UNIT', 2750000, 9, 3, 'package'],
    ['NEONBOX', `NEON BOX ${B.nama} 60X60CM`, 'Inventaris', 'PCS', 950000, 14, 7, 'lamp'],
    ['GLORIFIER', `GLORIFIER BOTOL ${B.nama}`, 'Inventaris', 'PCS', 325000, 11, 6, 'lamp'],
    ['TV50', 'TV 50 INCH', 'Inventaris', 'UNIT', 4500000, 2, 0, 'tv'],
    ['ROLLUP', 'ROLL BANNER 60X160CM', 'Inventaris', 'PCS', 275000, 18, 9, 'presentation'],
    ['GELAS', `GELAS ${B.nama}`, 'Merchandise', 'PCS', 12000, 640, 360, 'glass-water'],
    ['TUMBLER', `TUMBLER ${B.nama}`, 'Merchandise', 'PCS', 45000, 120, 88, 'glass-water'],
    ['TOPIH', 'TOPI HITAM', 'Merchandise', 'PCS', 35000, 96, 45, 'gift'],
    ['TOPIP', 'TOPI PUTIH', 'Merchandise', 'PCS', 35000, 90, 0, 'gift'],
    ['KAOSL', `KAOS ${B.nama} L`, 'Merchandise', 'PCS', 55000, 210, 130, 'shirt'],
    ['KAOSXL', `KAOS ${B.nama} XL`, 'Merchandise', 'PCS', 58000, 144, 64, 'shirt'],
    ['JAKET', `JAKET ${B.nama} L`, 'Merchandise', 'PCS', 165000, 24, 12, 'shirt'],
    ['SERAGAM', 'SERAGAM SPG M', 'Merchandise', 'PCS', 120000, 22, 10, 'shirt'],
    ['PIN', `PIN ${B.nama}`, 'Merchandise', 'PCS', 5000, 180, 150, 'gift'],
    ['TOTE', 'TOTE BAG KANVAS', 'Merchandise', 'PCS', 18000, 260, 200, 'gift']
  ]
}));
