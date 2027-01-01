/* Home page: highlights carousel and takeaway carousel */
(function () {
  var $ = function (s) { return document.querySelector(s); };

  var takeaways = [
    '<span class="tk-title">Respect</span>Treating colleagues, supervisors, and everyone in the workplace with courtesy and consideration builds positive working relationships.',
    '<span class="tk-title">Willingness to Learn</span>Every new task is an opportunity to learn something valuable, even when it seems simple.',
    '<span class="tk-title">Adaptability</span>Being open to instructions and new responsibilities makes adjusting to the workplace easier.',
    '<span class="tk-title">Attention to Detail</span>Small tasks require care and accuracy, especially when handling important office documents.',
    '<span class="tk-title">Responsibility</span>Every assigned task deserves commitment, regardless of how simple or routine it may seem.'
  ];
  var current = 0;
  var textEl = $('#slide-text');
  var labelEl = $('.takeaway .label');
  var dotsEl = $('#dots');
  dotsEl.innerHTML = '';
  var dotBtns = takeaways.map(function (_, k) {
    var d = document.createElement('button');
    d.setAttribute('aria-label', 'Takeaway ' + (k + 1));
    d.addEventListener('click', function () { showTakeaway(k); });
    dotsEl.appendChild(d);
    return d;
  });
  function showTakeaway(i) {
    current = (i + takeaways.length) % takeaways.length;
    textEl.innerHTML = takeaways[current];
    labelEl.textContent = '0' + (current + 1) + ' / My biggest takeaway';
    dotBtns.forEach(function (d, k) { d.setAttribute('aria-current', k === current ? 'true' : 'false'); });
  }
  $('#prev').addEventListener('click', function () { showTakeaway(current - 1); });
  $('#next').addEventListener('click', function () { showTakeaway(current + 1); });
  showTakeaway(0);

  /* keep the box one size: make room for the longest takeaway at this screen width */
  function fitTakeaways() {
    var shown = textEl.innerHTML, tallest = 0;
    textEl.style.minHeight = '0';
    takeaways.forEach(function (t) {
      textEl.innerHTML = t;
      tallest = Math.max(tallest, textEl.offsetHeight);
    });
    textEl.innerHTML = shown;
    textEl.style.minHeight = tallest + 'px';
  }
  fitTakeaways();
  window.addEventListener('resize', fitTakeaways);
  if (document.fonts) { document.fonts.ready.then(fitTakeaways); }
})();

/* Highlights: 3D cover-flow carousel */
(function () {
  var cf = document.getElementById('cf');
  if (!cf) { return; }
  var cards = Array.prototype.slice.call(cf.querySelectorAll('.cf-card'));
  var dots = document.getElementById('cf-dots');
  var n = cards.length, cur = 0;
  cards.forEach(function (_, i) {
    var b = document.createElement('button');
    b.setAttribute('aria-label', 'Highlight ' + (i + 1));
    b.addEventListener('click', function () { go(i); });
    dots.appendChild(b);
  });
  function go(i) { cur = (i + n) % n; render(); play(); }
  /* move on by itself every 5 seconds; wait while the mouse is over the photos */
  var timer, hovering = false;
  function play() {
    clearTimeout(timer);
    if (!hovering) { timer = setTimeout(function () { go(cur + 1); }, 5000); }
  }
  var stage = cf.querySelector('.cf-stage');
  stage.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hovering = true; play(); } });
  stage.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hovering = false; play(); } });
  function render() {
    cards.forEach(function (c, i) {
      var off = i - cur;
      if (off > n / 2) { off -= n; }
      if (off < -n / 2) { off += n; }
      c.setAttribute('data-off', off);
      c.setAttribute('aria-hidden', off !== 0 ? 'true' : 'false');
    });
    Array.prototype.forEach.call(dots.children, function (d, i) {
      d.setAttribute('aria-current', i === cur ? 'true' : 'false');
    });
  }
  document.getElementById('cf-prev').addEventListener('click', function () { go(cur - 1); });
  document.getElementById('cf-next').addEventListener('click', function () { go(cur + 1); });
  render();
  play();
})();
