(() => {
  "use strict";
  const required = ["es","en","pt","de","fr","id","sv"];
  const valid = () => required.every(lang => window.translations?.[lang] && typeof window.translations[lang] === "object");
  const full = document.currentScript?.previousElementSibling?.dataset.nxCatalog === "full";
  if (valid()) {
    window.nxCatalogComplete = true;
    window.nxCatalogReady = Promise.resolve(true);
    return;
  }
  window.nxCatalogComplete = false;
  function load(src) {
    return new Promise(resolve => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      let finished = false;
      const done = ok => { if (finished) return; finished = true; clearTimeout(timer); resolve(ok); };
      script.onload = () => done(true);
      script.onerror = () => done(false);
      const timer = setTimeout(() => { script.remove(); done(false); }, 4500);
      document.head.appendChild(script);
    });
  }
  window.nxCatalogReady = (async () => {
    // No extra downloads in normal operation. Keep both fallback URLs fixed and same-origin.
    if (!valid() && !await load("/js/translations.js?v=20270102-guard-r36-source")) return false;
    if (full && !await load("/js/legal-translations.js?v=20261229-r19-source")) return false;
    window.nxCatalogComplete = valid();
    return window.nxCatalogComplete;
  })().catch(() => false);
})();
