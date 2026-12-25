/* PENGATURAN BRAND. Ubah file ini untuk menyesuaikan template dengan perusahaan Anda.
 * Setelah mengubah nama, warna, atau produk, buat ulang gambarnya: lihat bagian "Mengganti brand" di README.md. */
(function (b) {
  /* Teks gabungan, dihitung sendiri. */
  const p = b.penyetuju;
  b.penyetujuTeks = `${p.mgr1.nama}, ${p.mgr2.nama}, dan ${p.ho.nama}`;
  b.produk.forEach(x => { x.nama = `${x.kategori} ${x.varian}`; });
  /* Semua tombol WhatsApp lewat sini. false = hanya pesan simulasi. */
  b.bukaWa = (teks, toast) => { if (b.kontakAsli) { window.open('https://wa.me/?text=' + encodeURIComponent(teks), '_blank', 'noopener'); return true; } toast('Simulasi: pesan WhatsApp tidak dikirim'); return false; };
  b.gambar = nama => `media/produk-${Math.max(0, b.produk.findIndex(x => x.nama === nama)) + 1}.webp`;
  if (typeof module === 'object' && module.exports) module.exports = b;
  else {
    window.SIM_BRAND = b;
    const css = t => `--brand:${t.utama};--brand-2:${t.utamaTerang};--accent:${t.aksen};--accent-bg:${t.aksenLatar};--edge-2:${t.aksen}73`;
    const s = document.createElement('style');
    s.textContent = `:root{${css(b.warna.gelap)}}:root[data-theme=light]{${css(b.warna.terang)}}`;
    document.head.append(s);
  }
})({
  nama: 'BRANDKU',
  judul: 'BRANDKU Marketing',
  slogan: 'Segar setiap hari',

  /* Dipakai tombol, menu aktif, dan sorotan. */
  warna: {
    gelap: { utama: '#0e7c6b', utamaTerang: '#129a85', aksen: '#5fd6bf', aksenLatar: '#0f332d' },
    terang: { utama: '#0b6b5c', utamaTerang: '#0e8572', aksen: '#0b6b5c', aksenLatar: '#d3ece6' }
  },

  /* Tepat 7 produk, karena kolom Memo Recon dan laporan Excel berjumlah 7.
     kode: judul kolom di Excel. warna: latar kartu produk. cairan: warna isi botol pada gambar. */
  produk: [
    { kategori: 'Kopi', varian: 'Susu', kode: 'KSU', harga: 28000, warna: '#ecd3b4', cairan: '#b98556', detail: 'Kopi susu lembut dengan manis yang ringan.', rasa: 'Creamy, manis ringan', saji: 'Dingin langsung dari kulkas.' },
    { kategori: 'Kopi', varian: 'Hitam', kode: 'KHI', harga: 26000, warna: '#d3c8c0', cairan: '#4a2f22', detail: 'Kopi hitam tanpa gula dengan aroma panggang yang tegas.', rasa: 'Pekat, sedikit pahit', saji: 'Dengan es batu dan irisan jeruk.' },
    { kategori: 'Soda', varian: 'Original', kode: 'ORI', harga: 18000, warna: '#dbe5e3', cairan: '#dff1ee', detail: 'Air soda ringan dan bersih, cocok untuk campuran apa pun.', rasa: 'Bersih, segar', saji: 'Dengan es batu dan daun mint.' },
    { kategori: 'Soda', varian: 'Blueberry', kode: 'BLU', harga: 20000, warna: '#cfd3f2', cairan: '#5a63c7', detail: 'Soda dengan rasa blueberry yang segar.', rasa: 'Blueberry', saji: 'Dingin, dengan buah beku.' },
    { kategori: 'Soda', varian: 'Stroberi', kode: 'STR', harga: 20000, warna: '#f5cdd0', cairan: '#e2596a', detail: 'Soda dengan rasa stroberi manis asam.', rasa: 'Stroberi', saji: 'Dingin, dengan irisan stroberi.' },
    { kategori: 'Soda', varian: 'Leci', kode: 'LEC', harga: 20000, warna: '#f6dbe6', cairan: '#f0a9c4', detail: 'Soda dengan rasa leci yang manis lembut.', rasa: 'Leci', saji: 'Dingin, dengan buah leci.' },
    { kategori: 'Soda', varian: 'Jeruk', kode: 'JRK', harga: 20000, warna: '#fbd9b0', cairan: '#f4982f', detail: 'Soda dengan rasa jeruk yang cerah.', rasa: 'Jeruk', saji: 'Dingin, dengan irisan jeruk.' }
  ],
  ukuranProduk: '330 ml',
  nilaiBotol: 20000,              /* nilai tetap per botol support di Memo Recon */

  /* Email akun harus sama dengan yang ada di data/preview-data.js. */
  adminEmail: 'admin@example.com',
  tim: {
    Manager: ['surya@example.com', 'kartika@example.com'],
    Finance: ['melati@example.com', 'galih@example.com'],
    Logistik: ['bagus@example.com']
  },
  penyetuju: {
    mgr1: { email: 'surya@example.com', nama: 'Surya' },
    mgr2: { email: 'kartika@example.com', nama: 'Kartika' },
    ho: { email: 'melati@example.com', nama: 'Head Office' }   /* juga mengisi Realisasi dan bukti transfer */
  },

  gudang: ['Jakarta', 'Surabaya'],
  bantuan: { nama: 'Bagus - National', jabatan: 'Bantuan aplikasi', wa: '0800-0000-0005' },

  /* false: tombol WhatsApp, telepon, email, dan Google Meet hanya menampilkan pesan simulasi.
     Ubah menjadi true hanya bila semua nomor dan email di data sudah milik Anda sendiri. */
  kontakAsli: false
});
