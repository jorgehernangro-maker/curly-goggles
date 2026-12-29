(function () {
  var pre = document.querySelector('.pre'), pase = pre && pre.querySelector('.pase'); if (!pase) return;
  var lista = pre.querySelector('ul'), bs = [].slice.call(lista.querySelectorAll('button')), nota = pre.querySelector('.pre__n'), prev = pre.querySelector('.pase__f .prev'), next = pre.querySelector('.pase__f .next');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)'), act = -1, suena = -1, vid = null, espera = false, meta = -1;
  var fichas = bs.map(function (b, i) {
    var f = document.createElement('div'), p = document.createElement('button'), im = document.createElement('img'); f.className = 'ficha';
    im.src = b.dataset.foto; im.alt = ''; im.decoding = 'async'; im.draggable = false;
    p.type = 'button'; p.className = 'ficha__b'; p.setAttribute('aria-label', 'Ver el vídeo: ' + b.textContent.trim()); p.innerHTML = '<span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg></span>';
    p.insertBefore(im, p.firstChild); f.appendChild(p); pase.appendChild(f);
    p.addEventListener('click', function () { if (i === act) pon(i); else ir(i); });
    return f;
  });
  function sitio(i) { return fichas[i].offsetLeft - (pase.clientWidth - fichas[i].offsetWidth) / 2; }
  function para() { if (!vid) return; vid.pause(); vid.removeAttribute('src'); vid.load(); vid.remove(); fichas[suena].classList.remove('suena'); vid = null; suena = -1; }
  function marca(i) {
    if (i === act) return; if (suena > -1 && suena !== i) para(); act = i;
    fichas.forEach(function (f, n) { f.classList.toggle('es', n === i); f.firstChild.tabIndex = n === i ? 0 : -1; }); bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); });
    nota.textContent = bs[i].dataset.nota; prev.disabled = i === 0; next.disabled = i === bs.length - 1;
    if (lista.scrollWidth > lista.clientWidth + 4) { var li = bs[i].parentNode, x = li.offsetLeft - lista.offsetLeft - 20; if (Math.abs(x - lista.scrollLeft) > 8) lista.scrollTo({ left: x, behavior: quieto.matches ? 'auto' : 'smooth' }); }
  }
  function ir(i, ya) { i = Math.max(0, Math.min(bs.length - 1, i)); meta = i; pase.scrollTo({ left: sitio(i), behavior: ya || quieto.matches ? 'instant' : 'smooth' }); if (ya) marca(i); }
  function pon(i) {
    if (suena === i) return; para(); suena = i;
    vid = document.createElement('video'); vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.controls = true; vid.preload = 'auto'; vid.poster = bs[i].dataset.foto; vid.src = bs[i].dataset.video; vid.setAttribute('aria-label', bs[i].textContent.trim());
    fichas[i].appendChild(vid); fichas[i].classList.add('suena'); vid.play().catch(function () {}); vid.focus({ preventScroll: true });
  }
  function cerca() { var c = pase.scrollLeft + pase.clientWidth / 2, m = 0, d = 1e9; fichas.forEach(function (f, i) { var x = Math.abs(f.offsetLeft + f.offsetWidth / 2 - c); if (x < d) { d = x; m = i; } }); return m; }
  pase.addEventListener('scroll', function () { if (espera) return; espera = true; requestAnimationFrame(function () { espera = false; var n = cerca(); if (meta > -1) { if (n !== meta) return; meta = -1; } marca(n); }); }, { passive: true });
  ['touchstart', 'wheel', 'pointerdown'].forEach(function (e) { pase.addEventListener(e, function () { meta = -1; }, { passive: true }); });
  prev.addEventListener('click', function () { ir((meta > -1 ? meta : act) - 1); }); next.addEventListener('click', function () { ir((meta > -1 ? meta : act) + 1); });
  bs.forEach(function (b, i) { b.addEventListener('click', function () {
    ir(i, true); pon(i);
    var r = pase.getBoundingClientRect(); if (r.bottom > innerHeight + r.height * 0.35 || r.top < -r.height * 0.35) pase.scrollIntoView({ block: 'center', behavior: quieto.matches ? 'auto' : 'smooth' });
  }); });
  var ini = null, movido = false;   // con el ratón se arrastra; con el dedo y el trackpad lo hace el navegador
  pase.addEventListener('pointerdown', function (e) { movido = false; if (e.pointerType === 'mouse' && e.button === 0 && e.target.tagName !== 'VIDEO') ini = { x: e.clientX, s: pase.scrollLeft, a: act }; });
  addEventListener('pointermove', function (e) { if (!ini) return; var d = e.clientX - ini.x; if (!movido && Math.abs(d) < 7) return; movido = true; pase.classList.add('tira'); pase.scrollLeft = ini.s - d; });
  function suelta(e) { if (!ini) return; var d = e.clientX - ini.x, a = ini.a; ini = null; if (!movido) return; var n = cerca(); if (n === a && Math.abs(d) > 40) n = a + (d < 0 ? 1 : -1); ir(n); setTimeout(function () { pase.classList.remove('tira'); }, quieto.matches ? 0 : 450); }
  addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
  pase.addEventListener('click', function (e) { if (movido) { e.preventDefault(); e.stopPropagation(); movido = false; } }, true);
  if (window.ResizeObserver) { var w = pase.clientWidth; new ResizeObserver(function () { if (pase.clientWidth === w) return; w = pase.clientWidth; ir(act, true); meta = -1; }).observe(pase); }
  marca(0);
  if (!window.IntersectionObserver || quieto.matches) return;
  var e = [].slice.call(pre.querySelectorAll('.h2, .lead, li, .pre__v')), o = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('ya'); o.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  e.forEach(function (x) { if (x.getBoundingClientRect().top > innerHeight * 0.9) { x.classList.add('entra'); o.observe(x); } });
})();

