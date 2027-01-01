/* Weekly Journal on phones: the folders are filed in a stack you can flip through like a carousel */
(function () {
  var deck = document.getElementById('folders');
  if (!deck) { return; }
  var cards = Array.prototype.slice.call(deck.querySelectorAll('.folder'));
  var phone = window.matchMedia('(max-width:640px)');
  var current = 0, startX = null, swiped = false;

  cards.forEach(function (card) {
    var range = card.querySelector('.range');
    card.querySelector('.tab').textContent = range ? range.textContent : '';
  });

  var nav = document.createElement('div');
  nav.className = 'deck-nav';
  nav.innerHTML =
    '<button class="arrow" type="button" aria-label="Previous week">←</button>' +
    '<span class="deck-count" aria-live="polite"></span>' +
    '<button class="arrow" type="button" aria-label="Next week">→</button>';
  deck.parentNode.insertBefore(nav, deck.nextSibling);
  var arrows = nav.querySelectorAll('.arrow');
  var count = nav.querySelector('.deck-count');

  function draw() {
    cards.forEach(function (card, i) {
      /* count forward from the front folder, wrapping round after the last week */
      var off = (i - current + cards.length) % cards.length;
      if (off === cards.length - 1) { off = -1; } /* the one just flipped past */
      /* -1: flipped away, 0: front, 1 to 3: peeking behind, 4: tucked out of sight */
      card.setAttribute('data-deck', off < 0 ? '-1' : String(Math.min(off, 4)));
      if (phone.matches && (off < 0 || off > 3)) {
        card.tabIndex = -1;
        card.setAttribute('aria-hidden', 'true');
      } else {
        card.removeAttribute('tabindex');
        card.removeAttribute('aria-hidden');
      }
    });
    count.textContent = 'Week ' + (current + 1) + ' of ' + cards.length;
  }

  function go(i) {
    current = (i + cards.length) % cards.length; /* after the last week comes week 1 */
    draw();
  }

  arrows[0].addEventListener('click', function () { go(current - 1); });
  arrows[1].addEventListener('click', function () { go(current + 1); });

  /* a folder behind comes to the front first; tapping the front one opens it */
  deck.addEventListener('click', function (e) {
    if (!phone.matches) { return; }
    if (e.detail === 0) { swiped = false; } /* keyboard, not a swipe */
    var i = cards.indexOf(e.target.closest('.folder'));
    if (swiped || (i > -1 && i !== current)) {
      e.stopPropagation();
      e.preventDefault();
      if (!swiped) { go(i); }
      swiped = false;
    }
  }, true);

  deck.addEventListener('pointerdown', function (e) { startX = e.clientX; swiped = false; });
  deck.addEventListener('pointerup', function (e) {
    if (startX === null || !phone.matches) { return; }
    var moved = e.clientX - startX;
    startX = null;
    if (Math.abs(moved) > 40) {
      swiped = true;
      go(current + (moved < 0 ? 1 : -1));
    }
  });
  deck.addEventListener('pointercancel', function () { startX = null; });

  deck.addEventListener('keydown', function (e) {
    if (!phone.matches || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) { return; }
    e.preventDefault();
    go(current + (e.key === 'ArrowRight' ? 1 : -1));
    cards[current].focus();
  });

  /* coming back from an entry, keep the week you were reading in front */
  var list = document.getElementById('folder-list');
  new MutationObserver(function () {
    var week = /^Week (\d+)/.exec(document.getElementById('entry-title').textContent);
    if (!list.hidden && week) { go(week[1] - 1); }
  }).observe(list, { attributes: true, attributeFilter: ['hidden'] });

  if (phone.addEventListener) { phone.addEventListener('change', draw); }
  draw();
})();
