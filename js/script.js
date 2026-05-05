const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const year = document.querySelector("#year");
const transitionDuration = 380;

if (year) {
  year.textContent = new Date().getFullYear();
}

window.addEventListener("pageshow", () => {
  document.body.classList.remove("is-leaving");
  requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
  });
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");

    if (!href) {
      return;
    }

    if (
      link.target === "_blank" ||
      link.hasAttribute("download") ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const targetUrl = new URL(link.href, window.location.href);

    if (targetUrl.origin !== window.location.origin) {
      return;
    }

    event.preventDefault();
    document.body.classList.add("is-leaving");

    window.setTimeout(() => {
      window.location.href = targetUrl.href;
    }, transitionDuration);
  });
});

document.querySelectorAll("[data-product-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const gallery = card?.querySelector("[data-product-gallery]");

    if (!gallery) {
      return;
    }

    const isOpen = !gallery.hasAttribute("hidden");
    gallery.toggleAttribute("hidden", isOpen);
    button.setAttribute("aria-expanded", String(!isOpen));
    button.textContent = isOpen ? "Ver" : "Ocultar";
  });
});
