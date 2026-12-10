/* =========================================================
   Portfolio interactivity
   1. Mobile navigation toggle
   2. Light / dark theme (saved in localStorage)
   3. Header shadow + active nav link on scroll
   4. Project filtering
   5. Scroll-reveal animations
   6. Contact form validation
   7. Footer year
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Mobile navigation ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");

  function setMenu(open) {
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  navToggle.addEventListener("click", () => {
    setMenu(!navMenu.classList.contains("is-open"));
  });

  // Close the menu after a link is tapped or Escape is pressed
  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- 2. Theme toggle ---------- */
  const root = document.documentElement;
  const themeBtn = document.querySelector(".theme-toggle");

  // No saved choice yet? Follow the operating system setting.
  if (!localStorage.getItem("theme") &&
      window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  /* ---------- 3. Header + active section ---------- */
  const header = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }, { passive: true });

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => sectionObserver.observe(section));

  /* ---------- 4. Project filter ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  const emptyMsg = document.querySelector(".empty-msg");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });

      let shown = 0;
      cards.forEach((card) => {
        const categories = card.dataset.category.split(" ");
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) shown++;
      });

      emptyMsg.hidden = shown > 0;
    });
  });

  /* ---------- 5. Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // animate only once
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- 6. Contact form ---------- */
  const form = document.querySelector(".contact-form");
  const statusMsg = form.querySelector(".form-status");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const rules = {
    name: (v) => (v.length >= 2 ? "" : "Please enter your name."),
    email: (v) => (emailPattern.test(v) ? "" : "Please enter a valid email address."),
    message: (v) => (v.length >= 10 ? "" : "Message should be at least 10 characters."),
  };

  function validateField(input) {
    const error = rules[input.name](input.value.trim());
    const field = input.closest(".field");
    field.classList.toggle("has-error", Boolean(error));
    field.querySelector(".error").textContent = error;
    return !error;
  }

  // Re-check a field as the user fixes it
  form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("has-error")) validateField(input);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = [...form.querySelectorAll("input, textarea")];
    const allValid = inputs.map(validateField).every(Boolean);

    if (!allValid) {
      statusMsg.textContent = "";
      form.querySelector(".has-error input, .has-error textarea").focus();
      return;
    }

    // Open the visitor's email app with the message filled in.
    // form.elements is used because form.name would return the form's own name attribute
    const fields = form.elements;
    const name = fields["name"].value.trim();
    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(fields["message"].value.trim() + "\n\n— " + name + " (" + fields["email"].value.trim() + ")");
    const to = document.querySelector('.socials a[href^="mailto:"]').getAttribute("href").replace("mailto:", "");

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    statusMsg.textContent = "Thanks, " + name + "! Your email app should open now.";
    form.reset();
  });

  /* ---------- 7. Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
