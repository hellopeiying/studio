/* Spins the nav daisy while the pointer is over it, then eases to a stop.
   Add <script src="nav-daisy.js"></script> before </body>. */
(function () {
  var el = document.querySelector('.nav-daisy');
  if (!el) return;
  var svg = el.querySelector('svg');
  if (!svg || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var angle = 0, vel = 0, hover = false, running = false;

  function frame() {
    vel += ((hover ? 14 : 0) - vel) * 0.07;      // ease up to speed, ease back down
    angle = (angle + vel) % 360;
    svg.style.transform = 'rotate(' + angle.toFixed(2) + 'deg)';
    if (hover || vel > 0.05) { requestAnimationFrame(frame); }
    else { running = false; }
  }
  function start() { if (!running) { running = true; requestAnimationFrame(frame); } }

  el.addEventListener('pointerenter', function () { hover = true; start(); });
  el.addEventListener('pointerleave', function () { hover = false; start(); });
  el.addEventListener('focus', function () { hover = true; start(); });
  el.addEventListener('blur', function () { hover = false; start(); });
})();
