// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // On mobile, the first tap on a menu item with a dropdown opens it,
  // and a second tap on the same item goes to the page.
  document.querySelectorAll('.has-sub').forEach((hasSub) => {
    const trigger = hasSub.querySelector(':scope > a');
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 860 && !hasSub.classList.contains('open')) {
        e.preventDefault();
        document.querySelectorAll('.has-sub.open').forEach((o) => o.classList.remove('open'));
        hasSub.classList.add('open');
      }
    });
  });

  // Close the mobile menu when a dropdown link is tapped (e.g. jumping to a section on the same page)
  document.querySelectorAll('.sub-menu a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
      toggle.textContent = 'Menu';
      document.body.style.overflow = '';
    });
  });
}

// Contact form — no backend wired up, just a friendly confirmation
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('form-note').style.display = 'block';
    form.reset();
  });
}

// Pre-select the topic dropdown when arriving via an "Enquire" link, e.g. contact.html?topic=1:1%20Coaching
const topicSelect = document.getElementById('topic');
if (topicSelect) {
  const params = new URLSearchParams(window.location.search);
  const topic = params.get('topic');
  if (topic) {
    for (const opt of topicSelect.options) {
      if (opt.value.toLowerCase() === topic.toLowerCase()) {
        topicSelect.value = opt.value;
        break;
      }
    }
  }
}
