/* About Me page: accordion */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.acc-btn'));
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      document.getElementById(btn.getAttribute('aria-controls')).hidden = open;
    });
  });
})();
