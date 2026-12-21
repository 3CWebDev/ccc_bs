// Report a sent contact form to Google Analytics as a lead, once, when the confirmation page appears.
// Only the topic and the page are reported, never what the visitor typed.
(function () {
  var key = 'cccLead';
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (e.defaultPrevented || !form.classList || !form.classList.contains('webform-submission-contact-form')) {
      return;
    }
    var topic = form.querySelector('[name="topic"]');
    try {
      sessionStorage.setItem(key, JSON.stringify({ topic: (topic && topic.value) || 'Not chosen', page: location.pathname, time: Date.now() }));
    }
    catch (err) {}
  });

  if (location.pathname !== '/contact/confirmation') {
    return;
  }
  var lead;
  try {
    lead = JSON.parse(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
  }
  catch (err) {}
  if (lead && Date.now() - lead.time < 600000 && typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', { lead_topic: lead.topic, lead_page: lead.page });
  }
})();
