// Load the Google Analytics file once the page is in use, instead of while it is still being built.
// The module's own inline script stays in the page, so visits, clicks and leads wait in window.dataLayer
// and are sent when the file arrives. Used when the "refresh_analytics" theme setting is on.
(function () {
  var json = document.querySelector('script[data-drupal-selector="drupal-settings-json"]');
  var src = json && JSON.parse(json.textContent).cccBsAnalytics;
  if (!src) {
    return;
  }
  var signs = ['pointerdown', 'pointermove', 'touchstart', 'keydown', 'scroll'];
  var options = { capture: true, passive: true };
  var started = false;
  function load() {
    if (started) {
      return;
    }
    started = true;
    signs.forEach(function (type) { window.removeEventListener(type, load, options); });
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    document.head.appendChild(s);
  }
  // A sent form is reported from its thank-you page, so don't wait there.
  if (/\/confirmation$/.test(location.pathname)) {
    load();
    return;
  }
  signs.forEach(function (type) { window.addEventListener(type, load, options); });
  // Visitors who only read: three seconds after the page is ready.
  function later() { setTimeout(load, 3000); }
  if (document.readyState === 'complete') {
    later();
  }
  else {
    window.addEventListener('load', later);
  }
})();
