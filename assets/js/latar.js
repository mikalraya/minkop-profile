/* Warna latar yang merembes saat halaman digulir.
   Tiap bagian punya atribut data-latar. Batas antarbagian digambar sebagai tumpahan
   cat: tepi bergerigi, bintik cetak, dan noda cincin kopi di bawah tepinya.
   Tanpa WebGL, CSS memakai warna polos per bagian (kelas .tanpa-webgl).          */
(function () {
  'use strict';
  var akar = document.documentElement;
  var kanvas = document.getElementById('latar');
  var gl = kanvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) { akar.classList.add('tanpa-webgl'); return; }

  var WARNA = {
    tosca: ['#62C1C9', '#2F8F9A'], merah: ['#C4321D', '#8E1D0E'], krem: ['#FFF1D8', '#E3B877'],
    kuning: ['#F6BC3A', '#D58A12'], malam: ['#5A2A4A', '#34142B'], kopi: ['#2A1410', '#160805']
  };
  function rgb(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; }

  var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = [
    'precision highp float;',
    'uniform vec2 uUkuran; uniform float uDpr; uniform vec4 uDasar;',
    'uniform vec3 uWarna[2]; uniform vec3 uTua[2]; uniform vec3 uTepi[2];', // uTepi: y batas, benih, kemajuan
    'float acak(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'float riak(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
    ' return mix(mix(acak(i),acak(i+vec2(1,0)),f.x),mix(acak(i+vec2(0,1)),acak(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*riak(p);p=p*2.03+17.1;a*=.5;}return v;}',
    'void main(){',
    ' vec2 p=vec2(gl_FragCoord.x,uUkuran.y-gl_FragCoord.y)/uDpr; float H=uUkuran.y/uDpr;',
    ' vec4 c=uDasar;',
    ' float butir=acak(floor(p*1.4))-.5;',
    ' for(int i=0;i<2;i++){',
    '  float y0=uTepi[i].x,b=uTepi[i].y,m=uTepi[i].z;',
    '  float besar=fbm(vec2(p.x*.0042+b*13.7,m*2.2+b));',
    '  float kecil=riak(vec2(p.x*.035+b*7.,m*5.));',
    '  float gigi=riak(vec2(p.x*.22,b*3.+m*3.));',
    '  float y=y0+(besar-.47)*H*.3+(kecil-.5)*H*.026+(gigi-.5)*9.;',
    '  float d=p.y-y;',
    '  if(d>-1.){',
    '   vec3 k=uWarna[i],t=uTua[i]; float r=d/H;',
    '   vec2 q=mat2(.707,-.707,.707,.707)*p/6.5; float titik=length(fract(q)-.5);',       // bintik cetak 45 derajat
    '   float pudar=1.-smoothstep(0.,.24,r);',
    '   k=mix(k,t,(1.-smoothstep(pudar*.56-.07,pudar*.56+.07,titik))*.5*step(.03,pudar));',
    '   float noda=fbm(vec2(p.x*.0055+b*31.,(p.y-y0)*.0055+b*5.));',                       // noda: isi tipis dan cincin gelap
    '   float jarak=smoothstep(0.,.04,r)*(1.-smoothstep(.12,.42,r));',
    '   k=mix(k,t,(smoothstep(.55,.57,noda)*.13+(1.-smoothstep(0.,.011,abs(noda-.56)))*.34)*jarak);',
    '   k=mix(t,k,smoothstep(1.,5.5,d));',                                                   // garis tepi cairan
    '   float s=clamp(d+.5,0.,1.); c=mix(c,vec4(k,1.),s);',
    '  }',
    ' }',
    ' c.rgb+=butir*.035*c.a;',
    ' gl_FragColor=vec4(c.rgb*c.a,c.a);',
    '}'
  ].join('\n');

  function rakit(tipe, src) {
    var s = gl.createShader(tipe); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader gagal');
    return s;
  }
  var prog, U = {};
  function siapkan() {
    prog = gl.createProgram();
    gl.attachShader(prog, rakit(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, rakit(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('program gagal');
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    ['uUkuran', 'uDpr', 'uDasar', 'uWarna', 'uTua', 'uTepi'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
  }
  try { siapkan(); } catch (e) { akar.classList.add('tanpa-webgl'); return; }

  var bagian = [], dpr = 1, W = 0, H = 0, terakhir = -1, polos = '';
  function ukur() {
    W = kanvas.clientWidth; H = kanvas.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, W < 800 ? 1.5 : 1.25);
    kanvas.width = Math.round(W * dpr); kanvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, kanvas.width, kanvas.height);
    bagian = [].map.call(document.querySelectorAll('[data-latar]'), function (el, i) {
      var w = WARNA[el.dataset.latar];
      return { y: el.getBoundingClientRect().top + window.scrollY, w: rgb(w[0]), t: rgb(w[1]), benih: i * 1.37 + .6 };
    });
    terakhir = -1; polos = ''; gambar();
  }
  function gambar() {
    var s = window.scrollY;
    if (s === terakhir || !bagian.length) return;
    terakhir = s;
    var batas = H * .3, dasar = [0, 0, 0, 0], aktif = [];
    bagian.forEach(function (b) {
      var y = b.y - s;
      if (y < -batas) dasar = [b.w[0], b.w[1], b.w[2], 1];
      else if (y < H + batas && aktif.length < 2) aktif.push({ b: b, y: y });
    });
    var kunci = aktif.length ? '' : dasar.join();                 // tanpa tepi di layar gambarnya sama persis: tidak perlu dilukis ulang
    if (kunci && kunci === polos) return;
    polos = kunci;
    var w = [], t = [], e = [];
    for (var i = 0; i < 2; i++) {
      var a = aktif[i];
      if (a) { w.push.apply(w, a.b.w); t.push.apply(t, a.b.t); e.push(a.y, a.b.benih, 1 - a.y / H); }
      else { w.push(0, 0, 0); t.push(0, 0, 0); e.push(1e5, 0, 0); }
    }
    gl.uniform2f(U.uUkuran, kanvas.width, kanvas.height); gl.uniform1f(U.uDpr, dpr); gl.uniform4fv(U.uDasar, dasar);
    gl.uniform3fv(U.uWarna, w); gl.uniform3fv(U.uTua, t); gl.uniform3fv(U.uTepi, e);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  kanvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); akar.classList.add('tanpa-webgl'); });
  kanvas.addEventListener('webglcontextrestored', function () { try { siapkan(); akar.classList.remove('tanpa-webgl'); ukur(); } catch (e) { /* tetap memakai warna CSS */ } });
  var tunggu;
  function jadwalUkur() { clearTimeout(tunggu); tunggu = setTimeout(ukur, 60); }
  window.addEventListener('resize', jadwalUkur);
  if ('ResizeObserver' in window) new ResizeObserver(jadwalUkur).observe(document.getElementById('isi'));
  window.MinkopLatar = { gambar: gambar, ukur: ukur };
  ukur();
})();
