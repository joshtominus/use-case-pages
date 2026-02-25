(function () {
  function initFaq() {
    const triggers = document.querySelectorAll('.faq-trigger');
    const items = document.querySelectorAll('.faq-item');

    triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        trigger.setAttribute('aria-expanded', 'false');
        if (panel) panel.hidden = true;
        item.removeAttribute('data-open');
      } else {
        items.forEach((i) => {
          const t = i.querySelector('.faq-trigger');
          const p = t && document.getElementById(t.getAttribute('aria-controls'));
          t.setAttribute('aria-expanded', 'false');
          if (p) p.hidden = true;
          i.removeAttribute('data-open');
        });
        trigger.setAttribute('aria-expanded', 'true');
        if (panel) panel.hidden = false;
        item.setAttribute('data-open', '');
      }
    });
  });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFaq);
  } else {
    initFaq();
  }
})();
