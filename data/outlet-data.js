/* DATA CONTOH: 20 outlet fiktif, empat per area. Alamatnya bukan alamat sungguhan.
 * Kolom: ID Outlet, nama, kota, area, channel, type, alamat, lainnya. */
(function (rows) { const d = typeof module === 'object' && module.exports ? (module.exports = require('./work-data.js')) : window.SIM_WORK_DATA; const t = new Date(); d.outlets = rows; d.outletsAt = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; })([
  ['1', 'KEDAI LANGIT BIRU', 'Jakarta Selatan', 'Jabodetabek', 'ON Trade', 'Kafe', 'Jl. Contoh Raya No. 1', { provinsi: 'DKI Jakarta', jam: '10.00–22.00 WIB' }],
  ['2', 'RUANG TEMU CAFE', 'Bekasi', 'Jabodetabek', 'ON Trade', 'Kafe', 'Jl. Contoh Raya No. 2', { provinsi: 'Jabar', jam: '09.00–22.00 WIB' }],
  ['3', 'TOKO SEGAR JAYA', 'Depok', 'Jabodetabek', 'OFF Trade', 'Toko Retail', 'Jl. Contoh Raya No. 3', { provinsi: 'Jabar', jam: '08.00–21.00 WIB' }],
  ['4', 'RESTO DAUN HIJAU', 'Tangerang', 'Jabodetabek', 'ON Trade', 'Restoran', 'Jl. Contoh Raya No. 4', { provinsi: 'Banten', jam: '10.00–22.00 WIB' }],
  ['5', 'SAUNG CERIA', 'Bandung', 'Jawa Barat', 'ON Trade', 'Restoran', 'Jl. Contoh Raya No. 5', { provinsi: 'Jabar', jam: '10.00–22.00 WIB' }],
  ['6', 'KOPI KABUT PAGI', 'Cimahi', 'Jawa Barat', 'ON Trade', 'Kafe', 'Jl. Contoh Raya No. 6', { provinsi: 'Jabar', jam: '07.00–21.00 WIB' }],
  ['7', 'MINI MART PELANGI', 'Garut', 'Jawa Barat', 'OFF Trade', 'Minimarket', 'Jl. Contoh Raya No. 7', { provinsi: 'Jabar', jam: '07.00–22.00 WIB' }],
  ['8', 'TERAS BUNGA', 'Bandung', 'Jawa Barat', 'ON Trade', 'Kafe', 'Jl. Contoh Raya No. 8', { provinsi: 'Jabar' }],
  ['9', 'OMAH RASA', 'Semarang', 'Jawa Tengah', 'ON Trade', 'Restoran', 'Jl. Contoh Raya No. 9', { provinsi: 'Jateng', jam: '10.00–22.00 WIB' }],
  ['10', 'WARUNG CAHAYA', 'Solo', 'Jawa Tengah', 'ON Trade', 'Kantin', 'Jl. Contoh Raya No. 10', { provinsi: 'Jateng', jam: '08.00–20.00 WIB' }],
  ['11', 'POJOK MANIS', 'Semarang', 'Jawa Tengah', 'ON Trade', 'Kafe', 'Jl. Contoh Raya No. 11', { provinsi: 'Jateng', jam: '10.00–22.00 WIB' }],
  ['12', 'TOKO MAKMUR SENTOSA', 'Salatiga', 'Jawa Tengah', 'OFF Trade', 'Toko Retail', 'Jl. Contoh Raya No. 12', { provinsi: 'Jateng' }],
  ['13', 'DAPUR OMBAK', 'Surabaya', 'Jawa Timur', 'ON Trade', 'Restoran', 'Jl. Contoh Raya No. 13', { provinsi: 'Jatim', jam: '10.00–23.00 WIB' }],
  ['14', 'KEDAI BINTANG TIMUR', 'Surabaya', 'Jawa Timur', 'ON Trade', 'Kafe', 'Jl. Contoh Raya No. 14', { provinsi: 'Jatim', jam: '09.00–22.00 WIB' }],
  ['15', 'RESTO TAMAN KOTA', 'Malang', 'Jawa Timur', 'ON Trade', 'Restoran', 'Jl. Contoh Raya No. 15', { provinsi: 'Jatim', jam: '10.00–22.00 WIB' }],
  ['16', 'SWALAYAN MENTARI PAGI', 'Gresik', 'Jawa Timur', 'OFF Trade', 'Supermarket', 'Jl. Contoh Raya No. 16', { provinsi: 'Jatim' }],
  ['17', 'WARUNG PASIR PUTIH', 'Denpasar', 'Bali', 'ON Trade', 'Restoran', 'Jl. Contoh Raya No. 17', { provinsi: 'Bali', jam: '10.00–22.00 WITA' }],
  ['18', 'KAFE ANGIN LAUT', 'Badung', 'Bali', 'ON Trade', 'Kafe', 'Jl. Contoh Raya No. 18', { provinsi: 'Bali', jam: '09.00–23.00 WITA' }],
  ['19', 'RESTO TERAS SAWAH', 'Gianyar', 'Bali', 'ON Trade', 'Restoran', 'Jl. Contoh Raya No. 19', { provinsi: 'Bali' }],
  ['20', 'TOKO OLEH CERIA', 'Denpasar', 'Bali', 'OFF Trade', 'Toko Retail', 'Jl. Contoh Raya No. 20', { provinsi: 'Bali' }]
]);
