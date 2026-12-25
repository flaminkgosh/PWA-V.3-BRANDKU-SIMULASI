/* DATA CONTOH: jadwal Online Meeting, dihitung dari hari ini. Link Meet dan rekamannya simulasi. */
(function () {
  const now = new Date(), H = 36e5, at = (n, h) => { const d = new Date(now); d.setDate(d.getDate() + n); d.setHours(h, 0, 0, 0); return d.getTime(); };
  const add = (title, start, rec, meet = 'https://meet.google.com/') => ({ title, start, end: start + H, meet: rec == null ? meet : '', recordings: rec ? ['media/rekaman-contoh.mp4'] : [] });
  const h = now.getHours(), next = h < 9 ? at(0, 10) : h < 15 ? at(0, 16) : h < 19 ? at(0, 20) : at(1, 10), rows = [];
  for (let k = 8; k >= 1; k--) rows.push(add(k % 4 === 0 ? 'Evaluasi Bulanan' : 'Meeting Mingguan Semua Area', at(-7 * k, 10), k % 3 !== 0));
  rows.push(add('Meeting Mingguan Semua Area', next));
  [4, 7, 11, 14, 21, 28].forEach(k => rows.push(add(k % 7 ? 'Briefing PIC Area' : 'Meeting Mingguan Semua Area', at(k, 10))));
  window.SIM_MEETINGS = { snapshot: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`, rows };
})();
