(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }
  const config = window.LUCIEN_SITE || {};
  document.querySelectorAll('[data-social-link]').forEach(link => {
    if (config.instagramUrl) link.href = config.instagramUrl;
  });
  document.querySelectorAll('[data-book-link]').forEach(link => {
    if (config.bookPurchaseUrl) {
      link.href = config.bookPurchaseUrl;
      link.classList.remove('is-disabled');
    }
  });
})();
