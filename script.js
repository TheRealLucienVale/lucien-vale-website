(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const config = window.LUCIEN_SITE || {};
  const social = document.querySelector("[data-social-link]");
  if (social && config.instagramUrl) social.href = config.instagramUrl;

  document.querySelectorAll('a[href="#collection"]').forEach(link => {
    link.addEventListener("click", () => {
      // Collection purchase link will be wired after the official retailer URL is supplied.
    });
  });
})();
