/**
 * Article images: click to see them larger.
 *
 * Only images shown smaller than their real size get this. The large view fits
 * the screen first, and a click switches between that and full size. On a
 * phone, where fitting wouldn't help, it opens at full size and can be dragged.
 */
(function () {
  var images = document.querySelectorAll('.article-main .content img');
  if (!images.length || !window.HTMLDialogElement) {
    return;
  }
  var dialog, stage, large;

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

  // Zoom in on the spot that was clicked.
  function zoom(full, event) {
    var box = large.getBoundingClientRect();
    var x = event ? (event.clientX - box.left) / box.width : 0;
    var y = event ? (event.clientY - box.top) / box.height : 0;
    dialog.classList.toggle('is-full', full);
    dialog.classList.toggle('can-zoom', !full && large.clientWidth < large.naturalWidth - 1);
    stage.scrollLeft = full ? large.offsetWidth * x - stage.clientWidth / 2 : 0;
    stage.scrollTop = full ? large.offsetHeight * y - stage.clientHeight / 2 : 0;
  }

  function open(img) {
    if (!dialog) {
      build();
    }
    large.src = img.currentSrc || img.src;
    large.alt = img.alt;
    // Known sizes avoid a jump, since the image is already loaded.
    large.width = img.naturalWidth;
    large.height = img.naturalHeight;
    dialog.setAttribute('aria-label', img.alt || 'Larger image');
    dialog.classList.remove('is-full');
    document.documentElement.classList.add('has-lightbox');
    dialog.showModal();
    zoom(large.clientWidth < img.clientWidth * 1.2);
  }

  // Say so once, under the first image that opens.
  var hinted = false;
  function hint(img) {
    if (hinted) {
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
      var bigger = img.naturalWidth > img.clientWidth * 1.1 && img.clientWidth > 0;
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
