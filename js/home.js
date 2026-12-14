/* Home page: moment cards and takeaway carousel */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* Moments: reveal the story behind a card */
  var panel = $('#moment-panel');
  $$('.moment').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.moment').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      panel.innerHTML = '';
      var p = document.createElement('p');
      p.textContent = btn.getAttribute('data-text');
      panel.appendChild(p);
    });
  });

  /* Takeaway carousel */
  var takeaways = [
    'Ask early. A short question now saves hours of guessing later.',
    'Good work lives in the details. Check the small things twice.',
    'Every task teaches something, even the ones that feel minor.'
  ];
  var current = 0;
  var textEl = $('#slide-text');
  var dotBtns = $$('#dots button');
  function showTakeaway(i) {
    current = (i + takeaways.length) % takeaways.length;
    textEl.textContent = takeaways[current];
    dotBtns.forEach(function (d, k) { d.setAttribute('aria-current', k === current ? 'true' : 'false'); });
  }
  $('#prev').addEventListener('click', function () { showTakeaway(current - 1); });
  $('#next').addEventListener('click', function () { showTakeaway(current + 1); });
  dotBtns.forEach(function (d, k) { d.addEventListener('click', function () { showTakeaway(k); }); });
})();
