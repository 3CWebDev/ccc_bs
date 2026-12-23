/**
 * "On this page" box: marks the section being read and keeps it in view.
 *
 * The links work without this script.
 */
(function () {
  var list = document.querySelector('.article-toc ul');
  if (!list) {
    return;
  }
  var items = [];
  list.querySelectorAll('a').forEach(function (link) {
    var heading = document.getElementById(link.hash.slice(1));
    if (heading) {
      items.push({ link: link, heading: heading });
    }
  });
  var current = null;
  var waiting = false;

  function update() {
    waiting = false;
    // The box is hidden on phones and tablets.
    if (!list.offsetParent) {
      return;
    }
    // Headings stop below the fixed header, so count one as reached just after that.
    var line = items.length ? parseFloat(getComputedStyle(items[0].heading).scrollMarginTop) + 40 : 0;
    var active = null;
    items.forEach(function (item) {
      if (item.heading.getBoundingClientRect().top <= line) {
        active = item.link;
      }
    });
    if (active === current) {
      return;
    }
    if (current) {
      current.removeAttribute('aria-current');
    }
    current = active;
    if (!active) {
      list.scrollTop = 0;
      return;
    }
    active.setAttribute('aria-current', 'location');
    // Scroll only the list, never the page.
    var box = list.getBoundingClientRect();
    var row = active.getBoundingClientRect();
    if (row.top < box.top + 30 || row.bottom > box.bottom - 30) {
      list.scrollTop += row.top - box.top - (box.height - row.height) / 2;
    }
  }

  function queue() {
    if (!waiting) {
      waiting = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  queue();
})();
