/* Interaksi halaman: parallax, gelas yang terisi, perjalanan sepeda, stiker, navigasi. */
(function () {
  'use strict';
  var akar = document.documentElement;
  var tenang = akar.classList.contains('tenang');
  var jeda = false;
  function $(s, d) { return (d || document).querySelector(s); }
  function $$(s, d) { return [].slice.call((d || document).querySelectorAll(s)); }
  function jepit(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rentang(p, a, b) { return jepit((p - a) / (b - a), 0, 1); }
  function halus(t) { return t * t * (3 - 2 * t); }

  /* ================= GELAS RACIKAN =================
     Dimulai dari logo: busur senyum menjadi gelas, lingkaran kecil menjadi pegangannya. */
  var K = '#2A1410', gelas = $('#gelas');
  gelas.innerHTML =
    '<svg viewBox="30 30 600 560" aria-hidden="true"><defs>' +
    '<clipPath id="g-isi"><path d="M90 160V300A210 210 0 0 0 510 300V160Z"/></clipPath></defs>' +
    '<ellipse id="g-bayang" cx="300" cy="556" rx="190" ry="16" fill="#8E1D0E"/>' +
    '<circle id="g-gagang" fill="none" stroke="' + K + '"/><circle id="g-gagang2" fill="none" stroke="#FFF1D8"/>' +
    '<path id="g-alas" d="M90 160V300A210 210 0 0 0 510 300V160Z" fill="#C4321D"/><path id="g-dinding" d="M90 160V300A210 210 0 0 0 510 300V160Z" fill="#FFF1D8"/>' +
    '<g clip-path="url(#g-isi)"><path id="g-kopi" fill="#4A2010"/><path id="g-susu" fill="#FBE0B0"/><g id="g-ulir" fill="none" stroke="#A66A3E" stroke-width="20" stroke-linecap="round"><path d="M180 300q14 46-10 84"/><path d="M300 306q-20 50 6 104"/><path d="M416 300q-4 44 20 70"/></g><path id="g-gula" fill="#8A3F12"/>' +
    '<path id="g-tuang" fill="#4A2010"/><g id="g-es"></g></g>' +
    '<path id="g-kilau" d="M128 196V300a172 172 0 0 0 30 98" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>' +
    '<path id="g-tepi" d="M90 160V300A210 210 0 0 0 510 300V160" fill="none" stroke="' + K + '" stroke-width="16" stroke-linecap="round" pathLength="100"/>' +
    '<path id="g-bibir" d="M90 160H510" stroke="' + K + '" stroke-width="16" stroke-linecap="round"/>' +
    '<g id="g-huruf" color="#2A1410"><svg x="72.6" y="173.7" width="530" height="363.1" viewBox="108 112 578 396"><g fill="none" stroke="currentColor" stroke-width="31"><path d="M206 350V150M206 196a33 33 0 0 1 66 0V246M272 196a34 34 0 0 1 68 0V246M382 160V246M428 150V247M428 200a36 36 0 0 1 72 0V247M216 314L292 260M238 298L298 350M434 262V385"/><circle cx="358" cy="306" r="35"/><circle cx="475" cy="306" r="35"/></g><rect x="366" y="122" width="32" height="26" fill="currentColor"/></svg></g>' +
    '</svg>';
  var ES = [[205, 262, -13, 92], [322, 246, 11, 98], [420, 276, -7, 84], [262, 346, 17, 80]];
  $('#g-es').innerHTML = ES.map(function (e) {
    return '<g><rect x="' + -e[3] / 2 + '" y="' + -e[3] / 2 + '" width="' + e[3] + '" height="' + e[3] + '" rx="13" fill="#fff" fill-opacity=".72" stroke="' + K + '" stroke-width="6"/><path d="M' + (-e[3] / 2 + 18) + ' ' + (e[3] / 2 - 26) + 'V' + (-e[3] / 2 + 18) + 'h22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>';
  }).join('');
  var satuKolom = matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1), (max-height: 500px)');
  var g = {}; ['gagang', 'gagang2', 'dinding', 'kopi', 'susu', 'ulir', 'gula', 'tuang', 'tepi', 'bibir', 'huruf', 'bayang', 'alas', 'kilau'].forEach(function (n) { g[n] = $('#g-' + n); });
  var es = $$('#g-es > g'), langkah = $$('#langkah li');

  function permukaan(y, amp, fase) {      // garis cairan bergelombang, ditutup sampai dasar
    var d = 'M80 ' + (y + Math.sin(fase) * amp).toFixed(1);
    for (var x = 100; x <= 520; x += 20) d += 'L' + x + ' ' + (y + Math.sin(x * .021 + fase) * amp + Math.sin(x * .043 - fase * 1.4) * amp * .45).toFixed(1);
    return d + 'V530H80Z';
  }
  function isiGelas(p) {
    var a = halus(rentang(p, .02, .13)), f = p * 46;
    // busur -> gelas. pathLength 100: busur logo kira-kira ruas 22..78
    var awal = 21 * (1 - a), panjang = 100 - 2 * awal;
    g.tepi.setAttribute('stroke-dasharray', panjang + ' 200'); g.tepi.setAttribute('stroke-dashoffset', -awal);
    g.huruf.style.opacity = 1 - rentang(p, .015, .08); g.huruf.setAttribute('transform', 'translate(0 ' + -70 * a + ')');
    g.dinding.style.opacity = a * .3; g.alas.style.opacity = a; g.kilau.style.opacity = a * .6; g.bibir.style.opacity = rentang(p, .1, .13);
    var cx = 572 - 50 * a, cy = 344 - 58 * a, r = 25 + 37 * a;
    [g.gagang, g.gagang2].forEach(function (c) { c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', r); });
    g.gagang.setAttribute('stroke-width', 16 + 26 * a); g.gagang2.setAttribute('stroke-width', 12 * a);
    g.bayang.style.opacity = a;

    var gula = halus(rentang(p, .15, .32)), susu = halus(rentang(p, .35, .52)), kopi = halus(rentang(p, .74, .93)), dinginkan = rentang(p, .54, .7);
    var gerak = function (t) { return 3 + 11 * Math.sin(Math.PI * t); };
    var yGula = 522 - 92 * gula, ySusu = 522 - 196 * susu - 22 * halus(dinginkan), yKopi = ySusu - 128 * kopi;
    g.gula.setAttribute('d', permukaan(yGula, gula ? gerak(gula) : 0, f)); g.gula.style.opacity = gula ? 1 : 0;
    g.susu.setAttribute('d', permukaan(ySusu + 6, susu ? gerak(susu) + 5 * kopi : 0, f * .8 + 2)); g.susu.style.opacity = susu ? 1 : 0;
    g.kopi.setAttribute('d', permukaan(yKopi, kopi ? gerak(kopi) * .8 : 0, f * 1.1 + 4)); g.kopi.style.opacity = kopi ? 1 : 0;
    g.ulir.style.opacity = rentang(p, .82, .94) * .8; g.ulir.setAttribute('transform', 'translate(0 ' + (-26 + 30 * kopi) + ')');
    // aliran tuang: gula, susu, lalu espresso
    var t = gula > 0 && gula < 1 ? ['#8A3F12', yGula, gula, 9] : susu > 0 && susu < 1 ? ['#FBE0B0', ySusu, susu, 13] : kopi > 0 && kopi < 1 ? ['#4A2010', yKopi, kopi, 9] : null;
    if (t) {
      var lebar = t[3] * Math.min(1, Math.sin(Math.PI * t[2]) * 2.4);
      g.tuang.setAttribute('fill', t[0]); g.tuang.setAttribute('d', 'M' + (300 - lebar) + ' 100L' + (300 - lebar * .7) + ' ' + (t[1] + 14) + 'H' + (300 + lebar * .7) + 'L' + (300 + lebar) + ' 100Z');
    }
    g.tuang.style.opacity = t ? 1 : 0;
    es.forEach(function (el, i) {
      var d = rentang(p, .54 + i * .028, .62 + i * .028), y = d < .7 ? d / .7 : 1 - Math.sin((d - .7) / .3 * Math.PI) * .07;
      var apung = Math.sin(f * .5 + i * 2) * 5 * d;
      el.setAttribute('transform', 'translate(' + ES[i][0] + ' ' + (-120 + (ES[i][1] + 120) * y + apung - 6 * kopi).toFixed(1) + ') rotate(' + (ES[i][2] + (1 - d) * 70 + apung).toFixed(1) + ')');
      el.style.opacity = d > 0 ? 1 : 0;
    });
    var kini = p < .13 ? -1 : p < .34 ? 0 : p < .53 ? 1 : p < .73 ? 2 : 3;
    langkah.forEach(function (li, i) { li.classList.toggle('kini', i === Math.max(kini, 0) && (kini >= 0 || satuKolom.matches)); });
  }

  /* ================= GANG =================
     Kamera berjalan dari seberang jalan sampai depan pintu. Jarak dalam satuan gambar: mulut gang di 0, pintu di 2400. */
  var cerita = $('#cerita'), gang = $('#gang'), kamera = $('.gang__kamera'), ruang = $('.gang__ruang'), judulGang = $('.gang__judul');
  var pintuGang = $('.gang__pintu'), cahaya = $('.gang__cahaya'), dalam = $('.gang__dalam'), jalanDepan = $('.gang__jalan'), sinar = $$('.gang__sinar'), langit = $$('.gang__matahari, .gang__awan'), langkahGang = $$('#gang-langkah li');
  var bidang = $$('.bid:not(.bid--kiri):not(.bid--kanan):not(.bid--lantai):not(.gang__sinar):not(.gang__cahaya):not(.gang__dalam)', ruang).map(function (el) { return { el: el, z: -parseFloat(el.style.getPropertyValue('--z')), a: 1 }; });
  function campur(a, b, t) { return a + (b - a) * t; }
  function pudar(el, a) { el.style.opacity = a.toFixed(2); el.style.visibility = a > .004 ? '' : 'hidden'; }
  function masukGang(p) {
    var u = vh / 900, lebar = vw / u, tegak = vw <= vh;
    var s0 = Math.min(jepit(.36 + lebar * .00025, .44, .82), lebar / 1000), s1 = Math.min(2.2, lebar * .97 / 258);       // besar gambar di mulut gang dan di depan pintu
    var d0 = 900 / s0 + 2400, d1 = 900 / s1, t = rentang(p, .03, .8);
    var d = (campur(d0, d1, t) + d0 * Math.pow(d1 / d0, t)) / 2;                                   // jarak kamera ke pintu
    var y = campur((tegak ? 700 : 810) - 220 * s0, (tegak ? 690 : 900) - 220 * s1, halus(t));
    var x = (tegak ? .5 : campur(.62, .67, t)) * vw;
    kamera.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + (y * u).toFixed(1) + 'px,0)';
    ruang.style.transform = 'translateZ(' + ((3300 - d) * u).toFixed(2) + 'px)';
    bidang.forEach(function (b) {                                                                  // yang sudah terlewati kamera disembunyikan
      var jarak = d - 2400 + b.z, a = b.z < 1 ? (jarak > 30 ? 1 : 0) : jepit((jarak - 70) / 90, 0, 1);
      if (a !== b.a) { b.a = a; b.el.style.visibility = a ? '' : 'hidden'; if (b.z >= 1) b.el.style.opacity = a; }
    });
    judulGang.style.transform = tenang ? '' : 'translate3d(0,' + (-rentang(p, .05, .34) * vh * .75).toFixed(1) + 'px,0)';
    langit.forEach(function (el, i) { el.style.transform = 'translate3d(' + (i * p * 40).toFixed(1) + 'px,' + (-p * vh * (.1 + i * .05)).toFixed(1) + 'px,0)'; });
    pintuGang.style.setProperty('--buka', halus(rentang(p, .74, .92)).toFixed(3));
    pudar(cahaya, 1 - rentang(p, .8, .93)); dalam.style.visibility = p > .7 ? '' : 'hidden'; jalanDepan.style.visibility = d > 2380 ? '' : 'hidden';
    var terang = rentang(p, .2, .3) * rentang(d, 760, 900);
    sinar.forEach(function (el) { pudar(el, terang); });
    var kini = p < .2 ? 0 : p < .58 ? 1 : p < .78 ? 2 : 3;
    langkahGang.forEach(function (li, i) { li.classList.toggle('kini', i === kini); });
  }

  /* ================= UKURAN ================= */
  var ruas = {}, laju = [], etiket = [], vh = 0, vw = 0;
  var racikan = $('#racikan'), jalan = $('#lokasi'), dunia = $('#dunia'), sepeda = $('#sepeda'), jauh = $('.jalan__jauh'), aspal = $('.jalan__aspal'), miniPintu = $('#pintu-mini');
  var roda = $$('.roda', sepeda), lapis = $$('.lapis').map(function (el) { return { el: el, k: +el.dataset.dalam, g: +el.dataset.geser }; });
  var panggung = $('#hero'), papan = $('.hero__papan'), plafon = $('.hero__plafon'), lampu = $$('.hero__lampu');
  function atas(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }   // posisi tanpa transform
  function ukur() {
    vh = window.innerHeight; vw = window.innerWidth;
    panggung.style.setProperty('--bawah', papan.offsetTop + papan.offsetHeight + 11 + 'px');   // 11 = bingkai merah papan
    ruas.cerita = [atas(cerita), cerita.offsetHeight - parseFloat(getComputedStyle(cerita).paddingBottom) - gang.offsetHeight];
    if (tenang) masukGang(.98);
    ruas.racikan = [atas(racikan), racikan.offsetHeight]; ruas.jalan = [atas(jalan), jalan.offsetHeight];
    ruas.dunia = dunia.offsetWidth; ruas.sepeda = sepeda.getBoundingClientRect().width; ruas.mini = miniPintu.offsetLeft;
    laju = $$('[data-laju]').map(function (el) { return { el: el, k: +el.dataset.laju * Math.min(1, .35 + vw / 1700), y: atas(el) + el.offsetHeight / 2 }; });
    var kotak = $('.etiket-tumpuk'), dasar = atas(kotak), celah = parseFloat(getComputedStyle(kotak).rowGap) || 0, y = dasar;
    etiket = $$('.etiket').map(function (el) { var o = { el: el, y: y, h: el.offsetHeight }; y += o.h + celah; return o; });
    minta();
  }

  /* ================= GAMBAR TIAP FRAME ================= */
  var mx = 0, my = 0, tx = 0, ty = 0, terjadwal = false, sembunyi = null, gangTampil = null;
  function minta() { if (!terjadwal) { terjadwal = true; requestAnimationFrame(frame); } }
  function frame() {
    terjadwal = false;
    var s = window.scrollY;
    if (window.MinkopLatar) window.MinkopLatar.gambar();

    // hero: kamera terus maju ke meja bar
    var lewat = s > vh * 1.5;
    if (lewat !== sembunyi) { sembunyi = lewat; panggung.style.visibility = lewat ? 'hidden' : ''; }
    if (!lewat && !tenang) {
      mx += (tx - mx) * .09; my += (ty - my) * .09;
      var h = jeda ? 0 : s / vh;
      lapis.forEach(function (l) { l.el.style.transform = 'translate3d(' + (-mx * l.g).toFixed(2) + 'px,' + (-my * l.g * .3).toFixed(2) + 'px,0) scale(' + (1 + h * l.k).toFixed(4) + ')'; });
      papan.style.transform = 'translate3d(' + (-mx * 6).toFixed(2) + 'px,' + (-h * vh * .62).toFixed(1) + 'px,0)';
      plafon.style.transform = 'translate3d(0,' + (-h * vh * .42).toFixed(1) + 'px,0)';
      lampu.forEach(function (l) { l.style.transform = 'translate3d(' + (-mx * 10).toFixed(2) + 'px,' + (-h * vh * .5).toFixed(1) + 'px,0)'; });
      if (Math.abs(tx - mx) + Math.abs(ty - my) > .002) minta();
    }

    if (!tenang) {
      laju.forEach(function (l) {
        var d = l.y - (s + vh / 2);
        if (Math.abs(d) < vh * 1.4) l.el.style.transform = jeda ? '' : 'translate3d(0,' + (d * l.k).toFixed(1) + 'px,0)';
      });
      // etiket yang tertumpuk mengecil sedikit
      etiket.forEach(function (e, i) {
        if (i === etiket.length - 1) return;
        var berikut = etiket[i + 1], t = rentang(s, berikut.y - vh, berikut.y - vh * .12);
        e.el.style.transform = t && !jeda ? 'scale(' + (1 - .055 * t).toFixed(4) + ') rotate(' + ((i % 2 ? .8 : -.8) * t).toFixed(2) + 'deg)' : '';
      });
      var c = (s - ruas.cerita[0]) / ruas.cerita[1], dekat = c > -.5 && c < 1.5;
      if (dekat !== gangTampil) { gangTampil = dekat; kamera.style.visibility = dekat ? '' : 'hidden'; }
      if (dekat) masukGang(jepit(c, 0, 1));
      var r = ruas.racikan, p = (s - r[0]) / (r[1] - vh);
      if (p > -.4 && p < 1.3) isiGelas(jepit(p, 0, 1));
    }

    // perjalanan sepeda
    var j = ruas.jalan, q = tenang ? 1 : (s - j[0]) / (j[1] - vh);
    if (q > -.5 && q < 1.5) {
      var m = jepit(q, 0, 1), maju = rentang(m, 0, .86), jarak = maju * (ruas.dunia - vw);
      dunia.style.transform = 'translate3d(' + -jarak.toFixed(1) + 'px,0,0)';
      jauh.style.backgroundPositionX = (-jarak * .22).toFixed(1) + 'px';
      aspal.style.setProperty('--geser', -jarak.toFixed(1) + 'px');
      var akhir = Math.max(vw * .06, ruas.mini - (ruas.dunia - vw) - ruas.sepeda * (vw > 760 ? 1.5 : .92));
      var x = vw * .06 + (akhir - vw * .06) * halus(rentang(m, .5, .88));
      sepeda.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      var putar = (jarak + x) / (ruas.sepeda * .1344) * 57.2958;      // jari-jari roda 86 dari lebar 640
      roda.forEach(function (o) { o.setAttribute('transform', 'rotate(' + (putar % 360).toFixed(1) + ')'); });
      miniPintu.style.setProperty('--buka', halus(rentang(m, .86, .99)).toFixed(3));
    }
  }
  window.addEventListener('scroll', minta, { passive: true });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) window.addEventListener('pointermove', function (e) {
    if (jeda) return;
    tx = e.clientX / vw * 2 - 1; ty = e.clientY / vh * 2 - 1; if (!sembunyi) minta();
  }, { passive: true });
  var tunggu; function jadwalUkur() { clearTimeout(tunggu); tunggu = setTimeout(ukur, 80); }
  window.addEventListener('resize', jadwalUkur);
  if ('ResizeObserver' in window) new ResizeObserver(jadwalUkur).observe($('#isi'));

  /* ================= SAMBUTAN SETELAH PINTU TERBUKA ================= */
  document.addEventListener('minkop:masuk', function () {
    minta();
    if (tenang || jeda) return;
    var tosca = $('.papan-tosca');
    if (!tosca.animate) return;
    $$('.lengan').forEach(function (el, i) {               // keduanya melambai, mulai bersama balon masing-masing
      el.animate([0, 13, -10, 13, -10, 10, 0].map(function (d) { return { transform: (i ? '' : 'scaleX(-1) ') + 'rotate(' + d + 'deg)' }; }), { duration: 2100, delay: 250 + i * 450, easing: 'ease-in-out' });
    });
    tosca.animate([5, -4, 2.6, -1.6, .8, 0].map(function (d) { return { transform: 'rotate(' + d + 'deg)' }; }), { duration: 2600, easing: 'ease-in-out' });
    $$('.hero__lampu i').forEach(function (i, n) { i.animate([{ opacity: 0 }, { opacity: .9, offset: .1 }, { opacity: .2, offset: .2 }, { opacity: 1, offset: .34 }, { opacity: 1 }], { duration: 900, delay: n * 220, fill: 'backwards' }); });
  });

  /* ================= MUNCUL SAAT TERLIHAT ================= */
  var tampak = $$('[data-tampak]');
  if ('IntersectionObserver' in window && !tenang) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tampak'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -14% 0px' });
    tampak.forEach(function (el) { io.observe(el); });
  } else tampak.forEach(function (el) { el.classList.add('tampak'); });

  /* ================= NAVIGASI ================= */
  var nav = $('#nav'), tombolNav = $('#tombol-nav'), label = $('#label-nav'), kepala = $('#kepala');
  function bukaNav(ya) { nav.classList.toggle('buka', ya); tombolNav.setAttribute('aria-expanded', ya); label.textContent = ya ? 'Tutup' : 'Navigasi'; }
  tombolNav.addEventListener('click', function () { bukaNav(!nav.classList.contains('buka')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) bukaNav(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('buka')) { bukaNav(false); tombolNav.focus(); } });
  document.addEventListener('pointerdown', function (e) { if (nav.classList.contains('buka') && !kepala.contains(e.target)) bukaNav(false); });
  var tautan = $$('a', nav);
  if ('IntersectionObserver' in window) {
    var ioNav = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id === 'lokasi' ? 'alamat' : e.target.id;
        tautan.forEach(function (a) { if (a.hash === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      });
    }, { rootMargin: '-50% 0px -49% 0px' });
    $$('main > section').forEach(function (s) { ioNav.observe(s); });
  }
  // turun: sembunyikan kepala. naik: tampilkan lagi.
  var yLalu = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (Math.abs(y - yLalu) < 8) return;
    kepala.classList.toggle('sembunyi', y > yLalu && y > vh * .8 && !nav.classList.contains('buka')); yLalu = y;
  }, { passive: true });

  /* ================= DAFTAR MENU: tab ================= */
  var tab = $$('[role="tab"]'), panel = tab.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
  function pilihTab(n, fokus) {
    tab.forEach(function (t, i) { var ya = i === n; t.setAttribute('aria-selected', ya); t.tabIndex = ya ? 0 : -1; panel[i].hidden = !ya; });
    if (fokus) tab[n].focus();
  }
  tab.forEach(function (t, i) {
    t.addEventListener('click', function () { pilihTab(i); });
    t.addEventListener('keydown', function (e) {
      var n = { ArrowRight: (i + 1) % tab.length, ArrowLeft: (i + tab.length - 1) % tab.length, Home: 0, End: tab.length - 1 }[e.key];
      if (n !== undefined) { e.preventDefault(); pilihTab(n, true); }
    });
  });
  pilihTab(0);

  /* ================= JAM BUKA =================
     Urutan: Minggu, Senin, ... Sabtu. Kalau jadwal berubah, ubah juga daftar di bagian ALAMAT. */
  var JAM = [[7, 23], [10, 22], [10, 22], [10, 22], [10, 22], [13, 23], [7, 23]];
  function pukul(j) { return (j < 10 ? '0' : '') + j + '.00'; }
  function kabarJam() {
    var w = new Date(Date.now() + 7 * 36e5), h = w.getUTCDay(), j = w.getUTCHours();   // WIB, di mana pun pengunjungnya
    var teks = j < JAM[h][0] ? 'Hari ini buka pukul ' + pukul(JAM[h][0]) + '.' : j < JAM[h][1] ? 'Sekarang buka, sampai pukul ' + pukul(JAM[h][1]) + '.' : 'Sudah tutup. Besok buka pukul ' + pukul(JAM[(h + 1) % 7][0]) + '.';
    $$('.jam-kini').forEach(function (el) { if (el.textContent !== teks) el.textContent = teks; });
    $$('[data-hari]').forEach(function (el) { el.classList.toggle('kini', el.dataset.hari.split(' ').indexOf(String(h)) > -1); });
  }
  kabarJam(); setInterval(kabarJam, 60000);

  /* ================= STIKER ================= */
  var tiang = $('#tiang'), stiker = $$('.stiker', tiang), z = 1;
  stiker.forEach(function (el) {
    var awal = el.getAttribute('style'), pegang = null;
    function taruh(x, y) {
      el.style.setProperty('--x', jepit(x, -6, 104 - el.offsetWidth / tiang.offsetWidth * 100).toFixed(2));
      el.style.setProperty('--y', jepit(y, -4, 102 - el.offsetHeight / tiang.offsetHeight * 100).toFixed(2));
    }
    function posisi() { return [parseFloat(el.style.getPropertyValue('--x')), parseFloat(el.style.getPropertyValue('--y'))]; }
    el.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var p = posisi(); pegang = { x: e.clientX, y: e.clientY, px: p[0], py: p[1] };
      try { el.setPointerCapture(e.pointerId); } catch (_) { /* penunjuk sudah lepas */ }
      el.classList.add('pegang'); el.style.zIndex = ++z;
    });
    el.addEventListener('pointermove', function (e) {
      if (pegang) taruh(pegang.px + (e.clientX - pegang.x) / tiang.offsetWidth * 100, pegang.py + (e.clientY - pegang.y) / tiang.offsetHeight * 100);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { el.addEventListener(n, function () { pegang = null; el.classList.remove('pegang'); }); });
    el.addEventListener('keydown', function (e) {
      var d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
      if (!d) return;
      e.preventDefault(); var p = posisi(); el.style.zIndex = ++z; taruh(p[0] + d[0], p[1] + d[1]);
    });
    el.kembali = function () { el.setAttribute('style', awal); };
  });
  $('#susun-ulang').addEventListener('click', function () { stiker.forEach(function (el) { el.kembali(); }); });

  /* ================= SALIN ALAMAT, JEDA ================= */
  $('#salin').addEventListener('click', function () {
    var teks = $('#teks-alamat').textContent.trim(), status = $('#status-salin');
    function kabar(ok) { status.textContent = ok ? 'Alamat tersalin.' : 'Belum bisa menyalin otomatis. Blok alamatnya, lalu salin manual.'; }
    function cadangan() {
      var t = document.createElement('textarea'); t.value = teks; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      t.remove(); $('#salin').focus({ preventScroll: true }); kabar(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(teks).then(function () { kabar(true); }, cadangan); else cadangan();
  });
  var tombolJeda = $('#jeda');
  function aturJeda(ya) {
    jeda = ya; akar.classList.toggle('jeda', ya); tombolJeda.setAttribute('aria-pressed', ya);
    try { localStorage.setItem('minkop-jeda', ya ? '1' : ''); } catch (_) { /* penyimpanan diblokir */ }
    tx = ty = 0; minta();
  }
  tombolJeda.addEventListener('click', function () { aturJeda(!jeda); });
  try { if (localStorage.getItem('minkop-jeda')) aturJeda(true); } catch (_) { /* penyimpanan diblokir */ }

  isiGelas(tenang ? 1 : 0);
  if (tenang) langkah.forEach(function (li) { li.classList.remove('kini'); });
  ukur();
  window.addEventListener('load', ukur);
})();
