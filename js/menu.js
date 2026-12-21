/**
 * Phone menu: tapping anywhere on an item with a submenu opens it in place.
 *
 * Runs before the off-canvas menu is built. Without it, the menu still works
 * the old way, with a small arrow beside the link.
 */
(function () {
  var menu = document.getElementById('off-canvas');
  if (!menu) {
    return;
  }

  // The parent link now opens its submenu, so its own page is listed inside.
  menu.querySelectorAll('li > ul').forEach(function (list) {
    var link = list.parentNode.querySelector(':scope > a[href]');
    if (!link) {
      return;
    }
    var item = document.createElement('li');
    var all = document.createElement('a');
    all.href = link.getAttribute('href');
    all.textContent = 'ALL ' + link.textContent.trim();
    if (link.pathname === location.pathname) {
      item.className = 'menu-item--active-trail';
      list.parentNode.classList.remove('menu-item--active-trail');
    }
    item.appendChild(all);
    list.insertBefore(item, list.firstChild);
  });

  function parentLink(target) {
    var link = target.closest('a.mm-listitem__text');
    return link && link.parentNode.querySelector(':scope > .mm-listitem__btn') ? link : null;
  }

  // Capture, so the menu's own link handling doesn't also run.
  menu.addEventListener('click', function (event) {
    var link = parentLink(event.target);
    if (link) {
      event.preventDefault();
      event.stopPropagation();
      link.parentNode.querySelector(':scope > .mm-listitem__btn').click();
    }
  }, true);
  menu.addEventListener('keydown', function (event) {
    if (event.key === ' ' && parentLink(event.target)) {
      event.preventDefault();
      event.target.click();
    }
  });

  // Tell screen readers that it's a button, and whether it's open.
  function describe() {
    menu.querySelectorAll('.mm-listitem > .mm-listitem__btn').forEach(function (arrow) {
      var link = arrow.parentNode.querySelector(':scope > .mm-listitem__text');
      if (!link) {
        return;
      }
      var open = String(arrow.parentNode.classList.contains('mm-listitem_opened'));
      if (link.getAttribute('aria-expanded') !== open) {
        link.setAttribute('role', 'button');
        link.setAttribute('aria-expanded', open);
        arrow.setAttribute('aria-hidden', 'true');
        arrow.setAttribute('tabindex', '-1');
      }
    });
  }
  new MutationObserver(describe).observe(menu, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
})();
