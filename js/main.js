/* =========================================================
   Portfolio interactivity
   1. Active nav link while scrolling
   2. "110" count-up on the course index card
   3. Project filter
   4. Scroll-reveal animations
   5. Copy email button
   6. Contact form validation
   7. Footer year
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Active nav link ---------- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => sectionObserver.observe(section));

  /* ---------- 2. Count-up number ---------- */
  const counter = document.querySelector("[data-count]");
  if (counter && !reduceMotion) {
    const target = Number(counter.dataset.count);
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out
      counter.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- 3. Project filter ---------- */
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
        const match = filter === "all" || card.dataset.category.split(" ").includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) shown++;
      });

      emptyMsg.hidden = shown > 0;
    });
  });

  /* ---------- 4. Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // animate only once
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- 5. Copy email ---------- */
  const copyBtn = document.querySelector(".copy-btn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      copyBtn.textContent = "Copied!";
    } catch {
      copyBtn.textContent = "Couldn't copy";
    }
    setTimeout(() => { copyBtn.textContent = "Copy email"; }, 2000);
  });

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

  // Re-check a field while the visitor is fixing it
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

    // form.elements is used because form.name would return the form's own name attribute
    const fields = form.elements;
    const name = fields["name"].value.trim();
    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(
      fields["message"].value.trim() + "\n\n- " + name + " (" + fields["email"].value.trim() + ")"
    );
    const to = copyBtn.dataset.copy;

    // Opens the visitor's email app with the message filled in
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    statusMsg.textContent = "Thanks, " + name + "! Your email app should open now.";
    form.reset();
  });

  /* ---------- 7. Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
