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

  // Add the social media section to every page footer
  document.querySelectorAll('.site-footer').forEach(footer => {
    if (footer.querySelector('.social-links')) return;

    const socialSection = document.createElement('div');
    socialSection.className = 'social-links';
    socialSection.style.cssText =
      'display:flex; flex-direction:column; justify-content:center; align-items:center; gap:14px; margin:18px 0;';

    socialSection.innerHTML = `
      <span style="font-size:0.65rem; letter-spacing:0.10em; white-space:nowrap;">
        FOLLOW LUCIEN VALE
      </span>

      <div style="display:flex; justify-content:center; align-items:center; gap:24px;">

        <a href="https://www.facebook.com/share/1KASx6F3pP/?mibextid=wwXIfr"
           target="_blank" rel="noopener noreferrer"
           aria-label="Lucien Vale on Facebook" title="Facebook"
           style="color:#c6a15b; display:inline-flex; align-items:center;">
          <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27"
               viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7z"/>
          </svg>
        </a>

        <a href="https://www.instagram.com/thereallucienvale/"
           target="_blank" rel="noopener noreferrer"
           aria-label="Lucien Vale on Instagram" title="Instagram"
           style="color:#c6a15b; display:inline-flex; align-items:center;">
          <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27"
               viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"
               aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>
          </svg>
        </a>

        <a href="https://www.pinterest.com/00rc4uw7au9ssqc7h895xjegysidv7/"
           target="_blank" rel="noopener noreferrer"
           aria-label="Lucien Vale on Pinterest" title="Pinterest"
           style="color:#c6a15b; display:inline-flex; align-items:center;">
          <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27"
               viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
               aria-hidden="true">
            <circle cx="12" cy="12" r="9"/>
            <path d="M10.5 16.5 12 10.5c.3-1.2 1-1.8 2-1.8 1.2 0 1.8.8 1.8 1.9 0 1.6-.9 3.4-2.3 3.4-.8 0-1.3-.7-1.1-1.5"/>
            <path d="m10.5 16.5-1 4"/>
          </svg>
        </a>

      </div>
    `;

    const legalNav = footer.querySelector('.legal-nav');
    if (legalNav) {
      legalNav.insertAdjacentElement('afterend', socialSection);
    }
  });
})();
