/* ZWEIERLEI Studio — Hell / Dunkel Umschalter (identisch zum Shop) */
(() => {
  "use strict";

  const STORAGE_KEY = "zweierlei_site_theme_v1";
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(t) {
    const mode = t === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", mode);
    try { localStorage.setItem(STORAGE_KEY, mode); } catch {}
    if (themeMeta) {
      themeMeta.setAttribute("content", mode === "dark" ? "#11100f" : "#ffffff");
    }
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(mode === "dark"));
    });
  }

  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current);

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  });
})();
