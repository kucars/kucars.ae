(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  });

  // Robot clips play while they are on screen, unless the visitor prefers less motion or pauses one
  var clips = document.querySelectorAll('video[data-autoplay]');
  if (clips.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { if (!v.dataset.stopped) { var p = v.play(); if (p) p.catch(function () {}); } }
        else if (!v.paused) { v.dataset.auto = '1'; v.pause(); }
      });
    }, { threshold: .5 });
    clips.forEach(function (v) {
      v.addEventListener('pause', function () { if (v.dataset.auto) delete v.dataset.auto; else v.dataset.stopped = '1'; });
      v.addEventListener('play', function () { delete v.dataset.stopped; });
      seen.observe(v);
    });
  }

  // Home: pointing at a theme shows its photograph
  document.querySelectorAll('[data-theme]').forEach(function (a) {
    function show() {
      document.querySelectorAll('[data-hero],[data-theme]').forEach(function (e) {
        e.classList.toggle('is-on', (e.dataset.hero || e.dataset.theme) === a.dataset.theme);
      });
    }
    a.addEventListener('mouseenter', show);
    a.addEventListener('focus', show);
  });

  var q = document.getElementById('pubsearch');
  if (q) q.addEventListener('input', function () {
    var t = q.value.trim().toLowerCase(), n = 0;
    document.querySelectorAll('.pubs').forEach(function (s) {
      var hits = 0;
      s.querySelectorAll('li').forEach(function (li) {
        var ok = !t || li.textContent.toLowerCase().indexOf(t) > -1;
        li.hidden = !ok; if (ok) hits++;
      });
      s.hidden = !hits; n += hits;
      var d = s.querySelector('details'); if (d) d.open = !!t;
    });
    document.getElementById('pubcount').textContent = t ? (n ? n + ' found' : 'Nothing matches. Try a surname or one word of the title.') : '';
  });
})();
