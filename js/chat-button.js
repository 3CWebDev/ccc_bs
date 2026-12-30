/**
 * Keeps the chat button (Answer Desk module) from covering forms and side boxes.
 *
 * Watches the bottom right corner of the window, where the button is. While a
 * form or side box is there, the button gets the class "is-in-the-way", and
 * css/chat-button.css makes it smaller or, on phones, hides it.
 */
(function () {
  var button = document.querySelector('.answerdesk--right .answerdesk-launcher');
  var boxes = document.querySelectorAll('.webform-submission-form, .article-versions, .article-list__help');
  if (!button || !boxes.length || !window.IntersectionObserver) {
    return;
  }
  // The corner, in pixels: a little larger than the button with its words.
  var WIDTH = 220, HEIGHT = 90;
  var observer, size;

  function watch() {
    var root = document.documentElement;
    var now = root.clientWidth + 'x' + window.innerHeight;
    if (now === size) {
      return;
    }
    size = now;
    if (observer) {
      observer.disconnect();
    }
    var behind = new Set();
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        behind[entry.isIntersecting ? 'add' : 'delete'](entry.target);
      });
      button.classList.toggle('is-in-the-way', behind.size > 0);
    }, { rootMargin: -Math.max(0, window.innerHeight - HEIGHT) + 'px 0px 0px ' + -Math.max(0, root.clientWidth - WIDTH) + 'px' });
    boxes.forEach(function (box) { observer.observe(box); });
  }

  watch();
  window.addEventListener('resize', watch);
})();
