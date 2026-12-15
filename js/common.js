/* Shared by every page: back-to-top button and fade-out when leaving a page */
(function () {
  var toTop = document.getElementById('to-top');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || reduce || e.defaultPrevented || e.button !== 0) { return; }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
    if (a.target && a.target !== '_self') { return; }
    if (a.hasAttribute('download')) { return; }
    if (a.protocol !== location.protocol || a.host !== location.host) { return; }
    if (a.pathname === location.pathname && a.search === location.search) { return; }
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(function () { location.href = a.href; }, 250);
  });
  /* Coming back with the browser's back button can restore the page mid-fade */
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { document.body.classList.remove('leaving'); }
  });
})();
