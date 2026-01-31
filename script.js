(function () {
  const root = document.documentElement;
  const body = document.body;

  // ---------- NEW: MOBILE NAV (Hamburger) ----------
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- THEME (Dark Mode Toggle using CSS variables) ----------
  function applyTheme(mode) {
    const isDark = mode === "dark";

    // original behavior (html)
    root.classList.toggle("dark", isDark);

    // NEW: support sections styled with body.dark
    if (body) body.classList.toggle("dark", isDark);

    // NEW: support updated hero/header CSS that uses [data-theme="dark"]
    if (isDark) {
      root.setAttribute("data-theme", "dark");
      if (body) body.setAttribute("data-theme", "dark"); // optional but helps if you used body[data-theme]
    } else {
      root.removeAttribute("data-theme");
      if (body) body.removeAttribute("data-theme");
    }

    const label = document.querySelector(".theme-label");
    if (label) label.textContent = isDark ? "Light Mode" : "Dark Mode";
  }

  const saved = localStorage.getItem("tab_theme");
  applyTheme(saved || "light");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#themeToggle");
    if (!btn) return;

    const next = root.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("tab_theme", next);
    applyTheme(next);
  });

  // ---------- BACK TO TOP (Home requirement + available site-wide) ----------
  const backBtn = document.getElementById("backToTop");
  function updateBackToTop() {
    if (!backBtn) return;
    const show = window.scrollY > 500;
    backBtn.classList.toggle("show", show);
  }
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- MENU FILTER (Menu page requirement) ----------
  const filterBar = document.querySelector(".filter-bar");
  const productCards = Array.from(document.querySelectorAll(".product-card"));

  function setActiveFilterButton(btn) {
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", b === btn ? "true" : "false");
    });
  }

  function filterProducts(category) {
    productCards.forEach(card => {
      const match = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !match);
    });
  }

  if (filterBar && productCards.length) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;

      const category = btn.dataset.filter;
      setActiveFilterButton(btn);
      filterProducts(category);
    });
  }

  // ---------- CONTACT FORM VALIDATION (Contact page requirement) ----------
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");

  function setError(fieldName, message) {
    const err = document.querySelector(`[data-error-for="${fieldName}"]`);
    if (err) err.textContent = message || "";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      ["name", "email", "subject", "message"].forEach(f => setError(f, ""));
      if (statusEl) statusEl.textContent = "";

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      let ok = true;

      if (!name) { setError("name", "Please enter your name."); ok = false; }
      if (!email) { setError("email", "Please enter your email."); ok = false; }
      else if (!isValidEmail(email)) { setError("email", "Please enter a valid email address."); ok = false; }

      if (!subject) { setError("subject", "Please enter a subject."); ok = false; }
      if (!message) { setError("message", "Please enter your message."); ok = false; }

      if (!ok) return;

      if (statusEl) statusEl.textContent = "Success! Your message has been sent (demo).";
      form.reset();
    });
  }
})();
