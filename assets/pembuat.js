/* Watermark pembuat aplikasi. Terpisah dari data/brand.js supaya tidak ikut berubah saat brand diganti.
 * HP dan tablet: garis di tepi bawah. Komputer: di dalam header, sebaris dengan nama brand. Selalu di lapisan paling atas. */
(function () {
  const P = { nama: 'flaminkgosh designer', situs: 'www.flaminkgosh.com', telp: '0856 0856 9766' };
  const web = `<a href="https://${P.situs}" target="_blank" rel="noopener">${P.situs}</a>`, telp = `<a href="https://wa.me/62${P.telp.replace(/\D/g, '').slice(1)}" target="_blank" rel="noopener" aria-label="WhatsApp ${P.telp}">${P.telp}</a>`;
  const foto = '<img src="media/pembuat.webp" alt="" width="96" height="96">';
  /* Logo di header dan halaman masuk, serta lencana di banner Beranda. */
  window.SIM_PEMBUAT = { logo: nama => `<span class="logo lgo">${foto}<span>${nama}</span></span>`, lencana: `<a class="fg-b" data-pembuat href="https://${P.situs}" target="_blank" rel="noopener" aria-label="Apps by ${P.nama}">${foto}<span><small>Apps by</small><b>${P.nama}</b></span></a>` };
  const el = document.createElement('aside');
  el.id = 'fg'; el.setAttribute('data-pembuat', ''); el.setAttribute('aria-label', 'Pembuat aplikasi');
  el.innerHTML = `${foto}<span class="t"><span>Apps by <b>${P.nama}</b></span><span class="k">${web}<i>·</i>${telp}</span></span>`;
  const bisa = 'popover' in el; if (bisa) el.popover = 'manual';
  document.body.append(el);
  const naik = () => { if (!bisa) return; try { if (el.matches(':popover-open')) el.hidePopover(); el.showPopover(); } catch { /* tetap tampil sebagai garis biasa */ } };
  naik();
  const buka = HTMLDialogElement.prototype.showModal;
  HTMLDialogElement.prototype.showModal = function () { const r = buka.call(this); naik(); return r; };
  document.addEventListener('fullscreenchange', naik);

  /* Komputer: cari ruang kosong di header yang sedang tampil, lalu taruh di tengahnya. Bila sempit, teks menjadi dua baris. */
  const q = s => document.querySelector(s), tampil = e => e && e.getClientRects().length > 0;
  function kepala() {
    const kaos = q('#apparel'), pres = kaos && kaos.shadowRoot && kaos.shadowRoot.querySelector('#presentation.on .pbar');
    return [pres, q('#lb[open] .top'), q('#cam[open]') && q('#cam').firstElementChild, q('#fly[open] .fl-h'), q('.login .brand'), q('.bar')].find(tampil);
  }
  const kotak = e => { if (!/^(H1|H2|SPAN)$/.test(e.tagName) || e.classList.contains('logo')) return e.getBoundingClientRect(); const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
  const urai = e => (getComputedStyle(e).display === 'contents' ? [...e.children].flatMap(urai) : [e]); /* pembungkus tanpa kotak: ukur isinya */
  function letak() {
    if (innerWidth < 1100) { el.className = ''; el.style.cssText = ''; return; }
    const h = kepala(); if (!h) return;
    const H = h.getBoundingClientRect(), masuk = h.matches('.brand'), isi = [...h.children].flatMap(urai).filter(tampil).map(kotak).filter(r => r.width > 1).sort((x, y) => x.left - y.left);
    let kiri = H.left, L = H.left, R = H.right, luas = -1;
    [...isi, { left: H.right, right: H.right }].forEach(r => { if (r.left - kiri > luas && kiri > H.left) { luas = r.left - kiri; L = kiri; R = r.left; } kiri = Math.max(kiri, r.right); });
    const cls = (masuk || h.closest('#cam') ? 'gelap ' : ''), muat = R - L - 28; let w = 0;
    for (const m of ['', 'dua', 'mini']) { el.className = (cls + m).trim(); w = el.offsetWidth; if (w <= muat) break; }
    const tengah = (H.left + H.right) / 2 - w / 2, y = masuk ? isi[0].top + isi[0].height / 2 : H.top + H.height / 2;
    el.style.left = Math.round(Math.max(L + 14, Math.min(tengah, R - 14 - w))) + 'px'; el.style.top = Math.round(y - el.offsetHeight / 2) + 'px';
  }
  let antre = 0; const nanti = () => { if (!antre) antre = requestAnimationFrame(() => { antre = 0; letak(); }); };
  new MutationObserver(ms => { if (ms.some(m => m.target !== el)) nanti(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open', 'class'] });
  ['resize', 'click', 'keyup', 'scroll'].forEach(t => addEventListener(t, nanti, true)); if (document.fonts) document.fonts.ready.then(nanti); nanti();
})();
