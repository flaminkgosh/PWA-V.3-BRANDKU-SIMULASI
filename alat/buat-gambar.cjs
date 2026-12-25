/* Membuat ulang semua gambar, PDF, dan video contoh dari pengaturan di data/brand.js.
 * Semua gambar digambar dengan kode; tidak ada foto orang sungguhan.
 * Perlu: Node.js, Google Chrome atau Microsoft Edge, dan paket playwright-core (npm install playwright-core).
 * Video memakai ffmpeg; tanpa ffmpeg video lama dibiarkan.
 * Jalankan dari folder template: node alat/buat-gambar.cjs
 * Sebagian saja: node alat/buat-gambar.cjs "template|promo" (pola nama file, atau pdf, mp4) */
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const ROOT = path.resolve(__dirname, '..'), B = require('../data/brand.js'), D = require('../data/preview-data.js');
const P = B.produk, C1 = B.warna.terang.utama, C2 = B.warna.gelap.utamaTerang, MINT = B.warna.terang.aksenLatar, CREAM = '#fbf5e9', INK = '#16302b', SUN = '#f6b445', CORAL = '#ef7d5b';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const b64 = f => fs.readFileSync(path.join(ROOT, f)).toString('base64');
const CSS = `@font-face{font-family:Bebas;src:url(data:font/woff2;base64,${b64('assets/fonts/bebas.woff2')})}@font-face{font-family:Jakarta;font-weight:200 800;src:url(data:font/woff2;base64,${b64('assets/fonts/jakarta.woff2')})}
*{box-sizing:border-box;margin:0}body{font-family:Jakarta;color:${INK}}h1,h2,h3{text-wrap:balance;font-family:Bebas;font-weight:400;line-height:.95;letter-spacing:.01em}svg{display:block}.f{position:relative;overflow:hidden}.a{position:absolute}`;
let uid = 0;

/* ---------- bahan gambar ---------- */
const mark = (bg, fg) => `<rect width="200" height="200" rx="58" fill="${bg}"/><path d="M100 34c26 34 46 58 46 84a46 46 0 0 1-92 0c0-26 20-50 46-84z" fill="${fg}"/><circle cx="84" cy="122" r="13" fill="${bg}"/><circle cx="112" cy="104" r="8" fill="${bg}"/><circle cx="110" cy="136" r="6" fill="${bg}"/>`;
const logo = (ink, bg, fg, w) => `<svg width="${w}" viewBox="0 0 ${230 + B.nama.length * 78} 200"><g>${mark(bg, fg)}</g><text x="228" y="166" font-family="Bebas" font-size="188" fill="${ink}" textLength="${B.nama.length * 76}" lengthAdjust="spacingAndGlyphs">${esc(B.nama)}</text></svg>`;
const logoW = w => logo('#fff', '#fff', C1, w), logoC = w => logo(INK, C1, '#fff', w);
/* Botol 200 x 620 */
function bottle(p, h, extra = '') {
  const g = 'g' + ++uid;
  return `<svg height="${h}" viewBox="0 0 200 620" style="${extra}"><defs><linearGradient id="${g}"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".22" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>
  <path d="M78 60h44v84c0 34 48 52 48 112v318c0 22-14 34-34 34H64c-20 0-34-12-34-34V256c0-60 48-78 48-112z" fill="${p.cairan}"/><rect x="72" y="14" width="56" height="54" rx="9" fill="${INK}"/><rect x="72" y="56" width="56" height="9" fill="${SUN}"/>
  <rect x="30" y="296" width="140" height="196" fill="${CREAM}"/><rect x="30" y="296" width="140" height="12" fill="${C1}"/><rect x="30" y="480" width="140" height="12" fill="${C1}"/><g transform="translate(74 322) scale(.26)">${mark(C1, '#fff')}</g>
  <text x="100" y="410" text-anchor="middle" font-family="Bebas" font-size="32" fill="${INK}">${esc(B.nama)}</text><text x="100" y="446" text-anchor="middle" font-family="Bebas" font-size="${p.varian.length > 7 ? 27 : 32}" fill="${C1}">${esc(p.varian)}</text><text x="100" y="468" text-anchor="middle" font-family="Jakarta" font-weight="700" font-size="13" fill="${INK}">${esc(p.kategori)} · ${esc(B.ukuranProduk)}</text>
  <path d="M78 60h44v84c0 34 48 52 48 112v318c0 22-14 34-34 34H64c-20 0-34-12-34-34V256c0-60 48-78 48-112z" fill="url(#${g})"/></svg>`;
}
const row = (ps, h, gap = -8) => `<div style="display:flex;align-items:flex-end;justify-content:center;gap:${gap}px">${ps.map((p, i) => bottle(p, h * (i % 2 ? .93 : 1))).join('')}</div>`;
const bubbles = (n, c, seed = 1) => { let s = seed * 9301; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; return `<svg class="a" style="inset:0" width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">${Array.from({ length: n }, () => `<circle cx="${(r() * 100).toFixed(1)}" cy="${(r() * 100).toFixed(1)}" r="${(1 + r() * r() * 9).toFixed(1)}" fill="${c}" opacity="${(.12 + r() * .3).toFixed(2)}"/>`).join('')}</svg>`; };
const waves = (c, y = 70) => `<svg class="a" style="inset:0" width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 ${y}C20 ${y - 9} 32 ${y + 8} 52 ${y}S84 ${y - 7} 100 ${y + 2}V100H0z" fill="${c}"/></svg>`;
const rays = (c, x = 50, y = 60) => `<svg class="a" style="inset:0" width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, b = a + Math.PI / 12, L = 160; return `<path d="M${x} ${y}L${x + Math.cos(a) * L} ${y + Math.sin(a) * L}L${x + Math.cos(b) * L} ${y + Math.sin(b) * L}z" fill="${c}"/>`; }).join('')}</svg>`;
const patternSvg = (a, b, c) => `<svg width="100%" height="100%" style="position:absolute;inset:0"><defs><pattern id="pt${++uid}" width="170" height="170" patternUnits="userSpaceOnUse"><rect width="170" height="170" fill="${a}"/><path d="M42 12c14 18 24 31 24 45a24 24 0 0 1-48 0c0-14 10-27 24-45zM127 97c14 18 24 31 24 45a24 24 0 0 1-48 0c0-14 10-27 24-45z" fill="${b}"/><circle cx="127" cy="42" r="24" fill="none" stroke="${c}" stroke-width="9"/><circle cx="42" cy="127" r="24" fill="${c}"/><circle cx="42" cy="127" r="9" fill="${a}"/></pattern></defs><rect width="100%" height="100%" fill="url(#pt${uid})"/></svg>`;

