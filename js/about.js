/* About Me page: accordion that slides open and closed */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.acc-btn'));
  buttons.forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    var running = null;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (reduce || !panel.animate) { panel.hidden = !open; return; }

      /* start from wherever the panel is now, so a quick second click doesn't jump */
      var from = panel.hidden ? 0 : panel.offsetHeight;
      if (running) { running.cancel(); }
      panel.hidden = false;
      var full = panel.offsetHeight;
      var shut = { height: '0px', paddingBottom: '0px', opacity: 0 };
      var start = from ? { height: from + 'px', opacity: 1 } : shut;
      var end = open ? { height: full + 'px', opacity: 1 } : shut;

      panel.style.overflow = 'hidden';
      running = panel.animate([start, end], { duration: 350, easing: 'cubic-bezier(.25,.8,.25,1)' });
      running.onfinish = function () {
        running = null;
        panel.hidden = !open;
        panel.style.overflow = '';
      };
    });
  });
})();

/* ID card on a springy lanyard: pull it, let go and it bounces until it settles */
(function () {
  var card = document.querySelector('.id-card');
  if (!card) { return; }
  var left = document.querySelector('.strap-l');
  var right = document.querySelector('.strap-r');
  var clip = document.querySelector('.clip');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var STIFFNESS = 170; /* higher = snaps back faster */
  var DAMPING = 6;     /* higher = stops bouncing sooner */

  var x = 0, y = 0, vx = 0, vy = 0;
  var held = false, moved = false, frame = 0, last = 0, startX = 0, startY = 0;

  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

  function draw() {
    var end = ' ' + (78 + x) + ' ' + (90 + y) + 'L' + (62 + x) + ' ' + (90 + y) + 'Z';
    left.setAttribute('d', 'M-13 -40L20 -40L' + end);
    right.setAttribute('d', 'M120 -40L153 -40L' + end);
    clip.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
    card.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + (-x * 0.07) + 'deg)';
  }

  function step(now) {
    var dt = Math.min((now - last) / 1000, 0.032);
    last = now;
    vx += (-STIFFNESS * x - DAMPING * vx) * dt;
    vy += (-STIFFNESS * y - DAMPING * vy) * dt;
    x += vx * dt;
    y += vy * dt;
    if (Math.abs(x) + Math.abs(y) < 0.5 && Math.abs(vx) + Math.abs(vy) < 6) {
      x = y = vx = vy = 0;
      frame = 0;
    } else {
      frame = requestAnimationFrame(step);
    }
    draw();
  }

  function release() {
    if (reduce) { x = y = vx = vy = 0; draw(); return; }
    last = performance.now();
    if (!frame) { frame = requestAnimationFrame(step); }
  }

  card.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) { return; }
    e.preventDefault();
    cancelAnimationFrame(frame);
    frame = 0;
    held = true;
    moved = false;
    vx = vy = 0;
    startX = e.clientX - x;
    startY = e.clientY - y;
    card.classList.add('held');
    try { card.setPointerCapture(e.pointerId); } catch (err) {}
  });

  card.addEventListener('pointermove', function (e) {
    if (!held) { return; }
    var nx = clamp(e.clientX - startX, -130, 130);
    var ny = clamp(e.clientY - startY, -40, 170);
    if (Math.abs(nx - x) + Math.abs(ny - y) > 2) { moved = true; }
    x = nx;
    y = ny;
    draw();
  });

  function letGo() {
    if (!held) { return; }
    held = false;
    card.classList.remove('held');
    if (!moved) { vy = 600; } /* a simple tap gives it a tug */
    release();
  }
  card.addEventListener('pointerup', letGo);
  card.addEventListener('pointercancel', letGo);

  /* just passing the cursor over it gives a small bounce */
  card.addEventListener('pointerenter', function (e) {
    if (e.pointerType !== 'mouse' || held || frame || reduce) { return; }
    vy = 350;
    release();
  });
})();
