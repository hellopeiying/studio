/* Drifting petals and leaves.
   Self-contained: add <script src="petals.js"></script> before </body>.
   Creates its own canvas, never blocks clicks, sits under the nav bar,
   and does nothing if the visitor has "reduce motion" switched on. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var cv = document.createElement('canvas');
  cv.id = 'dust';
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;z-index:150;pointer-events:none;';
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d');

  /* Pointer */
  var mouse = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
  var lastX = null, lastY = null;
  addEventListener('pointermove', function (e) {
    if (lastX !== null) { mouse.vx += (e.clientX - lastX) * 0.5; mouse.vy += (e.clientY - lastY) * 0.5; }
    lastX = e.clientX; lastY = e.clientY;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
  }, { passive: true });
  function leave() { mouse.active = false; mouse.x = mouse.y = -9999; lastX = lastY = null; }
  document.documentElement.addEventListener('mouseleave', leave);
  addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') leave(); });
  addEventListener('pointercancel', leave);

  /* Pieces */
  var W = 0, H = 0, dpr = 1, parts = [];
  var PETAL_COLS = ['#F2D94E', '#F2D94E', '#F7E57A', '#EBCB2E', '#F4B8C8', '#F4B8C8', '#F8CFD9', '#EE9FB5'];
  var LEAF_COLS = ['#4BA840', '#5DB352', '#7CC46F', '#3F9336'];
  function pick(a) { return a[(Math.random() * a.length) | 0]; }

  function makePiece(burst) {
    var r = Math.random();
    var kind = r < 0.5 ? 'petal' : r < 0.9 ? 'leaf' : 'pollen';
    var p = {
      kind: kind, col: kind === 'leaf' ? pick(LEAF_COLS) : pick(PETAL_COLS),
      x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, L: 0, Wd: 0, r: 0,
      rot: Math.random() * 6.28, spin: (Math.random() - 0.5) * 0.03,
      flip: Math.random() * 6.28, flipSpeed: 0.02 + Math.random() * 0.04,
      fall: 0.25 + Math.random() * 0.55, ph: Math.random() * 100, life: 1, burst: !!burst
    };
    if (kind === 'petal') { p.L = 10 + Math.random() * 6; p.Wd = 3 + Math.random() * 1.6; }
    else if (kind === 'leaf') { p.L = 12 + Math.random() * 8; p.Wd = 3.4 + Math.random() * 2; }
    else { p.r = 1 + Math.random() * 1.2; }
    return p;
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.min(110, Math.round(W * H / 14000));
    var ambient = parts.filter(function (p) { return !p.burst; }).length;
    for (var i = ambient; i < target; i++) parts.push(makePiece(false));
  }

  function burst(x, y, n) {
    for (var i = 0; i < n && parts.length < 520; i++) {
      var a = Math.random() * 6.28, sp = 2 + Math.random() * 6;
      var p = makePiece(true);
      p.x = x; p.y = y;
      p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp - 2;
      p.spin = (Math.random() - 0.5) * 0.2;
      p.flipSpeed = 0.05 + Math.random() * 0.1;
      parts.push(p);
    }
  }
  addEventListener('pointerdown', function (e) { burst(e.clientX, e.clientY, 10); });

  function tick(t) {
    mouse.vx *= 0.85; mouse.vy *= 0.85;
    ctx.clearRect(0, 0, W, H);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.flip += p.flipSpeed;
      if (p.burst) {
        p.vx = p.vx * 0.97 + Math.sin(t * 0.004 + p.ph) * 0.05;
        p.vy = p.vy * 0.975 + 0.05;
        p.life -= 0.004;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
      } else {
        p.vx += Math.sin(t * 0.0015 + p.ph) * 0.014;
        p.vy += (p.fall - p.vy) * 0.02;
        p.vx *= 0.985;
      }
      if (mouse.active) {
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) {
          var k = 1 - d / 140;
          p.vx += dx / (d || 1) * k * 1.1 + mouse.vx * k * 0.05;
          p.vy += dy / (d || 1) * k * 1.1 + mouse.vy * k * 0.05;
        }
      }
      p.x += p.vx; p.y += p.vy; p.rot += p.spin + p.vx * 0.01;
      if (!p.burst) {
        if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10;
      }
      ctx.globalAlpha = p.burst ? p.life : 0.9;
      ctx.fillStyle = p.col;
      var f = 0.25 + 0.75 * Math.abs(Math.cos(p.flip));
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      if (p.kind === 'petal') {
        var L = p.L, w = p.Wd * f;
        ctx.beginPath(); ctx.moveTo(-L / 2, 0);
        ctx.bezierCurveTo(-L / 2, -w * 1.2, L * 0.2, -w * 1.3, L / 2, 0);
        ctx.bezierCurveTo(L * 0.2, w * 1.3, -L / 2, w * 1.2, -L / 2, 0);
        ctx.fill();
      } else if (p.kind === 'leaf') {
        var L2 = p.L, w2 = p.Wd * f;
        ctx.beginPath(); ctx.moveTo(-L2 / 2, 0);
        ctx.quadraticCurveTo(0, -w2 * 1.6, L2 / 2, 0);
        ctx.quadraticCurveTo(0, w2 * 1.6, -L2 / 2, 0);
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(-L2 / 2, 0); ctx.lineTo(L2 * 0.42, 0); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 6.2832); ctx.fill();
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  addEventListener('resize', resize);
  resize();
  requestAnimationFrame(tick);
})();
