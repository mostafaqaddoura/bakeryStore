/* ✅ script.js (ADD this block at the bottom of your existing file) */
(() => {
  const navBtn = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");

  if (navBtn && nav) {
    navBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Theme compatibility: supports BOTH html.dark and data-theme="dark"
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");

  function getMode() {
    return root.classList.contains("dark") || root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setMode(mode) {
    root.classList.toggle("dark", mode === "dark");
    root.setAttribute("data-theme", mode);
    localStorage.setItem("tab_theme", mode);
  }

  const saved = localStorage.getItem("tab_theme");
  if (saved === "dark" || saved === "light") setMode(saved);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      setMode(getMode() === "dark" ? "light" : "dark");
    });
  }
})();
