(() => {
  "use strict";
  if (window.nxSpecialCatalogReady) return;
  const required = [
    { key: "partner", selector: 'script[src^="/js/partner/partner-"]', loaded: () => window.nxPartnerCatalogLoaded === true, starting: () => window.nxPartnerCatalogStarting === true, url: "/js/partner-translations.js?v=20261229-r26-source" },
    { key: "legacy", selector: 'script[src^="/js/legacy/legacy-"]', loaded: () => window.nxLegacyCatalogLoaded === true, starting: () => window.nxLegacyCatalogStarting === true, url: "/js/legacy-locale.js?v=20270102-guard-r36-source" }
  ].filter(item => document.querySelector(item.selector));
  const notices = {
    es: "No se pudieron cargar algunos textos traducidos. Recarga la página cuando se restablezca la conexión.",
    en: "Some translated text could not be loaded. Reload the page when your connection is restored.",
    pt: "Não foi possível carregar alguns textos traduzidos. Recarregue a página quando a conexão voltar.",
    de: "Einige übersetzte Texte konnten nicht geladen werden. Lade die Seite neu, sobald die Verbindung wiederhergestellt ist.",
    fr: "Certains textes traduits n’ont pas pu être chargés. Rechargez la page lorsque la connexion est rétablie.",
    id: "Beberapa teks terjemahan tidak dapat dimuat. Muat ulang halaman saat koneksi pulih.",
    sv: "Vissa översatta texter kunde inte läsas in. Ladda om sidan när anslutningen fungerar igen."
  };
  const language = () => {
    if (/^\/sv(?:\/|$)/.test(location.pathname)) return "sv";
    const active = window.NekroNexLanguage?.get() || window.nxLocaleNavigation?.initialLanguage;
    if (active && notices[active]) return active;
    try {
      const saved = localStorage.getItem("nekronex-language-v3") || localStorage.getItem("nyvex-language");
      if (saved && notices[saved]) return saved;
    } catch {}
    return document.documentElement.lang.split("-")[0] || "es";
  };
  function notice() {
    let status = document.querySelector(".nx-special-catalog-notice");
    if (!status) {
      status = document.createElement("div");
      status.className = "nx-catalog-notice nx-special-catalog-notice";
      status.setAttribute("role", "status");
      (document.querySelector("main") || document.body).prepend(status);
    }
    const lang = language();
    status.lang = lang;
    status.textContent = notices[lang] || notices.es;
  }
  function load(item) {
    return new Promise(resolve => {
      // All destinations are fixed, same-origin source bundles; no retry loop.
      const script = document.createElement("script");
      script.src = item.url;
      script.async = false;
      let finished = false;
      const done = ok => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        resolve(ok);
      };
      script.onload = () => done(item.loaded());
      script.onerror = () => done(false);
      const timer = setTimeout(() => { script.remove(); done(false); }, 6500);
      document.head.appendChild(script);
    });
  }
  window.nxSpecialCatalogReady = (async () => {
    let ok = true;
    // Preserve the original partner-before-legacy initialization order on recovery.
    for (const item of required) {
      if (item.loaded()) continue;
      if (item.starting() || !await load(item)) ok = false;
    }
    if (!ok) {
      notice();
      window.addEventListener("nekronex:language", notice);
    }
    return ok;
  })().catch(() => { notice(); return false; });
})();
