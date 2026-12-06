(function () {
  var root = document.documentElement;

  // language toggle
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.dataset.setLang === root.dataset.lang));
    b.addEventListener('click', function () {
      var l = b.dataset.setLang;
      root.dataset.lang = l;
      root.lang = l === 'zh' ? 'zh-Hant' : 'en';
      try { localStorage.setItem('cthpc-lang', l); } catch (e) {}
      document.querySelectorAll('[data-set-lang]').forEach(function (x) {
        x.setAttribute('aria-pressed', String(x === b));
      });
    });
  });

  // contact details are stored reversed so they are not readable in the page source
  var rev = function (t) { return t.split('').reverse().join(''); };
  document.querySelectorAll('.eml').forEach(function (e) {
    var addr = rev(e.dataset.u) + '\u0040' + rev(e.dataset.d), a = document.createElement('a');
    a.href = 'mai' + 'lto:' + addr + (e.dataset.s ? '?subject=' + encodeURIComponent(e.dataset.s) : '');
    a.textContent = addr; e.textContent = ''; e.appendChild(a);
  });
  document.querySelectorAll('.tel').forEach(function (e) { e.textContent = rev(e.dataset.n); });

  // mobile menu
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  if (burger) burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });

  // countdown
  var c = document.querySelector('.count');
  if (c) {
    var to = new Date(c.dataset.to).getTime();
    var tick = function () {
      var s = Math.max(0, Math.floor((to - Date.now()) / 1000));
      var v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
      c.querySelectorAll('[data-u]').forEach(function (el) {
        var n = v[el.dataset.u];
        el.textContent = el.dataset.u === 'd' ? n : String(n).padStart(2, '0');
      });
    };
    tick(); setInterval(tick, 1000);
  }
})();
