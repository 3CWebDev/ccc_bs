/**
 * Lets a keyboard scroll wide code samples and tables sideways.
 */
(function () {
  function check() {
    document.querySelectorAll('.main-container pre, .main-container .table-responsive').forEach(function (box, i) {
      if (box.scrollWidth > box.clientWidth + 1) {
        box.tabIndex = 0;
        box.setAttribute('role', 'region');
        box.setAttribute('aria-label', (box.tagName === 'PRE' ? 'Code sample ' : 'Table ') + (i + 1));
      }
      else if (box.getAttribute('role') === 'region') {
        box.removeAttribute('tabindex');
        box.removeAttribute('role');
        box.removeAttribute('aria-label');
      }
    });
  }
  check();
  window.addEventListener('load', check);
  window.addEventListener('resize', check);
})();
