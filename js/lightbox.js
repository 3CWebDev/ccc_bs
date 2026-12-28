/**
 * Article images: click to see them larger.
 *
 * Only images shown smaller than their real size get this. The large view fits
 * the screen first, and a click switches between that and full size. On a
 * phone, where fitting wouldn't help, it opens at full size and can be dragged.
 */
(function () {
  var images = document.querySelectorAll('.article-main .content img, .pj-hero img, .pj-body img');
  if (!images.length || !window.HTMLDialogElement) {
    return;
  }
  var dialog, stage, large, size;

  // An image that links somewhere useful keeps its link. Some old articles
  // link an image to the article itself, or to the image file.
  function linksElsewhere(img) {
    var link = img.closest('a[href]');
    if (!link) {
      return false;
    }
    var here = window.drupalSettings && drupalSettings.path ? '/' + drupalSettings.path.currentPath : '';
    var same = link.host === location.host && (link.pathname === location.pathname || link.pathname === here);
    return !same && !/\.(png|jpe?g|gif|webp)$/i.test(link.pathname);
  }

  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.innerHTML = '<div class="lightbox-stage" tabindex="0"><img alt=""></div><button type="button" class="lightbox-close" aria-label="Close image"><span aria-hidden="true">&times;</span></button>';
    stage = dialog.firstChild;
    large = stage.firstChild;
    dialog.querySelector('.lightbox-close').addEventListener('click', function () { dialog.close(); });
    stage.addEventListener('click', function (event) {
      if (event.target !== large) {
        dialog.close();
      }
      else if (dialog.classList.contains('is-full') || large.clientWidth < large.naturalWidth - 1) {
        zoom(!dialog.classList.contains('is-full'), event);
      }
      else {
        dialog.close();
      }
    });
    dialog.addEventListener('close', function () {
      document.documentElement.classList.remove('has-lightbox');
    });
    document.body.appendChild(dialog);
  }

  // The full size of a picture. One with srcset may show a smaller copy.
  function full(img, side) {
    var natural = side === 'width' ? img.naturalWidth : img.naturalHeight;
    return img.srcset && Number(img.getAttribute(side)) || natural;
  }

  // Zoom in on the spot that was clicked.
  function zoom(close, event) {
    var box = large.getBoundingClientRect();
    var x = event ? (event.clientX - box.left) / box.width : 0;
    var y = event ? (event.clientY - box.top) / box.height : 0;
    dialog.classList.toggle('is-full', close);
    dialog.classList.toggle('can-zoom', !close && large.clientWidth < size - 1);
    stage.scrollLeft = close ? large.offsetWidth * x - stage.clientWidth / 2 : 0;
    stage.scrollTop = close ? large.offsetHeight * y - stage.clientHeight / 2 : 0;
  }

  function open(img) {
    if (!dialog) {
      build();
    }
    large.src = img.src;
    large.alt = img.alt;
    // Known sizes avoid a jump while the image loads.
    size = full(img, 'width');
    large.width = size;
    large.height = full(img, 'height');
    dialog.setAttribute('aria-label', img.alt || 'Larger image');
    dialog.classList.remove('is-full');
    document.documentElement.classList.add('has-lightbox');
    dialog.showModal();
    // The original may still be loading, and has no size on the screen until then.
    function fit() {
      zoom(large.clientWidth < img.clientWidth * 1.2);
    }
    large.onload = fit;
    if (large.complete) {
      fit();
    }
  }

  // Say so once, under the first image that opens.
  var hinted = false;
  function hint(img) {
    // Not under the banner at the top, where it would push the text down.
    if (hinted || img.closest('.field--name-field-image, .pj')) {
      return;
    }
    hinted = true;
    var note = document.createElement('span');
    note.className = 'lightbox-hint';
    note.textContent = window.matchMedia('(hover: none)').matches ? 'Tap an image to enlarge it' : 'Click an image to enlarge it';
    (img.closest('a') || img).insertAdjacentElement('afterend', note);
  }

  function prepare(img) {
    if (linksElsewhere(img)) {
      return;
    }
    function check() {
      var bigger = full(img, 'width') > img.clientWidth * 1.1 && img.clientWidth > 0;
      img.classList.toggle('is-zoomable', bigger);
      if (bigger) {
        img.setAttribute('role', 'button');
        img.setAttribute('aria-haspopup', 'dialog');
        img.setAttribute('aria-label', 'Enlarge image' + (img.alt ? ': ' + img.alt : ''));
        img.tabIndex = 0;
        hint(img);
      }
      else {
        ['role', 'aria-haspopup', 'aria-label', 'tabindex'].forEach(function (name) { img.removeAttribute(name); });
      }
    }
    img.addEventListener('load', check);
    window.addEventListener('resize', check);
    if (img.complete) {
      check();
    }
    img.addEventListener('click', function (event) {
      if (img.classList.contains('is-zoomable')) {
        event.preventDefault();
        open(img);
      }
    });
    img.addEventListener('keydown', function (event) {
      if ((event.key === 'Enter' || event.key === ' ') && img.classList.contains('is-zoomable')) {
        event.preventDefault();
        open(img);
      }
    });
  }

  images.forEach(prepare);
})();
