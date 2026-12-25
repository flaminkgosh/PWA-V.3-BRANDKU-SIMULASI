# PWA V.3 BRANDKU SIMULASI

Aplikasi contoh untuk tim marketing dan SPG. Semua orang, nomor, outlet, event, dan produk di sini fiktif. Fotonya ilustrasi.

## Membuka aplikasi

Klik dua kali `index.html`. Untuk memasangnya di HP, aplikasi perlu dibuka dari alamat web (https).

Tekan **Masuk dengan Google**, lalu pilih akun contoh. Tidak perlu kata sandi. Isian email hanya tampilan dan dikunci.

| Peran | Email |
| --- | --- |
| Admin Aplikasi | admin@example.com |
| Manager (penyetuju 1 dan 2) | surya@example.com, kartika@example.com |
| Finance, Head Office (penyetuju 3) | melati@example.com |
| Finance (hanya melihat) | galih@example.com |
| Logistik | bagus@example.com |
| PIC Area | raka@, kirana@, dimas@, laras@, wira@example.com |
| SPG | nadia.spg@, intan.spg@, maya.spg@, wulan.spg@, tiara.spg@, sekar.spg@, bella.spg@, laila.spg@, vira.spg@, yasmin.spg@example.com |

## Yang perlu diketahui

- Isian hanya tersimpan di browser yang dipakai. Data tidak berpindah ke perangkat lain.
- Tombol WhatsApp, telepon, email, peta, kalender, dan Google Meet hanya menampilkan pesan simulasi.
- Ini simulasi, bukan sistem dengan keamanan sungguhan. Jangan isi data pribadi atau kata sandi asli.
- Tanggal contoh mengikuti hari ini.

## Mengganti brand

1. Ubah `data/brand.js`: nama, warna, 7 produk, penyetuju, gudang.
2. Ubah nama aplikasi di `index.html` (bagian `<title>`) dan `manifest.webmanifest`.
3. Ganti gambar di `media/` dan `photos/` dengan nama file yang sama, atau buat ulang gambar contoh:
   `npm install playwright-core` lalu `node alat/buat-gambar.cjs` (perlu Node.js dan Chrome atau Edge; video perlu ffmpeg).
4. Naikkan angka `simtpl-6` di `sw.js` supaya HP yang sudah memasang aplikasi mengambil gambar baru.

## Mengganti data

| File | Isi |
| --- | --- |
| `data/preview-data.js` | staff, SPG, event, design, file design, produk, T-Shirt |
| `data/outlet-data.js` | outlet |
| `data/work-data.js` | PoSM dan nama perusahaan |
| `data/meeting-data.js` | jadwal meeting |
| `assets/work-core.js`, fungsi `seed` | memo, klaim, kunjungan, dan penjualan contoh. Nama PIC, SPG, dan outlet di sini harus sama dengan data di atas |

## Pembuat

Apps by flaminkgosh designer, www.flaminkgosh.com, 0856 0856 9766. Watermark (tepi bawah di HP dan tablet, di dalam header pada komputer) ada di `assets/pembuat.js`.
