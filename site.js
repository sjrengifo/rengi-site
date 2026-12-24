// Home page motion: reveals sections as they scroll in, and plays the muted demo videos only while they are on screen.
// With reduced motion, videos keep their poster and get controls instead of autoplaying.
(function () {
  var root = document.documentElement;
  var videos = document.querySelectorAll('video[data-autoplay]');
  var reveals = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < videos.length; i++) videos[i].controls = true;
    return;
  }
  root.classList.add('js');

  var revealer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      revealer.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  reveals.forEach(function (el) { revealer.observe(el); });

  if (reduce) {
    videos.forEach(function (v) { if (!v.closest('[aria-hidden="true"]')) v.controls = true; v.preload = 'metadata'; });
    return;
  }
  // Hidden-language copies never intersect, so they never download.
  var player = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.2 });
  videos.forEach(function (v) { player.observe(v); });
})();
