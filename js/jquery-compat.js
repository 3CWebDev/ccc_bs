// The menu's hoverIntent and Bootstrap 3 use two helpers that jQuery 4 removed.
(function ($) {
  $.isFunction = $.isFunction || function (value) {
    return typeof value === 'function';
  };
  $.camelCase = $.camelCase || function (value) {
    return value.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, function (all, letter) {
      return letter.toUpperCase();
    });
  };
})(jQuery);
