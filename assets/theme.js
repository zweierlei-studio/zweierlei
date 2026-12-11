/* ZWEIERLEI Studio — Hell / Dunkel Umschalter + Umami Klick-Events */
(() => {
  "use strict";

  const STORAGE_KEY = "zweierlei_site_theme_v1";
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function track(name, data) {
    try {
      if (window.umami && typeof window.umami.track === "function") {
        window.umami.track(name, data);
      }
    } catch {}
  }

  function applyTheme(t, fromUser = false) {
    const mode = t === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", mode);
    try { localStorage.setItem(STORAGE_KEY, mode); } catch {}
    if (themeMeta) {
      themeMeta.setAttribute("content", mode === "dark" ? "#11100f" : "#ffffff");
    }
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(mode === "dark"));
    });
    if (fromUser) track("design-umgeschaltet", { modus: mode, seite: location.pathname });
  }

  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current, false);

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  });

  // Klick-Events für ausgehende & wichtige Links (Instagram, E-Mail, Rechtliches, Shop)
  document.addEventListener("click", (e) => {
    const a = e.target?.closest?.("a[href]");
    if (!a) return;
    const href = (a.getAttribute("href") || "").trim();
    const seite = location.pathname || "/";
    if (/instagram\.com/i.test(href)) {
      track("instagram-klick", { seite });
    } else if (/^mailto:/i.test(href)) {
      track("email-klick", { seite });
    } else if (/shop\.zweierlei\.studio/i.test(href)) {
      track("shop-klick", { seite });
    } else if (/impressum\.html/i.test(href)) {
      track("rechtliches-klick", { ziel: "impressum", seite });
    } else if (/datenschutz\.html/i.test(href)) {
      track("rechtliches-klick", { ziel: "datenschutz", seite });
    }
  });
})();
