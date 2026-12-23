/**
 * Client quotes on the front page.
 *
 * They change by themselves only on wide screens, and not for visitors who ask
 * their device for less motion. The Pause button, or using any other control,
 * stops them. On a phone, quotes of different lengths would keep moving the
 * contact form below.
 */
(function ($) {
  var box = document.getElementById('testimonial-carousel');
  var toggle = box && box.querySelector('.quotes-toggle');
  if (!toggle || !$.fn.carousel) {
    return;
  }
  var inner = box.querySelector('.carousel-inner');
  var dots = box.querySelectorAll('.quotes-dot');
  var auto = matchMedia('(min-width: 768px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var playing = auto;

  function show() {
    toggle.textContent = playing ? toggle.dataset.pause : toggle.dataset.play;
    toggle.classList.toggle('is-paused', !playing);
    // Read a new quote aloud only when the visitor asked for it.
    inner.setAttribute('aria-live', playing ? 'off' : 'polite');
  }
  function play(on) {
    if (on !== playing) {
      playing = on;
      $(box).carousel(on ? 'cycle' : 'pause');
      show();
    }
  }

  $(box).carousel({ interval: auto ? 7000 : false });
  $(box).on('slid.bs.carousel', function () {
    dots.forEach(function (dot) {
      if (dot.parentNode.classList.contains('active')) {
        dot.setAttribute('aria-current', 'true');
      }
      else {
        dot.removeAttribute('aria-current');
      }
    });
  });
  toggle.hidden = !auto;
  toggle.addEventListener('click', function () {
    play(!playing);
  });
  box.addEventListener('focusin', function (event) {
    if (event.target !== toggle) {
      play(false);
    }
  });
  box.addEventListener('click', function (event) {
    if (event.target.closest('button') !== toggle) {
      play(false);
    }
  });
  show();
})(jQuery);
