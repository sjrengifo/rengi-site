// Spanish / English switch: shows one language at a time instead of stacking both.
// The language comes from the link (#en, or an anchor inside the English part), then the last choice, then Spanish.
(function () {
  var root = document.documentElement;
  var titles = { es: document.title, en: root.getAttribute('data-title-en') || document.title };

  function langOfHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (id === 'en' || id === 'es') return id;
    var target = id && document.getElementById(id);
    var block = target && target.closest('[data-lang]');
    return block ? block.getAttribute('data-lang') : null;
  }

  function saved() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }

  function show(lang) {
    var parts = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < parts.length; i++) parts[i].hidden = parts[i].getAttribute('data-lang') !== lang;
    root.lang = lang;
    document.title = titles[lang];
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  var fromHash = langOfHash();
  show(fromHash || (saved() === 'en' ? 'en' : 'es'));
  // #en and #es only pick the language; a section link (#support) still goes to its section.
  function toSection() {
    var id = decodeURIComponent(location.hash.slice(1));
    var target = id && id !== 'en' && id !== 'es' && document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'instant' });
  }
  toSection();
  window.addEventListener('load', function () { setTimeout(toSection, 0); });

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a.lang-switch');
    if (!link) return;
    e.preventDefault();
    var lang = link.getAttribute('href').slice(1);
    show(lang);
    history.replaceState(null, '', lang === 'en' ? '#en' : location.pathname);
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  window.addEventListener('hashchange', function () {
    var lang = langOfHash();
    if (lang) show(lang);
  });
})();
