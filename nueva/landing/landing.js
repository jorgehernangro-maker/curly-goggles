(function () {
  var pre = document.querySelector('.pre'); if (!pre) return;
  var v = pre.querySelector('video'), g = pre.querySelector('.pre__b'), n = pre.querySelector('.pre__n'), bs = [].slice.call(pre.querySelectorAll('li button'));
  function pon(b, toca) {
    bs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    v.pause(); v.poster = b.dataset.foto; v.src = b.dataset.video; v.setAttribute('aria-label', b.textContent.trim()); n.textContent = b.dataset.nota;
    v.controls = !!toca; g.hidden = !!toca; g.setAttribute('aria-label', b.textContent.trim());
    if (!toca) return; v.play().catch(function () {});
    var r = v.getBoundingClientRect(), alto = innerHeight; if (r.bottom > alto + r.height * 0.35) v.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  bs.forEach(function (b) { b.addEventListener('click', function () { pon(b, true); }); }); pon(bs[0], false);
  g.addEventListener('click', function () { pon(bs.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; })[0], true); });
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var e = [].slice.call(pre.querySelectorAll('.h2, .lead, li, .pre__v')), o = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('ya'); o.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  e.forEach(function (x) { if (x.getBoundingClientRect().top > innerHeight * 0.9) { x.classList.add('entra'); o.observe(x); } });
})();

;
(function () {
  var bs = [].slice.call(document.querySelectorAll('.pre li button')), pv = document.querySelector('.pre__v');
  if (pv && bs.length > 2) {
    var fan = ['izq', 'der'].map(function (l) { var f = document.createElement('button'); f.type = 'button'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.className = 'fan fan--' + l; pv.insertBefore(f, pv.firstChild); f.addEventListener('click', function () { bs[f.n].click(); }); return f; });
    var pon = function (a) { [a + 1, a + 2].forEach(function (k, i) { fan[i].n = k % bs.length; fan[i].style.backgroundImage = 'url(' + bs[k % bs.length].dataset.foto + ')'; }); };
    bs.forEach(function (b, i) { b.addEventListener('click', function () { pon(i); }); }); pon(0);
  }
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
