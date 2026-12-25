/* DATA CONTOH: staff, SPG, event, design request, file design, dan produk. Semua fiktif.
 * Nomor HP memakai awalan 0800-0000 dan email memakai example.com, jadi tidak menuju orang sungguhan.
 * Tanggal dihitung dari hari ini supaya simulasi selalu terlihat baru. */
(function (B) {
  const P = B.produk, two = n => String(n).padStart(2, '0');
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`; };
  const rows = [], hp = n => `0800-0000-${String(n).padStart(4, '0')}`;

  /* ---------- 10 staff: 5 Nasional dan 5 PIC Area ---------- */
  const STAFF = [
    ['Surya', 'National', 'Sales Manager', 'surya'],
    ['Kartika', 'National', 'Marketing Manager', 'kartika'],
    ['Melati', 'National', 'Finance · Head Office', 'melati'],
    ['Galih', 'National', 'Finance', 'galih'],
    ['Bagus', 'National', 'Logistik', 'bagus'],
    ['Raka', 'Jabodetabek', 'Representative Principal · Sales', 'raka'],
    ['Kirana', 'Jawa Barat', 'Representative Principal · Sales', 'kirana'],
    ['Dimas', 'Jawa Tengah', 'Representative Principal · Sales', 'dimas'],
    ['Laras', 'Jawa Timur', 'Representative Principal · Sales', 'laras'],
    ['Wira', 'Bali', 'Representative Principal · Sales', 'wira']
  ];
  /* ---------- 10 SPG: dua orang per PIC ---------- */
  const SPG = [
    ['Nadia', 'Jakarta Selatan', 'Raka - Jabodetabek', 'Reguler', 420],
    ['Intan', 'Bekasi', 'Raka - Jabodetabek', 'Probation', 48],
    ['Maya', 'Bandung', 'Kirana - Jawa Barat', 'Reguler', 365],
    ['Wulan', 'Cimahi', 'Kirana - Jawa Barat', 'Reguler', 210],
    ['Tiara', 'Semarang', 'Dimas - Jawa Tengah', 'Reguler', 298],
    ['Sekar', 'Solo', 'Dimas - Jawa Tengah', 'Probation', 62],
    ['Bella', 'Surabaya', 'Laras - Jawa Timur', 'Probation', 85],
    ['Laila', 'Surabaya', 'Laras - Jawa Timur', 'Reguler', 512],
    ['Vira', 'Denpasar', 'Wira - Bali', 'Reguler', 333],
    ['Yasmin', 'Badung', 'Wira - Bali', 'Probation', 30]
  ];
  STAFF.forEach(([nama, area, sub, mail], i) => {
    const base = { photo: `photos/staff-${two(i + 1)}.webp`, name: `${nama} - ${area}`, phone: hp(i + 1), email: `${mail}@example.com`, alias: nama, status: 'Aktif', area: [area], leader: [] };
    rows.push({ kind: 'staff', id: `st${two(i + 1)}`, ...base, sub });
    if (area !== 'National') rows.push({ kind: 'pic', id: `pc${two(i + 1)}`, ...base, sub: 'Representative Principal', team: SPG.filter(s => s[2] === base.name).map(s => s[0]) });
  });
  SPG.forEach(([nama, city, leader, sub, hari], i) => rows.push({
    kind: 'spg', id: `sp${two(i + 1)}`, photo: `photos/spg-${two(i + 1)}.webp`, name: nama, phone: hp(i + 101), email: `${nama.toLowerCase()}.spg@example.com`, fullName: `${nama} Simulasi`,
    joined: day(-hari), workDay: `${hari} hari`, status: 'Aktif', area: [leader.split(' - ')[1].toUpperCase()], city, leader: [leader], sub
  }));

  /* ---------- event ---------- */
  [
    ['Festival Minuman Segar', 'Raka - Jabodetabek', 'Jakarta Selatan', 'KEDAI LANGIT BIRU', 21, 'Band Contoh', ['Nadia']],
    ['Akhir Pekan Akustik', 'Laras - Jawa Timur', 'Surabaya', 'DAPUR OMBAK', 16, 'Trio Akustik Contoh', ['Bella']],
    ['Pasar Kreatif Kota', 'Kirana - Jawa Barat', 'Bandung', 'SAUNG CERIA', 10, 'Komunitas Contoh', ['Maya', 'Wulan']],
    ['Senja di Pantai', 'Wira - Bali', 'Badung', 'KAFE ANGIN LAUT', 5, 'DJ Contoh', ['Yasmin']],
    ['Kopi Pagi Bersama', 'Dimas - Jawa Tengah', 'Semarang', 'OMAH RASA', 2, 'Bincang Komunitas', ['Tiara']],
    ['Nonton Bareng Seru', 'Laras - Jawa Timur', 'Malang', 'RESTO TAMAN KOTA', -6, 'MC Contoh', ['Laila']],
    ['Promo Beli 2 Gratis 1', 'Raka - Jabodetabek', 'Bekasi', 'RUANG TEMU CAFE', -13, 'Tanpa talent', ['Intan']],
    ['Ulang Tahun Outlet', 'Dimas - Jawa Tengah', 'Solo', 'WARUNG CAHAYA', -22, 'Band Contoh', ['Sekar']],
    ['Lomba Racik Minuman', 'Kirana - Jawa Barat', 'Cimahi', 'KOPI KABUT PAGI', -31, 'Juri Contoh', ['Wulan']],
    ['Bazar Sore', 'Wira - Bali', 'Denpasar', 'WARUNG PASIR PUTIH', -40, 'Musik Jalanan', ['Vira']],
    ['Sampling Kampus', 'Raka - Jabodetabek', 'Depok', 'TOKO SEGAR JAYA', -52, 'Tanpa talent', ['Nadia', 'Intan']],
    ['Malam Komunitas', 'Laras - Jawa Timur', 'Surabaya', 'KEDAI BINTANG TIMUR', -64, 'Stand Up Contoh', ['Laila']]
  ].forEach(([name, master, city, outlet, n, guest, regular], i) => rows.push({
    kind: 'event', id: `ev${two(i + 1)}`, photo: `photos/event-${two(i + 1)}.webp`, name, master, leader: master, area: master.split(' - ')[1], city, outlet, date: day(n), guest, regular,
    notes: i % 3 === 0 ? { 'Bottle Support': 'Ada', 'Budget Support': 'Ada' } : i % 3 === 1 ? { 'Bottle Sampling': 'Ada' } : {}
  }));

  /* ---------- design request ---------- */
  const all = P.map(p => p.nama).join(', ');
  [
    ['Flyer Sosmed', 'KEDAI LANGIT BIRU', 'Jakarta Selatan', 'Raka - Jabodetabek', 'Progress', 6, '1080 x 1350 px', 'Festival Minuman Segar'],
    ['Tencard', 'DAPUR OMBAK', 'Surabaya', 'Laras - Jawa Timur', 'Progress', 4, 'A5', 'Menu Baru Minggu Ini'],
    ['Poster', 'KAFE ANGIN LAUT', 'Badung', 'Wira - Bali', 'Progress', 3, '40 x 60 cm', 'Senja di Pantai'],
    ['Banner', 'SAUNG CERIA', 'Bandung', 'Kirana - Jawa Barat', 'Selesai', -3, '3 x 1 m', 'Pasar Kreatif Kota'],
    ['Flyer Print', 'OMAH RASA', 'Semarang', 'Dimas - Jawa Tengah', 'Selesai', -9, 'A5', 'Kopi Pagi Bersama'],
    ['Roll Banner', 'RUANG TEMU CAFE', 'Bekasi', 'Raka - Jabodetabek', 'Selesai', -15, '60 x 160 cm', 'Beli 2 Gratis 1'],
    ['Branding Outlet', 'RESTO TAMAN KOTA', 'Malang', 'Laras - Jawa Timur', 'Selesai', -24, '4 x 2 m', 'Segar Setiap Hari'],
    ['Tencard', 'WARUNG PASIR PUTIH', 'Denpasar', 'Wira - Bali', 'Selesai', -38, 'A5', 'Paket Hemat Bertiga']
  ].forEach(([sub, outlet, city, leader, status, n, ukuran, head], i) => rows.push({
    kind: 'design', id: `ds${two(i + 1)}`, photo: `photos/design-${two(i + 1)}.webp`, name: `${sub} - ${outlet} - ${city}`, created: day(n - 7) + 'T10:00:00', leader: [leader], city, outlet, status, date: day(n),
    file: `photos/design-${two(i + 1)}.webp`, sub, folder: '', notes: { Ukuran: ukuran, 'Headline Text': head, 'Isi Materi': 'Contoh isi materi: detail promo, tanggal, jam, dan alamat outlet.', ['Produk ' + B.nama]: i % 2 ? `${P[0].nama}, ${P[6].nama}` : all, 'Keterangan Tambahan': '' }
  }));

  /* ---------- file design ---------- */
  const lib = (name, category, photo, specs) => rows.push({ kind: 'library', id: `lb${two(rows.filter(r => r.kind === 'library').length + 1)}`, photo, name, category, specs, sub: Object.values(specs).join(' · '), file: photo });
  [
    ['Banner E-Commerce - Outlet', 'Digital', '1920 x 1080', 'Horizontal'], ['Flyer Sosmed - Outlet', 'Digital', '1080 x 1350', 'Vertical'], ['Instagram Story - Sosial Media', 'Digital', '1080 x 1920', 'Vertical'],
    ['Tencard - Outlet', 'Print', 'A5', 'Vertical'], ['Poster - Outlet', 'Print', '40 x 60', 'Vertical'], ['Kartu Nama - Team', 'Print', '85 x 55', 'Horizontal'],
    ['Neck Tag Botol - PoSM', 'Print', '54 x 104', 'Vertical'], ['Roll Banner - PoSM', 'Print', '60 x 160', 'Vertical'], ['Umbul-Umbul - PoSM', 'Print', '60 x 170', 'Vertical'],
    ['Flyer Lowongan SPG - Team', 'Digital', '1080 x 1350', 'Vertical'], ['Spanduk - Outlet', 'Print', '300 x 100', 'Horizontal'], ['ID Card - Team', 'Print', '54 x 86', 'Vertical']
  ].forEach(([n, jenis, ukuran, arah], i) => lib(n, 'Template', `media/template-${two(i + 1)}.webp`, { 'Jenis Design': jenis, Ukuran: ukuran, Orientasi: arah }));
  [['LOGO UTAMA', 'media/logo.png'], ['LOGO PUTIH', 'media/logo-latar.webp'], ['BOTOL', 'media/slide3.webp'], ['WARNA', 'media/slide4.webp'], ['PATTERN', 'media/pattern.webp'], ['FONT', 'media/slide2.webp'], ['BRAND BOOK', 'media/slide0.webp'], ['VIDEO BRAND', 'media/slide15.webp']]
    .forEach(([n, f]) => lib(n, 'Brand', f, { Platform: 'Brand' }));
  ['BELI 2 GRATIS 1', 'PAKET HEMAT BERTIGA', 'DISKON AKHIR PEKAN', 'GRATIS CAMILAN', 'HADIAH LANGSUNG', 'HARGA PEMBUKAAN'].forEach((n, i) => lib(n, 'Promo', `media/promo-${two(i + 1)}.webp`, { Tahun: String(new Date().getFullYear() - (i > 3 ? 1 : 0)) }));

  /* ---------- produk ---------- */
  P.forEach((p, i) => rows.push({ kind: 'prod', id: `pr${two(i + 1)}`, photo: `media/produk-${i + 1}.webp`, name: `${B.nama} ${p.nama}`, category: p.kategori, variant: p.varian, price: p.harga, detail: p.detail, sub: `${B.ukuranProduk} · Tanpa alkohol`, file: `media/produk-${i + 1}.webp`,
    notes: { Rasa: p.rasa, 'Saran Penyajian': p.saji, 'Tinggi botol': '21 cm', Produsen: 'PT Contoh Minuman Segar', 'Lokasi produksi': 'Indonesia', 'Izin edar': 'CONTOH-0000' + (i + 1) } }));

  /* ---------- T-Shirt ---------- */
  const TEE = ['Gelombang', 'Matahari Pagi', 'Gelembung Soda', 'Biji Kopi', 'Kotak Warna', 'Garis Kota'];
  const apparel = TEE.map((name, i) => { const f = (c, r) => `media/kaos-${i + 1}-${c}-${r}.webp`, v = c => ({ Mockup: f(c, 'mockup'), Talent: f(c, 'talent'), Split: f(c, 'split') }); return { id: i + 1, name, art: `media/kaos-${i + 1}-design.webp`, v: { BLACK: v('hitam'), PUTIH: v('putih') } }; });

  const each = u => P.map(p => `- ${p.nama} : ${u}`).join('\n');
  const endReport = `END OF REPORT\n\nNama Lokasi : \nHari / Tanggal :\nNama BA : \nTeam Leader : \nActivity / Event : \nTotal Table isi :\nTOTAL KONSUMEN :\n\nDETAIL PRICE :\n\n${each('')}\n\nCOMPETITOR ACTIVITY\n\n============================\n\nREPORT\n\nSTOK PRODUCT\n\n${each('Botol')}\n\nTOTAL SAMPLING\n\n${each('cup')}\n\nDETAIL SALES OUT\n\n${each('Botol')}\n- TOTAL SALES OUT : Botol`;
  const out = { snapshot: day(0), areas: ['BALI', 'JABODETABEK', 'JAWA BARAT', 'JAWA TENGAH', 'JAWA TIMUR', 'NATIONAL'], rows, apparel, endReport };
  if (typeof module === 'object' && module.exports) module.exports = out; else window.SIM_DATA = out;
})(typeof module === 'object' && module.exports ? require('./brand.js') : window.SIM_BRAND);
