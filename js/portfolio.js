/**
 * @file
 * Filter buttons for the portfolio. A link can open a filter: #resorts.
 */
(function () {
  'use strict';

  var filters = [
    ['all', 'All'],
    ['resorts', 'Resorts & Condos'],
    ['stores', 'Online Stores'],
    ['health-education', 'Health & Education'],
    ['custom', 'Custom Features'],
    ['drupal-11', 'Drupal 11']
  ];
  var list = document.querySelector('.view-portfolio- .item-list ul');
  if (!list) {
    return;
  }
  var projects = Array.prototype.slice.call(list.children);
  var bar = document.createElement('div');
  var status = document.createElement('p');
  bar.className = 'pf-filters';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Show projects');
  status.className = 'pf-status';
  status.setAttribute('role', 'status');

  function matches(project, name) {
    return name === 'all' || (project.getAttribute('data-tags') || '').split(' ').indexOf(name) !== -1;
  }

  function show(name) {
    var count = 0;
    projects.forEach(function (project) {
      var match = matches(project, name);
      project.hidden = !match;
      count += match ? 1 : 0;
    });
    Array.prototype.forEach.call(bar.children, function (button) {
      button.setAttribute('aria-pressed', String(button.value === name));
    });
    status.textContent = name === 'all' ? 'Showing all ' + count + ' projects' : 'Showing ' + count + ' of ' + projects.length + ' projects';
  }

  function fromAddress() {
    var name = window.location.hash.slice(1);
    return bar.querySelector('button[value="' + name.replace(/[^a-z0-9-]/g, '') + '"]') ? name : 'all';
  }

  filters.forEach(function (filter) {
    var total = projects.filter(function (project) { return matches(project, filter[0]); }).length;
    if (!total) {
      return;
    }
    var button = document.createElement('button');
    var number = document.createElement('span');
    button.type = 'button';
    button.value = filter[0];
    button.textContent = filter[1] + ' ';
    number.textContent = total;
    button.appendChild(number);
    button.addEventListener('click', function () {
      show(filter[0]);
      window.history.replaceState(null, '', filter[0] === 'all' ? window.location.pathname + window.location.search : '#' + filter[0]);
    });
    bar.appendChild(button);
  });

  list.parentNode.insertBefore(bar, list);
  list.parentNode.insertBefore(status, list);
  window.addEventListener('hashchange', function () { show(fromAddress()); });
  show(fromAddress());
})();
