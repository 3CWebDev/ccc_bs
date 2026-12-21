// Preview only: keep ?theme_preview=1 while browsing, and offer a way out.
(function () {
  document.querySelectorAll('a[href]').forEach(function (a) {
    var url = new URL(a.href, location.href);
    if (url.origin === location.origin && /^https?:$/.test(url.protocol) && a.getAttribute('href').charAt(0) !== '#' && !/^\/(admin|user|node\/\d+\/)/.test(url.pathname)) {
      url.searchParams.set('theme_preview', '1');
      a.href = url.href;
    }
  });
  var bar = document.createElement('div');
  bar.className = 'theme-preview-bar';
  bar.setAttribute('role', 'status');
  bar.innerHTML = 'Design preview. Visitors don\'t see this. <a>See the live version</a>';
  var live = new URL(location.href);
  live.searchParams.delete('theme_preview');
  bar.querySelector('a').href = live.href;
  document.body.appendChild(bar);
})();