/* Tokoh ilustrasi 400 x 500, tidak meniru siapa pun. v: { kulit, rambut, gaya, baju } */
const KULIT = ['#f0c8a4', '#e0ac82', '#c98d63', '#edbd96', '#d59c70'], RAMBUT = ['#2a201d', '#3b2a22', '#1f1b22', '#4c3226'];
function face(v) {
  const s = v.kulit, h = v.rambut, sh = 'rgba(0,0,0,.12)', back = { panjang: `<path d="M112 190c0-78 40-116 88-116s88 38 88 116v150H112z" fill="${h}"/>`, bob: `<path d="M116 190c0-76 38-112 84-112s84 36 84 112v66c0 12-168 12-168 0z" fill="${h}"/>`, kuncir: `<path d="M262 130c60 10 62 110 40 176-20-24-30-70-40-96z" fill="${h}"/>`, jilbab: `<path d="M104 200c0-84 42-128 96-128s96 44 96 128c0 60 26 120 40 160H64c14-40 40-100 40-160z" fill="${h}"/>` }[v.gaya] || '';
  const top = { pendek: `<path d="M126 190c-10-74 26-112 76-112s84 36 72 112c-8-30-18-46-34-54-34 12-72 8-92-2-12 12-18 30-22 56z" fill="${h}"/>`, belah: `<path d="M124 196c-10-78 28-118 78-118 46 0 84 34 74 118-10-36-30-56-66-68-34 14-72 26-86 68z" fill="${h}"/>`, cepak: `<path d="M128 172c-2-62 32-90 72-90s74 28 72 90c-6-22-14-32-24-38H152c-10 6-18 16-24 38z" fill="${h}"/>`, jilbab: `<path d="M200 72c-54 0-90 40-90 116 0 50 34 100 90 100s90-50 90-100c0-76-36-116-90-116zm0 44c40 0 62 28 62 74 0 44-28 76-62 76s-62-32-62-76c0-46 22-74 62-74z" fill="${h}"/>` }[v.gaya] || `<path d="M124 196c-8-78 30-116 78-116 46 0 82 34 74 116-8-32-26-52-54-66-24 20-76 24-98 66z" fill="${h}"/>`;
  return `${back}<path d="M172 240h56v66c0 20-56 20-56 0z" fill="${s}"/><path d="M172 262c18 18 38 18 56 0v20c-18 14-38 14-56 0z" fill="${sh}"/>${v.gaya === 'jilbab' ? '' : `<circle cx="126" cy="196" r="13" fill="${s}"/><circle cx="274" cy="196" r="13" fill="${s}"/>`}<path d="M128 178c0-54 30-82 72-82s72 28 72 82c0 60-32 96-72 96s-72-36-72-96z" fill="${s}"/>${top}
  <circle cx="172" cy="192" r="7" fill="${INK}"/><circle cx="228" cy="192" r="7" fill="${INK}"/><path d="M158 172q14-9 28 0M214 172q14-9 28 0" stroke="${v.gaya === 'jilbab' ? '#3b2a22' : h}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M174 226q26 24 52 0" stroke="#a4472f" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="154" cy="216" r="11" fill="#ef7d5b" opacity=".28"/><circle cx="246" cy="216" r="11" fill="#ef7d5b" opacity=".28"/>${v.kacamata ? `<g fill="none" stroke="${INK}" stroke-width="5"><circle cx="172" cy="193" r="21"/><circle cx="228" cy="193" r="21"/><path d="M193 193h14"/></g>` : ''}`;
}
const bust = (v, kerah = true) => `<path d="M52 520c0-140 46-204 104-216 20 24 68 24 88 0 58 12 104 76 104 216z" fill="${v.baju}"/>${kerah ? `<path d="M156 304l44 50 44-50 14 6-40 74-18-22-18 22-40-74z" fill="#fff" opacity=".9"/>` : ''}<g transform="translate(268 366) scale(.16)">${mark('#fff', v.baju)}</g>${v.gaya === 'jilbab' ? `<path d="M138 254c18 26 38 28 62 28s44-2 62-28l22 96c-42 34-126 34-168 0z" fill="${v.rambut}"/>` : ''}`;
const orang = (i, spg) => ({ kulit: KULIT[(i * 3 + (spg ? 1 : 0)) % 5], rambut: spg && i === 2 ? '#7fb8a8' : spg && i === 4 ? '#c9a3b8' : RAMBUT[i % 4], gaya: spg ? ['panjang', 'bob', 'jilbab', 'kuncir', 'jilbab', 'panjang', 'kuncir', 'bob', 'panjang', 'bob'][i] : ['pendek', 'panjang', 'bob', 'belah', 'cepak', 'pendek', 'kuncir', 'belah', 'panjang', 'cepak'][i], baju: spg ? C1 : ['#24504a', '#7a4b63', '#37577d', '#4a5a3a', '#8a5a2c'][i % 5], kacamata: !spg && (i === 3 || i === 2) });
const avatar = (i, spg) => `<div class="f" style="width:640px;height:640px;background:${['#cfe8e1', '#fbe3bf', '#f8d3c6', '#d6def2', '#e5dcec'][(i + (spg ? 2 : 0)) % 5]}"><svg width="640" height="640" viewBox="0 20 400 400" ><circle cx="200" cy="230" r="178" fill="#fff" opacity=".45"/>${face(orang(i, spg))}${bust(orang(i, spg))}</svg></div>`;

