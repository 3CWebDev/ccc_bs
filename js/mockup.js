/**
 * Front page: the client websites in the picture of screens scroll by
 * themselves, one at a time.
 *
 * The picture itself stays as it is and is shown right away. The moving
 * screens are laid over it once the page has finished loading. Nothing moves
 * for visitors who ask their device for less motion or to save data, while the
 * picture is off screen, or after Pause.
 */
(function () {
  var base = document.querySelector('img[src*="/images/web-design-tampa-bay-2026"]');
  var box = base && base.parentNode;
  if (!box || box.children.length !== 1 || !box.animate || !window.IntersectionObserver ||
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    (navigator.connection && navigator.connection.saveData)) {
    return;
  }
  // Places are measured in the picture's own size: left, top, width, height.
  var WIDTH = 2400, HEIGHT = 700, TURN = 10000;
  var folder = base.getAttribute('src').replace(/[^/]*$/, 'screens/2026-12-screen-');
  var tablet = [636, 264, 288, 376, 31], phone = [1543, 284, 186, 356, 31];
  // Then: size of the long picture, its three widths, its turn, what covers it.
  var screens = [
    { at: [46, 94, 698, 406], long: 3200 / 1440, widths: [240, 400, 800], turn: 1, under: [tablet] },
    { at: [762, 34, 860, 498], long: 3200 / 1440, widths: [240, 400, 860], turn: 0, under: [tablet, phone] },
    { at: [1654, 94, 700, 406], long: 3200 / 1440, widths: [240, 400, 800], turn: 2, under: [phone] },
    { at: [650, 278, 260, 348], long: 3000 / 768, widths: [120, 200, 400], turn: 3, round: 14 },
    { at: [1554, 295, 164, 335], long: 2600 / 390, widths: [96, 160, 320], turn: 4, round: 21 }
  ];
  var moves = [], paused = false, visible = false, button;

  function place(el, at, inside) {
    inside = inside || [0, 0, WIDTH, HEIGHT];
    el.style.left = (at[0] - inside[0]) / inside[2] * 100 + '%';
    el.style.top = (at[1] - inside[1]) / inside[3] * 100 + '%';
    el.style.width = at[2] / inside[2] * 100 + '%';
    el.style.height = at[3] / inside[3] * 100 + '%';
    return el;
  }
  function make(tag, name) {
    var el = document.createElement(tag);
    el.className = name;
    return el;
  }
  function radius(r, at) {
    return r / at[2] * 100 + '% / ' + r / at[3] * 100 + '%';
  }
  function update() {
    moves.forEach(function (move) {
      move[visible && !paused ? 'play' : 'pause']();
    });
  }

  function build() {
    var layer = make('span', 'mock-layer');
    layer.setAttribute('aria-hidden', 'true');
    var ready = screens.map(function (screen, i) {
      var frame = place(make('span', 'mock-screen'), screen.at);
      var img = new Image();
      img.alt = '';
      img.sizes = Math.ceil(base.offsetWidth * screen.at[2] / WIDTH) + 'px';
      img.srcset = ['tiny', 'small', 'large'].map(function (size, n) {
        return folder + (i + 1) + '-' + size + '.webp ' + screen.widths[n] + 'w';
      }).join(', ');
      frame.appendChild(img);
      (screen.under || []).forEach(function (device) {
        var shadow = place(make('span', 'mock-shadow'), device, screen.at);
        shadow.style.borderRadius = radius(device[4], device);
        frame.appendChild(shadow);
      });
      if (screen.round) {
        frame.style.borderRadius = radius(screen.round, screen.at);
      }
      if (i === 3) {
        // The tablet and phone stand in front, so they are drawn once more.
        [tablet, phone].forEach(function (d) {
          var copy = base.cloneNode();
          copy.className = 'mock-front';
          copy.alt = '';
          copy.style.clipPath = 'inset(' + [d[1] / HEIGHT, 1 - (d[0] + d[2]) / WIDTH, 1 - (d[1] + d[3]) / HEIGHT, d[0] / WIDTH].map(function (n) {
            return n * 100 + '%';
          }).join(' ') + ' round ' + d[4] / WIDTH * 100 + '% / ' + d[4] / HEIGHT * 100 + '%)';
          layer.appendChild(copy);
        });
      }
      layer.appendChild(frame);
      screen.img = img;
      return img.decode();
    });

    // Without every screen, the still picture is better.
    Promise.all(ready).then(function () {
      box.classList.add('mock');
      box.appendChild(layer);
      screens.forEach(function (screen) {
        var far = 1 - (screen.at[3] / screen.at[2]) / screen.long;
        var to = function (part, offset) {
          return { transform: 'translateY(' + -far * part * 100 + '%)', offset: offset, easing: 'cubic-bezier(.45,0,.25,1)' };
        };
        // Down in three steps and back up, then wait for the other screens.
        var turn = function (part) { return (screen.turn + part) / screens.length; };
        moves.push(screen.img.animate([
          to(0, 0), to(0, turn(0)), to(.34, turn(.15)), to(.34, turn(.28)), to(.67, turn(.43)), to(.67, turn(.56)),
          to(1, turn(.71)), to(1, turn(.84)), to(0, turn(.98)), to(0, 1)
        ], { duration: TURN * screens.length, delay: 1500, iterations: Infinity }));
      });
      button = make('button', 'mock-toggle');
      button.type = 'button';
      button.addEventListener('click', function () {
        paused = !paused;
        label();
        update();
      });
      label();
      box.appendChild(button);
      update();
      new IntersectionObserver(function (entries) {
        visible = entries[entries.length - 1].isIntersecting;
        update();
      }).observe(box);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { box.classList.add('is-on'); });
      });
    }).catch(function () {});
  }
  function label() {
    var text = paused ? 'Play the website animation' : 'Pause the website animation';
    button.setAttribute('aria-label', text);
    button.title = text;
    button.classList.toggle('is-paused', paused);
  }

  function later() {
    (window.requestIdleCallback || setTimeout)(build, { timeout: 2000 });
  }
  if (document.readyState === 'complete') {
    later();
  }
  else {
    window.addEventListener('load', later);
  }
})();
