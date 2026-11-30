/* Smooth wheel scrolling for the POS showcase.
   Same easing as the portfolio's motion kit (exponential approach, 5.3/s),
   scoped so it never fights the platform: fine pointers only, off under
   prefers-reduced-motion, off while a lightbox locks the body, and it steps
   aside for nested scrollers, horizontal gestures and pinch-zoom. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(pointer: fine)');
  if (reduce.matches || !fine.matches) return;

  var EASE = 5.3;
  var GAIN = 0.95;

  var target = window.scrollY;
  var current = window.scrollY;
  var last = 0;
  var running = false;
  var paused = false;

  function locked() {
    return document.body.classList.contains('is-locked');
  }

  function nested(node, dy) {
    if (!node) return false;
    for (; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
      var overflow = window.getComputedStyle(node).overflowY;
      if (!/(auto|scroll)/.test(overflow) || node.scrollHeight <= node.clientHeight) continue;
      if (dy > 0 ? node.scrollTop + node.clientHeight < node.scrollHeight - 1 : node.scrollTop > 0) return true;
    }
    return false;
  }

  function step(now) {
    if (!running) return;
    if (locked()) { stop(); return; }
    var dt = Math.min(0.05, (now - last) / 1000);
    current += (target - current) * (1 - Math.exp(-EASE * dt));
    last = now;
    if (Math.abs(target - current) < 0.5) current = target;
    window.scrollTo({ top: current, behavior: 'instant' });
    if (current !== target) window.requestAnimationFrame(step);
    else running = false;
  }

  function stop() {
    running = false;
    target = current = window.scrollY;
  }

  window.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href^="#"]');
    if (link && (link.getAttribute('href') || '').length > 1) stop();
  }, true);

  window.addEventListener('wheel', function (event) {
    if (paused || locked() || event.ctrlKey) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    if (nested(event.target, event.deltaY)) return;
    event.preventDefault();
    if (!running) target = current = window.scrollY;
    var unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1;
    target = Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, target + event.deltaY * unit * GAIN));
    if (!running) {
      running = true;
      last = window.performance.now();
      window.requestAnimationFrame(step);
    }
  }, { passive: false });

  window.addEventListener('resize', stop);

  function watch() {
    if (reduce.matches) {
      paused = true;
      stop();
    } else {
      paused = false;
    }
  }
  if (reduce.addEventListener) reduce.addEventListener('change', watch);
  else if (reduce.addListener) reduce.addListener(watch);
})();
