// Load the contact section background when it is close to view, and reCAPTCHA when a visitor starts a form.
(function () {
  var banner = document.getElementById('cta-two');
  if (banner && 'IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        banner.classList.add('is-near');
        seen.disconnect();
      }
    }, { rootMargin: '600px' });
    seen.observe(banner);
  }
  else if (banner) {
    banner.classList.add('is-near');
  }

  // The site's own icon file only has the icons in use (css/fonts.css). If a
  // page has any other Font Awesome icon, load the full set.
  var other = [].some.call(document.querySelectorAll('.fa, .fas, .far, .fab'), function (icon) {
    return /^(none|normal)$/.test(getComputedStyle(icon, '::before').content);
  });
  if (other) {
    var icons = document.createElement('link');
    icons.rel = 'stylesheet';
    icons.href = 'https://use.fontawesome.com/releases/v5.0.12/css/all.css';
    icons.integrity = 'sha384-G0fIWCsCzJIMAVNQPfjH08cyYaUtMwjJwqiRKxxE/rx96Uroj1BtIQ6MLJuheaO9';
    icons.crossOrigin = 'anonymous';
    document.head.appendChild(icons);
  }

  var json = document.querySelector('script[data-drupal-selector="drupal-settings-json"]');
  var src = json && JSON.parse(json.textContent).cccBsRecaptcha;
  if (!src) {
    return;
  }
  var started = false;
  function load() {
    if (started) {
      return;
    }
    started = true;
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onerror = function () { started = false; };
    document.head.appendChild(s);
  }
  function form(e) {
    var f = e.target.closest && e.target.closest('form');
    return f && f.querySelector('.g-recaptcha') ? f : null;
  }
  ['focusin', 'pointerdown', 'input'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (form(e)) {
        load();
      }
    }, true);
  });
  // Never send a form before its security check has had a chance to appear.
  document.addEventListener('submit', function (e) {
    var f = form(e);
    var box = f && f.querySelector('.g-recaptcha');
    if (box && !box.classList.contains('recaptcha-processed')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      load();
      box.scrollIntoView({ block: 'center' });
    }
  }, true);
  // A form that came back with errors was already in use.
  if (document.querySelector('form .has-error .form-control, form .error, .alert-danger')) {
    load();
  }
})();