;
(function () {
  var torre = document.querySelector('.tower--3'), sec = document.getElementById('metodo'); if (!torre || !sec) return;
  var T = function (l, s) { return l.querySelector(s).textContent; }, min = document.createElement('div'); min.className = 'min';
  min.innerHTML = '<div class="min__t"></div><div class="min__i" aria-hidden="true">' + [1, 2, 3].map(function (i) { return '<img class="min__e e' + i + '" src="landing/estado-' + i + '.webp" alt="" width="1200" height="1200" decoding="async"><img class="min__p p' + i + '" src="landing/pieza-' + i + '.webp" alt="" width="1200" height="1200" decoding="async">'; }).join('') + '</div>';
  var txt = min.querySelector('.min__t');
  [].forEach.call(torre.children, function (l) { var c = document.createElement('div'); c.className = 'min__f'; c.innerHTML = '<span></span><h3></h3><p></p>'; c.children[0].textContent = T(l, '.blk__k'); c.children[1].textContent = T(l, 'h3'); c.children[2].textContent = T(l, 'p'); txt.appendChild(c); });
  var filas = txt.children, disc = sec.querySelector('.tower__disc'), dentro = document.createElement('div'); dentro.className = 'container min-tras';
  var resto = [disc]; for (var n = disc.nextElementSibling; n; n = n.nextElementSibling) resto.push(n); resto.forEach(function (e) { dentro.appendChild(e); });
  torre.remove(); sec.classList.add('con-min'); sec.appendChild(min); sec.appendChild(dentro);
  var fig = min.querySelector('.min__i'), paso = 0, tocado = false, tm = [];
  function pilar(n) {
    if (n === paso) return; paso = n;
    for (var i = 1; i < 4; i++) min.classList.toggle('s' + i, n >= i);
    [].forEach.call(filas, function (f, i) { f.classList.toggle('es', i === n - 1); });
  }
  function elige(n) { tocado = true; tm.forEach(clearTimeout); pilar(n); }
  [].forEach.call(filas, function (f, i) { ['pointerenter', 'click'].forEach(function (ev) { f.addEventListener(ev, function () { elige(i + 1); }); }); });
  function zona(e) { var r = fig.getBoundingClientRect(), y = (e.clientY - r.top) / r.height; elige(y > 0.74 ? 1 : y > 0.36 ? 2 : 3); }
  fig.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') zona(e); }); fig.addEventListener('click', zona);
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { pilar(3); return; }
  var io = new IntersectionObserver(function (es) {
    if (!es.some(function (x) { return x.isIntersecting; })) return; io.disconnect(); if (tocado) return;
    pilar(1); tm = [setTimeout(function () { pilar(2); }, 750), setTimeout(function () { pilar(3); }, 1500)];
  }, { threshold: 0.35 }); io.observe(fig);
})();
