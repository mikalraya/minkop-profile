/* Pembuka: pintu tertutup, diketuk, sepeda minggir, daun pintu terbuka,
   lalu kamera masuk sampai meja bar. Total sekitar 5 detik. Tombol Esc di papan ketik langsung membuka pintu. */
(function () {
  'use strict';
  var akar = document.documentElement;
  var pintu = document.getElementById('pintu');
  var hero = document.getElementById('hero');
  var luar = [document.querySelector('.kepala'), document.getElementById('isi'), document.querySelector('.kaki'), document.querySelector('.lompat')];
  var animasi = [], jalan = false, bisa = typeof pintu.animate === 'function';
  function q(s) { return pintu.querySelector(s); }

  function gerak(el, kf, delay, durasi, easing) {
    var a = el.animate(kf, { delay: delay, duration: durasi, easing: easing || 'ease', fill: 'both' });
    animasi.push(a); return a;
  }
  function kunci(ya) { luar.forEach(function (el) { if (el) el.inert = ya; }); }

  function selesai() {
    if (!jalan) return;
    jalan = false;
    akar.classList.remove('pintu-tutup');
    animasi.forEach(function (a) { a.cancel(); }); animasi = [];
    kunci(false);
    document.dispatchEvent(new CustomEvent('minkop:masuk'));
  }

  function mulai() {
    clearTimeout(window.__pengaman);
    if (jalan) return;
    jalan = true;
    akar.classList.add('pintu-tutup');
    kunci(true);
    var tenang = akar.classList.contains('tenang');
    if (tenang || !bisa) {               // gerak dikurangi: cukup memudar
      setTimeout(selesai, 1100);
      return;
    }
    var panggung = q('.pintu__panggung'), kiri = q('.daun--kiri'), kanan = q('.daun--kanan'), sepeda = q('.pintu__sepeda');

    // 1. tok tok tok
    ['.tok--1', '.tok--2', '.tok--3'].forEach(function (s, i) {
      gerak(q(s), [{ opacity: 0, scale: .4 }, { opacity: 1, scale: 1.15, offset: .25 }, { opacity: 1, scale: 1, offset: .7 }, { opacity: 0, scale: 1 }], 650 + i * 240, 760, 'ease-out');
    });
    gerak(panggung, [{ translate: '0 0' }, { translate: '-3px 1px' }, { translate: '3px 0' }, { translate: '-2px 0' }, { translate: '0 0' }], 660, 620, 'linear');

    // 2. sepeda minggir
    gerak(sepeda, [{ transform: 'translateX(0)' }, { transform: 'translateX(-3%)', offset: .16, easing: 'cubic-bezier(.6,0,.9,.6)' }, { transform: 'translateX(calc(60vw + 100%))' }], 1500, 1350, 'ease-in');
    sepeda.querySelectorAll('.roda').forEach(function (r) {
      gerak(r, [{ transform: 'rotate(0)' }, { transform: 'rotate(-14deg)', offset: .16, easing: 'cubic-bezier(.6,0,.9,.6)' }, { transform: 'rotate(760deg)' }], 1500, 1350, 'ease-in');
    });

    // 3. daun pintu terbuka ke arah kita
    gerak(q('.pintu__cahaya'), [{ opacity: 0 }, { opacity: 1, offset: .35 }, { opacity: 0 }], 2150, 1900, 'ease-out');
    gerak(kiri, [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-7deg)', offset: .16 }, { transform: 'rotateY(-116deg)' }], 2150, 1650, 'cubic-bezier(.45,.05,.25,1)');
    gerak(kanan, [{ transform: 'rotateY(0)' }, { transform: 'rotateY(7deg)', offset: .13 }, { transform: 'rotateY(116deg)' }], 2230, 1600, 'cubic-bezier(.45,.05,.25,1)');

    // 4. masuk
    gerak(q('.pintu__malam'), [{ opacity: 1 }, { opacity: 0 }], 2900, 900);
    gerak(panggung, [{ scale: 1 }, { scale: 5.4 }], 3050, 1850, 'cubic-bezier(.6,.02,.35,1)');
    gerak(hero, [{ scale: .9 }, { scale: 1 }], 3050, 1850, 'cubic-bezier(.5,0,.3,1)');
    gerak(q('.pintu__kamera'), [{ opacity: 1 }, { opacity: 0 }], 4600, 300).finished.then(selesai, function () {});
  }

  document.addEventListener('keydown', function (e) { if (jalan && e.key === 'Escape') selesai(); });
  document.getElementById('ulang-pintu').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'instant' });
    mulai();
    pintu.focus({ preventScroll: true });
  });

  window.MinkopPintu = { mulai: mulai, selesai: selesai, animasi: function () { return animasi; } };
  if (akar.classList.contains('pintu-tutup')) mulai();
})();
