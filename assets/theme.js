/* ZWEIERLEI Studio — Hell / Dunkel + DE / EN Umschalter + Umami Klick-Events */
(() => {
  "use strict";

  const THEME_KEY = "zweierlei_site_theme_v1";
  const LANG_KEY = "zweierlei_site_lang_v1";
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const COPY = {
    de: {
      title_home: "ZWEIERLEI — Handgefertigte Ohrringe aus Polymer Clay · Bad Nauheim",
      title_imprint: "Impressum — ZWEIERLEI",
      title_privacy: "Datenschutz — ZWEIERLEI",
      title_withdrawal: "Widerrufsbelehrung — ZWEIERLEI",
      announcement: "EINZELSTÜCKE · HANDMADE IN BAD NAUHEIM · ZWEIERLEI STUDIO",
      nav_back_studio: "← Studio",
      nav_studio: "Studio",
      nav_contact: "Kontakt",
      nav_imprint: "Impressum",
      nav_privacy: "Datenschutz",
      nav_withdrawal: "Widerruf",
      hero_h1: "Handgefertigte Ohrringe aus Polymer Clay · Bad Nauheim",
      about_h2: "Hi, wir sind...",
      about_p1: "...Kathi & Soni von ZWEIERLEI.",
      about_p2: "Seit über 20 Jahren engst verbunden, leben wir mittlerweile in Bad Nauheim und sind schon immer gemeinsam kreativ unterwegs.",
      about_p3: "Nachdem wir bereits Ende 2022 unsere Leidenschaft für Polymer Ton gefunden haben, haben wir 2025 unser Label ZWEIERLEI gegründet.",
      work_h2: "Wir arbeiten mit...",
      work_p1: "Aus Polymer Ton, Edelstahl, Messing und vergoldeten Details entstehen in Handarbeit Stücke mit ganz eigenem Charakter.",
      work_p2: "Dank des Werkstoffes bleiben selbst große Designs federleicht und angenehm zu tragen. Das Material ist wandlungsfähig und nahezu jedes Design ein Unikat.",
      work_p3: "Trends fließen ein - doch den Rest machen wir auf unsere Weise.",
      label_h2: "DAS MACHT UNSER LABEL AUS...",
      label_p1: 'Wir entwerfen handgefertigt fast ausschließlich Einzelstücke - Dinge zum "Habenwollen", Ohrschmuck mit Meinung und nicht copy-and-paste-Designs.',
      values_h2: "IHR & WIR...",
      values_p1: "Zweierlei wächst durch Begegnungen mit Menschen, Orten und Ideen.",
      values_p2: "Ob Concept Store, Designmarkt oder Pop-up-Event: Wir freuen uns über Kooperationen, die zu uns passen - und zu euch.",
      values_p3: "Lasst uns gemeinsam Schönes zeigen, teilen und entdecken. Ihr habt einen Laden, eine Bühne, einen besonderen Ort? Wir bringen Farben, Formen und Handwerk mit. Wir freuen uns auf euer Konzept, euer Interesse, eure Einladung.",
      legal_note_imprint: "",
      legal_note_privacy: "",
      legal_note_withdrawal: "",
      theme_aria: "Darstellung umschalten",
      lang_aria: "Switch to English"
    },
    en: {
      title_home: "ZWEIERLEI — Handmade Polymer Clay Earrings · Bad Nauheim",
      title_imprint: "Imprint — ZWEIERLEI",
      title_privacy: "Privacy Policy — ZWEIERLEI",
      title_withdrawal: "Cancellation & Withdrawal — ZWEIERLEI",
      announcement: "ONE-OF-A-KIND PIECES · HANDMADE IN BAD NAUHEIM · ZWEIERLEI STUDIO",
      nav_back_studio: "← Studio",
      nav_studio: "Studio",
      nav_contact: "Contact",
      nav_imprint: "Imprint",
      nav_privacy: "Privacy",
      nav_withdrawal: "Withdrawal",
      hero_h1: "Handmade Polymer Clay Earrings · Bad Nauheim",
      about_h2: "Hi, we are...",
      about_p1: "...Kathi & Soni from ZWEIERLEI.",
      about_p2: "Closely connected for over 20 years, we now live in Bad Nauheim, Germany, and have always explored our creativity together.",
      about_p3: "After discovering our passion for polymer clay in late 2022, we founded our label ZWEIERLEI in 2025.",
      work_h2: "We work with...",
      work_p1: "Using polymer clay, stainless steel, brass, and gold-plated details, we craft pieces by hand with a character all their own.",
      work_p2: "Thanks to the material, even bold statement designs stay featherlight and comfortable to wear. Polymer clay is endlessly versatile, making almost every pair one of a kind.",
      work_p3: "Trends inspire us — but everything else, we do our own way.",
      label_h2: "WHAT DEFINES OUR LABEL...",
      label_p1: "We design and handcraft almost exclusively one-of-a-kind pieces — things you immediately fall for, earrings with a point of view rather than copy-and-paste designs.",
      values_h2: "YOU & US...",
      values_p1: "Zweierlei grows through encounters with people, places, and ideas.",
      values_p2: "Whether concept store, design market, or pop-up event: we love collaborations that fit us — and fit you.",
      values_p3: "Let's showcase, share, and discover beautiful things together. Do you have a shop, a stage, or a special space? We bring colors, shapes, and craftsmanship. We'd love to hear your concept, your ideas, or your invitation.",
      legal_note_imprint: "Note: Under German law (§ 5 DDG), our official Legal Notice (Impressum) is provided in German.",
      legal_note_privacy: "Note: Under German and EU data protection law, our official Privacy Policy (Datenschutzerklärung) is provided in German.",
      legal_note_withdrawal: "Note: Under German consumer law (Art. 246a EGBGB), our official Cancellation & Withdrawal Policy (Widerrufsbelehrung) is provided in German.",
      theme_aria: "Toggle light/dark mode",
      lang_aria: "Auf Deutsch wechseln"
    }
  };

  function track(name, data) {
    try {
      if (window.umami && typeof window.umami.track === "function") {
        window.umami.track(name, data);
      }
    } catch {}
  }

  function readThemeCookie() {
    try {
      const m = document.cookie.match(/(?:^|;\s*)zweierlei_theme=(dark|light)(?:;|$)/);
      return m ? m[1] : null;
    } catch {
      return null;
    }
  }

  function writeThemeCookie(mode) {
    try {
      const dom = /(^|\.)zweierlei\.studio$/i.test(location.hostname) ? "; domain=.zweierlei.studio" : "";
      const sec = location.protocol === "https:" ? "; Secure" : "";
      document.cookie = "zweierlei_theme=" + mode + dom + "; path=/; max-age=31536000; SameSite=Lax" + sec;
    } catch {}
  }

  function syncThemeLinks(mode) {
    document.querySelectorAll("a[href]").forEach((a) => {
      const raw = (a.getAttribute("href") || "").trim();
      if (!/^https?:\/\/shop\.zweierlei\.studio(\/|$|\?)/i.test(raw)) return;
      try {
        const u = new URL(raw);
        u.searchParams.set("theme", mode);
        a.setAttribute("href", u.toString());
      } catch {}
    });
  }

  function applyTheme(t, fromUser = false) {
    const mode = t === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", mode);
    try { localStorage.setItem(THEME_KEY, mode); } catch {}
    writeThemeCookie(mode);
    if (themeMeta) {
      themeMeta.setAttribute("content", mode === "dark" ? "#0b0b0b" : "#ffffff");
    }
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(mode === "dark"));
    });
    syncThemeLinks(mode);
    if (fromUser) track("design-umgeschaltet", { modus: mode, seite: location.pathname });
  }

  function syncLangLinks(lang) {
    document.querySelectorAll("a[href]").forEach((a) => {
      const raw = (a.getAttribute("href") || "").trim();
      if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:")) return;
      const isInternalOrShop =
        /^(https?:\/\/)?(shop\.)?zweierlei\.studio(\/|$|\?)/i.test(raw) ||
        /^(index|impressum|datenschutz|widerruf)\.html($|\?)/i.test(raw);
      if (!isInternalOrShop) return;
      try {
        const u = new URL(raw, location.href);
        if (lang === "en") u.searchParams.set("lang", "en");
        else u.searchParams.delete("lang");
        const isRelative = !/^https?:\/\//i.test(raw);
        a.setAttribute("href", isRelative ? (u.pathname.replace(/^\//, "") + u.search + u.hash) : u.toString());
      } catch {}
    });
  }

  function applyLang(l, fromUser = false) {
    const lang = l === "en" ? "en" : "de";
    const dict = COPY[lang];
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    try { localStorage.setItem(LANG_KEY, lang); } catch {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && key in dict) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-legal-en-note]").forEach((el) => {
      const key = el.getAttribute("data-legal-en-note");
      const text = dict[key] || "";
      el.textContent = text;
      el.hidden = !text;
    });

    const pageType = document.body.getAttribute("data-page") || "home";
    const titleKey = "title_" + pageType;
    if (dict[titleKey]) document.title = dict[titleKey];

    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = lang === "de" ? "EN" : "DE";
      btn.setAttribute("aria-label", dict.lang_aria);
      btn.setAttribute("title", dict.lang_aria);
    });

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", dict.theme_aria);
    });

    syncLangLinks(lang);
    if (fromUser) track("sprache-umgeschaltet", { sprache: lang, seite: location.pathname });
  }

  const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(currentTheme, false);

  const urlLang = new URLSearchParams(location.search).get("lang");
  let savedLang = null;
  try { savedLang = localStorage.getItem(LANG_KEY); } catch {}
  const initialLang = (urlLang === "en" || urlLang === "de") ? urlLang : (savedLang === "en" || savedLang === "de" ? savedLang : "de");
  applyLang(initialLang, false);

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  });

  window.addEventListener("pageshow", () => {
    const ck = readThemeCookie();
    if (ck && ck !== document.documentElement.getAttribute("data-theme")) {
      applyTheme(ck, false);
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY && (e.newValue === "dark" || e.newValue === "light")) {
      applyTheme(e.newValue, false);
    }
  });

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-lang") === "en" ? "de" : "en";
      applyLang(next, true);
    });
  });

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
    } else if (/widerruf\.html/i.test(href)) {
      track("rechtliches-klick", { ziel: "widerruf", seite });
    }
  });
})();
