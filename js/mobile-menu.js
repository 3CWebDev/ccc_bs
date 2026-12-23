/**
 * Opens and closes the phone menu, a native dialog.
 *
 * The browser keeps focus inside, closes it with Esc (or Back on Android) and
 * returns focus to the Menu button.
 */
(function () {
  var menu = document.getElementById('mnav');
  var opener = document.querySelector('[data-mnav-open]');
  if (!menu || !opener || typeof menu.showModal !== 'function') {
    return;
  }
  var root = document.documentElement;
  var area = menu.querySelector('.mnav-scroll');
  var timer = null;

  // Shows a soft edge above the buttons while there is more to scroll to.
  function edge() {
    menu.classList.toggle('has-more', area.scrollHeight - area.scrollTop - area.clientHeight > 12);
  }

  function open() {
    if (menu.open) {
      return;
    }
    // Line up with the bar on the page, which can sit below a colored line.
    menu.style.paddingTop = Math.max(0, opener.parentNode.getBoundingClientRect().top) + 'px';
    menu.showModal();
    root.classList.add('mnav-open');
    opener.setAttribute('aria-expanded', 'true');
    // Bring the current service into view when the list is longer than the screen.
    var here = area.querySelector('.mnav-fold [aria-current]');
    area.scrollTop = 0;
    if (here && here.getBoundingClientRect().bottom > area.getBoundingClientRect().bottom - 40) {
      area.scrollTop = here.getBoundingClientRect().top - area.getBoundingClientRect().top - area.clientHeight / 2;
    }
    edge();
  }

  function close() {
    if (!menu.open || timer) {
      return;
    }
    menu.classList.add('is-closing');
    timer = setTimeout(function () {
      menu.close();
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 140);
  }

  opener.addEventListener('click', open);
  menu.querySelector('[data-mnav-close]').addEventListener('click', close);
  menu.addEventListener('close', function () {
    clearTimeout(timer);
    timer = null;
    menu.classList.remove('is-closing');
    root.classList.remove('mnav-open');
    opener.setAttribute('aria-expanded', 'false');
  });

  // Services open in place, and move up so more of them fit on the screen.
  menu.querySelectorAll('.mnav-row[aria-expanded]').forEach(function (row) {
    var group = row.parentNode;
    row.addEventListener('click', function () {
      var show = row.getAttribute('aria-expanded') !== 'true';
      var top = group.getBoundingClientRect().top - area.getBoundingClientRect().top + area.scrollTop;
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      row.setAttribute('aria-expanded', String(show));
      setTimeout(function () {
        if (show ? group.getBoundingClientRect().bottom > area.getBoundingClientRect().bottom : area.scrollTop > top) {
          area.scrollTo({ top: top, behavior: calm ? 'auto' : 'smooth' });
        }
        edge();
      }, calm ? 0 : 250);
    });
  });
  area.addEventListener('scroll', edge, { passive: true });
  window.addEventListener('resize', edge);

  // The menu isn't used on wide screens, or after going back to a saved page.
  window.matchMedia('(min-width: 851px)').addEventListener('change', function (query) {
    if (query.matches && menu.open) {
      menu.close();
    }
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted && menu.open) {
      menu.close();
    }
  });
})();