/* ---------- kaos ---------- */
const ART = [
  c => `<g fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round">${[0, 1, 2, 3, 4].map(i => `<path d="M10 ${50 + i * 28}q22-26 45 0t45 0 45 0 45 0"/>`).join('')}</g>`,
  () => `<circle cx="100" cy="112" r="52" fill="${SUN}"/>${Array.from({ length: 12 }, (_, i) => `<rect x="94" y="22" width="12" height="26" rx="6" fill="${CORAL}" transform="rotate(${i * 30} 100 112)"/>`).join('')}`,
  c => [[70, 130, 42], [134, 96, 30], [96, 58, 18], [148, 152, 22], [48, 72, 12], [168, 56, 10]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? '#5fc9b5' : 'none'}" stroke="${i % 2 ? 'none' : c}" stroke-width="9"/>`).join(''),
  c => [[70, 80, -25], [134, 92, 20], [96, 148, -8]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="29" ry="40" fill="#b07a4a"/><path d="M0-38q-16 38 0 76" stroke="${c}" stroke-width="6" fill="none"/></g>`).join(''),
  () => [SUN, '#5fc9b5', CORAL, '#7d8be0', '#f0a9c4', SUN, CORAL, '#5fc9b5', '#7d8be0'].map((f, i) => `<rect x="${32 + (i % 3) * 48}" y="${34 + Math.floor(i / 3) * 48}" width="42" height="42" rx="${i % 2 ? 21 : 6}" fill="${f}"/>`).join(''),
  c => `<g fill="none" stroke="${c}" stroke-width="8" stroke-linejoin="round"><path d="M14 162V96h30v66M44 162V56h36v106M80 162v-84h28v84M108 162V34h32v128M140 162v-74h40v74M6 162h188"/></g><circle cx="164" cy="50" r="15" fill="${SUN}"/>`
];
const tee = (dark, art, back) => { const c = dark ? '#22272a' : '#fdfdfb', l = dark ? '#3a4145' : '#dcdcd6', k = dark ? '#fff' : INK; return `<path d="M150 70c30 26 70 26 100 0l62 26 62 92-56 40-24-32v234H106V196l-24 32-56-40 62-92z" fill="${c}" stroke="${l}" stroke-width="4" stroke-linejoin="round"/><path d="M150 70c30 ${back ? 12 : 40} 70 ${back ? 12 : 40} 100 0" fill="none" stroke="${l}" stroke-width="9"/>${back ? `<g transform="translate(110 130) scale(.9)">${art(k)}</g>` : `<g transform="translate(222 134) scale(.24)">${art(k)}</g>`}`; };
const kaos = (i, dark, m) => {
  const bg = dark ? '#e9e4d8' : '#b9d8d0', a = ART[i];
  if (m === 'mockup') return `<div class="f" style="width:1000px;height:1000px;background:${bg};display:grid;place-items:center"><svg width="860" viewBox="0 40 400 420">${tee(dark, a, true)}</svg></div>`;
  if (m === 'split') return `<div class="f" style="width:1000px;height:1000px;background:${bg};display:flex;align-items:center;justify-content:center"><svg width="490" viewBox="0 40 400 420">${tee(dark, a, false)}</svg><svg width="490" viewBox="0 40 400 420">${tee(dark, a, true)}</svg></div>`;
  const v = { ...orang((i * 2 + (dark ? 0 : 3)) % 10, i % 2 === 1), baju: C1 }, k = dark ? '#fff' : INK;
  return `<div class="f" style="width:1000px;height:1000px;background:${bg}"><svg width="1000" height="1000" viewBox="0 50 500 500"><g transform="translate(50 60)"><path d="M20 520c0-150 60-204 136-216 20 24 68 24 88 0 76 12 136 66 136 216z" fill="${dark ? '#22272a' : '#fdfdfb'}"/><g transform="translate(122 352) scale(.78)">${a(k)}</g></g><g transform="translate(50 60)">${face(v)}</g></svg></div>`;
};

/* ---------- poster: event, design, template, promo ---------- */
const fit = (t, w, max) => Math.min(max, Math.floor(w / Math.max(...String(t).split(' ').map(x => x.length), 4) * 2.35));
function poster(w, h, o) {
  const u = Math.min(w, h * 1.1) / 100, wide = w > h * 1.25, [bg, fg, ac] = [[C1, '#fff', SUN], [SUN, INK, C1], [CORAL, '#fff', '#ffe2b0'], [CREAM, INK, C1], ['#33427c', '#fff', '#8fdcc9'], [MINT, INK, CORAL]][o.n % 6];
  const deco = [rays('#ffffff1c', 50, 78), bubbles(26, fg, o.n + 2), waves(ac + '55', 62), rays(ac + '30', 80, 20), waves('#ffffff22', 48) + bubbles(12, ac, o.n + 5)][o.n % 5];
  const ps = o.n % 3 ? [P[(o.n * 2) % 7], P[(o.n * 2 + 3) % 7]] : [P[(o.n + 1) % 7], P[(o.n + 3) % 7], P[(o.n + 5) % 7]], S = fit(o.t, (wide ? w * .55 : w) / u * .86, wide ? 15 : 19) * (!wide && String(o.t).length > 20 ? .8 : 1);
  const text = `<div style="font-size:${2.5 * u}px;font-weight:700;margin-bottom:${2 * u}px">${esc(o.k || '')}</div><h1 style="font-size:${S * u}px">${esc(o.t)}</h1>${o.s ? `<p style="font-size:${2.9 * u}px;font-weight:600;margin-top:${2.4 * u}px;line-height:1.4">${esc(o.s)}</p>` : ''}`;
  return `<div class="f" style="width:${w}px;height:${h}px;background:${bg};color:${fg}">${deco}${wide
    ? `<div class="a" style="left:${6 * u}px;top:0;bottom:0;width:58%;display:flex;flex-direction:column;justify-content:center">${text}</div><div class="a" style="right:${6 * u}px;bottom:${-h * .12}px">${row(ps, h * .98)}</div>`
    : `<div class="a" style="left:${7 * u}px;right:${7 * u}px;top:${6 * u}px"><div style="margin-bottom:${4 * u}px">${(fg === '#fff' ? logoW : logoC)(26 * u)}</div>${text}</div><div class="a" style="left:0;right:0;bottom:${-h * .05}px">${row(ps, h * .47)}</div>`}${wide ? `<div class="a" style="left:${6 * u}px;top:${5 * u}px">${(fg === '#fff' ? logoW : logoC)(24 * u)}</div>` : ''}</div>`;
}

/* ---------- brand book ---------- */
const slide = (w, h, bg, inner) => `<div class="f" style="width:${w}px;height:${h}px;background:${bg}">${inner}</div>`;
const COLORS = [['Utama', C1], ['Latar', CREAM], ['Aksen', SUN], ['Hangat', CORAL], ['Teks', INK]];
const swatch = v => `<div class="a" style="inset:0;display:flex;flex-direction:${v ? 'column' : 'row'}">${COLORS.map(([n, c], i) => `<div style="flex:${i ? 1 : 1.7};background:${c};color:${c === CREAM || c === SUN ? INK : '#fff'};padding:60px;display:flex;flex-direction:column;justify-content:flex-end"><h2 style="font-size:88px">${n}</h2><b style="font-size:30px">${c.toUpperCase()}</b></div>`).join('')}</div>`;
const prodSlide = (p, w, h) => { const v = h > w; return slide(w, h, p.warna, `${bubbles(22, '#ffffff', p.varian.length)}<div class="a" style="${v ? `left:0;right:0;bottom:-60px;display:grid;place-items:center` : `right:230px;bottom:-50px`}">${bottle(p, v ? h * .68 : h * 1.0)}</div><div class="a" style="left:${v ? 80 : 130}px;top:${v ? 90 : 250}px;width:${v ? w - 160 : 900}px"><b style="font-size:36px">${esc(p.kategori)}</b><h1 style="font-size:${v ? 230 : 300}px;margin-top:10px">${esc(p.varian)}</h1><p style="font-size:36px;line-height:1.45;font-weight:500;margin-top:18px">${esc(p.detail)}</p></div>`); };
const family = (ps, w, h, t) => slide(w, h, C1, `${rays('#ffffff14', 50, 90)}<h1 class="a" style="left:0;right:0;top:${h > w ? 130 : 80}px;text-align:center;color:#fff;font-size:${h > w ? 170 : 190}px">${t}</h1><div class="a" style="left:0;right:0;bottom:-40px">${row(ps, h > w ? 760 : 700, h > w ? -26 : 20)}</div>`);
const cover = (w, h, t, s) => slide(w, h, C1, `${waves('#ffffff14', 60)}${bubbles(30, '#fff', 4)}<div class="a" style="inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;gap:44px">${logoW(Math.min(w * .62, 900))}<h2 style="font-size:92px">${esc(t)}</h2><p style="font-size:34px;font-weight:600">${esc(s)}</p></div>`);
const teks = (w, h, t, s) => slide(w, h, CREAM, `<div class="a" style="right:-120px;top:-60px;opacity:.13"><svg width="${h * .8}" viewBox="0 0 200 200">${mark(C1, CREAM)}</svg></div><div class="a" style="left:${h > w ? 80 : 130}px;right:${h > w ? 80 : 560}px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center"><h1 style="font-size:${h > w ? 160 : 210}px;color:${C1}">${t}</h1><p style="font-size:40px;line-height:1.55;font-weight:500;margin-top:40px">${s}</p></div>`);
const fontS = (w, h) => slide(w, h, CREAM, `<div class="a" style="inset:0 130px;display:flex;align-items:center;gap:110px"><div style="flex:1"><h1 style="font-size:460px;color:${C1}">Aa</h1><h2 style="font-size:80px">Bebas Neue</h2><p style="font-size:32px;margin-top:14px">Judul dan angka besar</p></div><div style="flex:1"><div style="font-size:350px;font-weight:800;line-height:1.1;color:${CORAL}">Aa</div><div style="font-size:62px;font-weight:800">Plus Jakarta Sans</div><p style="font-size:32px;margin-top:14px">Isi teks dan keterangan</p></div></div>`);
const logoS = (w, h) => slide(w, h, CREAM, `<div class="a" style="inset:0;display:grid;grid-template-${h > w ? 'rows' : 'columns'}:1fr 1fr"><div style="display:grid;place-items:center">${logoC(620)}</div><div style="display:grid;place-items:center;background:${C1}">${logoW(620)}</div></div>`);
const soda = P.filter(p => p.kategori === P[2].kategori), W = 1920, H = 1080, VW = 1132, VH = 1600;
const isi = 'Brand contoh untuk simulasi aplikasi marketing. Ganti teks ini dengan cerita brand Anda: siapa yang dilayani, rasa yang ditawarkan, dan janji yang selalu ditepati.';
const slides = [cover(W, H, 'Brand Book', B.slogan), teks(W, H, 'Tentang brand', isi), fontS(W, H), family(P, W, H, 'Semua varian'), slide(W, H, CREAM, swatch(false)), logoS(W, H), prodSlide(P[0], W, H), prodSlide(P[1], W, H), family(soda, W, H, `Keluarga ${P[2].kategori}`), ...P.slice(2).map(p => prodSlide(p, W, H)), slide(W, H, C1, patternSvg(C1, SUN, '#5fc9b5')), cover(W, H, B.slogan, 'Terima kasih')];
const vert = [cover(VW, VH, 'Brand Book', B.slogan), logoS(VW, VH), slide(VW, VH, CREAM, swatch(true)), prodSlide(P[0], VW, VH), prodSlide(P[1], VW, VH), family(soda, VW, VH, `Keluarga ${P[2].kategori}`), ...P.slice(2).map(p => prodSlide(p, VW, VH)), cover(VW, VH, B.slogan, 'Terima kasih')];

/* ---------- contoh foto panduan (ilustrasi) ---------- */
const meja = `<div class="a" style="left:0;right:0;bottom:0;height:24%;background:#8a5a35"></div>`;
const tokoh = (v, h, st) => `<svg class="a" height="${h}" viewBox="0 40 400 480" style="${st}">${face(v)}${bust(v)}</svg>`;
const scene = {
  guide0: slide(1400, 933, '#f3d9b1', `${rays('#ffffff40', 30, 40)}${tokoh(orang(0, true), 800, 'left:120px;bottom:60px')}${meja}<div class="a" style="right:180px;bottom:120px">${row([P[0], P[6]], 560)}</div>`),
  guide7: slide(1400, 933, '#bfe0d8', `${bubbles(20, '#fff', 3)}${tokoh(orang(5), 720, 'left:20px;bottom:60px')}${tokoh(orang(1, true), 740, 'right:20px;bottom:60px')}${meja}<div class="a" style="left:0;right:0;bottom:90px">${row([P[4], P[2], P[3]], 420)}</div>`),
  guide21: slide(1400, 933, '#25395a', `${bubbles(40, SUN, 8)}<div class="a" style="left:180px;right:180px;top:110px;bottom:0;border:70px solid ${C1};border-top-width:230px;border-bottom:0;border-radius:40px 40px 0 0;background:#f6c56a55"></div><div class="a" style="left:0;right:0;top:158px;display:grid;place-items:center">${logoW(620)}</div>${tokoh(orang(2, true), 480, 'left:500px;bottom:0')}`),
  guide25: slide(1400, 933, CREAM, `<div class="a" style="inset:0">${patternSvg('#f4ead6', '#eadcbf', '#efe2c8')}</div><div class="a" style="left:80px;right:80px;bottom:90px;height:46px;border-radius:12px;background:#8a5a35"></div><div class="a" style="left:0;right:0;bottom:134px">${row(P, 640, -30)}</div>`)
};
const cap = (label, warna, jam, i, outlet, inner, kerja) => { const v = orang(i, true); return slide(1080, 1350, '#d9e6e0', `${patternSvg('#dcebe5', '#cfe2da', '#d2e5de')}${inner(v)}<div class="a" style="inset:0;background:linear-gradient(#0009,#0000 22%,#0000 50%,#000b)"></div><div class="a" style="right:44px;top:40px;color:#fff;font-size:46px;font-weight:800">${outlet}</div><div class="a" style="left:44px;bottom:${kerja ? 200 : 44}px;color:#fff"><div style="font-size:56px;font-weight:800;margin-bottom:20px">${SPGN[i]}</div><div style="display:inline-flex;align-items:center;gap:30px;background:#fff;border-radius:28px;padding:16px 34px 16px 16px"><span style="background:${warna};border-radius:20px;padding:22px 28px;font-size:46px;font-weight:700">${label}</span><b style="font-size:88px;color:${warna};line-height:1">${jam}</b></div><div style="font-size:40px;font-weight:700;border-left:10px solid ${warna};padding-left:18px;margin-top:22px">Sabtu, 1 Agustus 2026</div></div>${kerja ? `<div class="a" style="left:0;right:0;bottom:0;height:160px;background:${warna};color:#fff;display:flex;gap:220px;align-items:center;padding:0 44px;font-size:30px;font-weight:600"><div>Bertugas<br><b style="font-size:56px">17:00 – 22:00</b></div><div>Kerja<br><b style="font-size:56px">5j 0mnt</b></div></div>` : ''}`); };
const SPGN = D.rows.filter(r => r.kind === 'spg').map(r => r.name), self = v => tokoh(v, 1180, 'left:50px;bottom:0'), jual = ps => () => `<div class="a" style="left:0;right:0;bottom:0;height:42%;background:#8a5a35"></div><div class="a" style="left:0;right:0;bottom:330px">${row(ps, 820, 10)}</div>`;
Object.assign(scene, { dress1: cap('Absen Masuk', '#12934f', '17:00', 0, 'KEDAI LANGIT BIRU', self), dress2: cap('Absen Pulang', '#1c5fd4', '22:00', 0, 'KEDAI LANGIT BIRU', self, true), dress3: cap('Penjualan', B.warna.gelap.utama, '19:20', 6, 'DAPUR OMBAK', jual([P[0], P[4]])), dress4: cap('Penjualan', B.warna.gelap.utama, '20:45', 4, 'OMAH RASA', jual([P[6], P[5], P[2]])) });

/* ---------- PDF ---------- */
const rp = n => 'Rp' + n.toLocaleString('id-ID');
const doc = (title, inner) => `<style>@page{size:A4;margin:0}body{background:#fff}.pg{width:210mm;min-height:296mm;padding:16mm;break-after:page}.pg:last-child{break-after:auto}h1{font-size:44pt;color:${C1};margin:10mm 0 4mm}h2{font-size:22pt;margin:8mm 0 2mm}p,li,td,th{font-size:11.5pt;line-height:1.6}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:3mm 2mm;border-bottom:1px solid #ccd8d4}ul{padding-left:6mm}</style><div class="pg">${logoC(220)}<h1>${title}</h1>${inner}</div>`;
const pdfs = {
  'pricelist': doc('Pricelist', `<p>Harga contoh untuk simulasi. Belum termasuk ongkos kirim.</p><table><tr><th></th><th>Produk</th><th>Ukuran</th><th>Harga per botol</th></tr>${P.map(p => `<tr><td style="background:${p.warna};width:22mm;text-align:center">${bottle(p, 78, 'margin:auto')}</td><td><b>${esc(p.nama)}</b><br>${esc(p.detail)}</td><td>${esc(B.ukuranProduk)}</td><td><b>${rp(p.harga)}</b></td></tr>`).join('')}</table>`),
  'panduan-foto-video': doc('Panduan foto dan video', `<p>Contoh panduan dokumentasi event. Sesuaikan dengan aturan perusahaan Anda.</p><h2>Yang wajib ada</h2><ul><li>Penyajian produk oleh SPG atau pramusaji.</li><li>Konsumen bersama produk, dengan izin mereka.</li><li>PoSM: gate, booth, poster, tencard, dan display botol.</li></ul><h2>Setelah event</h2><ul><li>Kirim 50 sampai 100 foto pilihan, maksimal 3 hari.</li><li>Video vertikal maksimal 60 detik.</li></ul>`),
  'panduan-spg': doc('Panduan SPG', `<p>Contoh panduan kerja SPG. Sesuaikan dengan aturan perusahaan Anda.</p><h2>Sebelum bertugas</h2><ul><li>Pakai seragam lengkap dan datang 15 menit lebih awal.</li><li>Absen masuk lewat aplikasi di lokasi outlet.</li></ul><h2>Selama bertugas</h2><ul><li>Catat setiap penjualan dan simpan foto buktinya.</li><li>Isi stok awal, sampling, dan stok akhir.</li></ul><h2>Selesai bertugas</h2><ul><li>Kirim End Report, lalu absen pulang.</li></ul>`)
};
const book = (list, w, h) => `<style>@page{size:${w}px ${h}px;margin:0}.f{break-after:page}</style>${list.join('')}`;

/* ---------- daftar berkas ---------- */
const files = {}, add = (f, html) => { files[f] = html; };
const icon = s => `<svg width="${s}" height="${s}" viewBox="0 0 200 200"><rect width="200" height="200" fill="${C1}"/><g transform="translate(20 20) scale(.8)">${mark(C1, '#fff')}</g></svg>`;
add('media/logo.png', logoC(1000)); add('media/logo-white.png', logoW(1000)); add('media/icon-192.png', icon(192)); add('media/icon-512.png', icon(512));
add('media/logo-latar.webp', slide(1200, 900, C1, `<div class="a" style="inset:0;display:grid;place-items:center">${logoW(820)}</div>`));
add('media/pattern.webp', slide(680, 680, C1, patternSvg(C1, SUN, '#5fc9b5')));
add('media/hero.webp', slide(1080, 1920, C1, `${rays('#ffffff12', 50, 48)}${bubbles(34, '#fff', 6)}<div class="a" style="left:0;right:0;top:330px">${row([P[1], P[6], P[3]], 860, 0)}</div>`));
add('media/login-cover.webp', slide(1672, 941, C1, `${rays('#ffffff12', 35, 90)}${bubbles(30, '#fff', 6)}<div class="a" style="left:60px;bottom:-60px">${row([P[1], P[0], P[6], P[4], P[3]], 760, 0)}</div>`));
P.forEach((p, i) => add(`media/produk-${i + 1}.webp`, `<div style="width:420px;height:900px;display:grid;place-items:center">${bottle(p, 880)}</div>`));
slides.forEach((s, i) => add(`media/slide${i}.webp`, s)); vert.forEach((s, i) => add(`media/vertical-${String(i + 1).padStart(2, '0')}.jpg`, s));
Object.entries(scene).forEach(([k, s]) => add(`media/examples/${k}.webp`, s));
[false, true].forEach(spg => D.rows.filter(r => r.kind === (spg ? 'spg' : 'staff')).forEach((r, i) => add(r.photo, avatar(i, spg))));
const tgl = d => new Date(d + 'T12:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });
const of = k => D.rows.filter(r => r.kind === k);
of('event').forEach((r, i) => add(r.photo, poster(1080, 1350, { n: i, k: C(r.outlet), t: r.name, s: `${r.city}${/^Tanpa/.test(r.guest) ? '' : '. Bersama ' + r.guest}` })));
of('design').forEach((r, i) => add(r.photo, poster(...(/Banner$|Outlet$/.test(r.sub) && !/Roll/.test(r.sub) ? [1500, 700] : [1080, 1350]), { n: i + 3, k: C(r.outlet), t: r.notes['Headline Text'], s: r.city })));
function C(s) { return s.toLowerCase().replace(/(^| )\w/g, x => x.toUpperCase()); }
of('library').forEach((r, i) => {
  if (r.category === 'Promo') return add(r.photo, poster(1080, 1350, { n: i + 1, k: 'Promo contoh', t: r.name, s: 'Syarat dan ketentuan berlaku' }));
  if (r.category !== 'Template') return;
  const [a, b] = (r.specs.Ukuran === 'A5' ? '148 x 210' : r.specs.Ukuran).split(' x ').map(Number), k = 1200 / Math.max(a, b), w = Math.max(420, Math.round(a * k)), h = Math.max(420, Math.round(b * k));
  add(r.photo, poster(w, h, { n: i + 2, k: r.specs['Jenis Design'] + ', ' + r.specs.Ukuran, t: r.name.split(' - ')[0], s: 'Teks contoh' }));
});
D.apparel.forEach((a, i) => { add(a.art, slide(1000, 1000, '#f1ece0', `<svg class="a" style="inset:100px" width="800" height="800" viewBox="0 0 200 200">${ART[i](INK)}</svg>`)); for (const [c, v] of Object.entries(a.v)) for (const [m, f] of Object.entries(v)) add(f, kaos(i, c === 'BLACK', m.toLowerCase())); });

(async () => {
  const only = process.argv[2] ? new RegExp(process.argv[2]) : null, opt = { headless: true };
  const br = await chromium.launch({ ...opt, channel: 'chrome' }).catch(() => chromium.launch({ ...opt, channel: 'msedge' }));
  const pg = await br.newPage({ viewport: { width: 2000, height: 2000 } }), cv = await br.newPage(); let n = 0;
  const show = async html => { await pg.setContent(`<style>${CSS}</style><div id="x" style="display:inline-block">${html}</div>`); await pg.evaluate(() => Promise.all([...document.fonts].map(f => f.load()))); return pg.locator('#x > *').last(); };
  for (const [f, html] of Object.entries(files)) {
    if (only && !only.test(f)) continue;
    const out = path.join(ROOT, f); fs.mkdirSync(path.dirname(out), { recursive: true });
    const png = await (await show(html)).screenshot({ omitBackground: true });
    if (f.endsWith('.png')) fs.writeFileSync(out, png);
    else fs.writeFileSync(out, Buffer.from(await cv.evaluate(async ([d, t]) => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL(t, .84).split(',')[1]; }, [png.toString('base64'), f.endsWith('.jpg') ? 'image/jpeg' : 'image/webp']), 'base64'));
    n++;
  }
  if (!only || only.test('pdf')) {
    for (const [k, html] of Object.entries(pdfs)) { await show(html); await pg.pdf({ path: path.join(ROOT, `media/${k}.pdf`), preferCSSPageSize: true, printBackground: true }); }
    for (const [k, l, w, h] of [['horizontal', slides, W, H], ['vertical', vert, VW, VH]]) { await show(book(l, w, h)); await pg.pdf({ path: path.join(ROOT, `media/brandbook-${k}.pdf`), preferCSSPageSize: true, printBackground: true }); }
  }
  if (!only || only.test('mp4')) try {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'simtpl-'));
    const film = async (out, list, sec) => {
      for (let i = 0; i < list.length; i++) await (await show(list[i])).screenshot({ path: path.join(tmp, `${i}.png`) });
      const F = .5, inp = list.flatMap((_, i) => ['-loop', '1', '-t', String(sec + F), '-i', path.join(tmp, `${i}.png`)]);
      let g = list.map((_, i) => `[${i}:v]scale=1280:720,fps=25,format=yuv420p[v${i}]`).join(';'), last = 'v0';
      for (let i = 1; i < list.length; i++) { g += `;[${last}][v${i}]xfade=transition=${['slideleft', 'fade', 'circleopen'][i % 3]}:duration=${F}:offset=${(sec * i).toFixed(2)}[x${i}]`; last = `x${i}`; }
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inp, '-filter_complex', g, '-map', `[${last}]`, '-map_metadata', '-1', '-movflags', '+faststart', '-crf', '26', path.join(ROOT, out)]);
    };
    await film('media/video-brand.mp4', [slides[0], ...P.map(p => prodSlide(p, W, H)), slides[3], slides[15]], 1.4);
    const rapat = slide(W, H, '#17211f', `<div class="a" style="inset:60px 60px 150px;display:grid;grid-template-columns:repeat(3,1fr);gap:26px">${D.rows.filter(r => r.kind === 'staff').slice(0, 6).map((r, i) => `<div class="f" style="background:${['#2c4d46', '#5a4636', '#3a4a6b', '#5b3f4e', '#49562f', '#37545c'][i]};border-radius:26px"><svg class="a" style="left:50%;bottom:0;transform:translateX(-50%)" height="390" viewBox="0 50 400 400">${face(orang(i))}${bust(orang(i))}</svg><b class="a" style="left:24px;bottom:20px;color:#fff;font-size:28px;background:#0008;padding:6px 16px;border-radius:12px">${esc(r.alias)}</b></div>`).join('')}</div><b class="a" style="left:60px;bottom:52px;color:#fff;font-size:36px">Rekaman contoh. Tidak ada rapat sungguhan.</b>`);
    await film('media/rekaman-contoh.mp4', [cover(W, H, 'Meeting Mingguan', 'Rekaman contoh'), rapat, slides[3], rapat], 3);
    fs.rmSync(tmp, { recursive: true, force: true });
  } catch (e) { console.log('Video tidak dibuat:', e.message.slice(0, 300)); }
  await br.close(); console.log(n + ' gambar selesai');
})();
