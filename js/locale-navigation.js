/* Retain the visible content when the public language switch crosses /sv. */
(() => {
  "use strict";

  const ROOT = document.documentElement;
  const LOCALES = new Set(["es", "en", "pt", "de", "fr", "id", "sv"]);
  const STORAGE = "nekronex-locale-jump";
  const PARAM = "__nx_locale_jump";
  const HISTORY = "nxLocale";
  const ROOTS = ["main", "footer"];
  const COMPARISON = "#plan-comparison .tablewrap";
  const validScroll = n => Number.isSafeInteger(n) && n >= 0 && n < 10000000;
  const comparisonPosition = () => {
    const table = document.querySelector(COMPARISON);
    return table ? [Math.round(Math.max(0, table.scrollLeft)), Math.round(Math.max(0, table.scrollTop))] : null;
  };
  const BLOCKS = "h1,h2,h3,h4,h5,p,li,article,section,dt,dd,summary,figcaption";
  const swedish = path => /^\/sv(?:\/|$)/.test(path);
  const state = () => history.state && typeof history.state === "object" ? history.state : {};
  const entryLanguage = () => {
    const lang = state()[HISTORY];
    return LOCALES.has(lang) && (lang === "sv") === swedish(location.pathname) ? lang : null;
  };

  function markLanguage(lang, url) {
    try { history.replaceState({ ...state(), [HISTORY]: lang }, "", url || location.href); }
    catch {}
  }

  function sectionPosition() {
    // Match an element that straddles the reading line, not the fragment the
    // reader may have followed long ago. The paired pages use identical markup.
    const line = Math.min(132, Math.round(innerHeight / 4));
    let best = null;
    for (const selector of ROOTS) {
      const root = document.querySelector(selector);
      if (!root) continue;
      for (const el of root.querySelectorAll(BLOCKS)) {
        // Sticky table-of-contents and floating controls stay pinned to the
        // viewport; they cannot indicate which part of the document is visible.
        if (el.closest("aside, nav, [role='navigation']")) continue;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height || rect.bottom <= 0 || rect.top >= innerHeight) continue;
        const distance = rect.top <= line && rect.bottom > line ? 0 :
          Math.min(Math.abs(rect.top-line), Math.abs(rect.bottom-line));
        const score = distance + (/^(SECTION|ARTICLE)$/.test(el.tagName) ? 120 : 0);
        if (best && (score > best.score || score === best.score && rect.height >= best.height)) continue;
        const chain = [];
        for (let node = el; node !== root; node = node.parentElement) {
          if (chain.length >= 14) break;
          chain.unshift(Array.prototype.indexOf.call(node.parentElement.children, node));
        }
        if (chain.length >= 14) continue;
        best = { score, height: rect.height, value: [selector, chain, el.tagName,
                 Math.round(rect.top)] };
      }
    }
    return best?.value || null;
  }

  function go(path, lang, oldLanguage) {
    const destination = new URL(path, location.href);
    if (destination.origin !== location.origin || !LOCALES.has(lang) ||
        (lang === "sv") !== swedish(destination.pathname)) return false;
    destination.search = location.search;
    destination.hash = location.hash;
    if (LOCALES.has(oldLanguage)) markLanguage(oldLanguage);
    const target = destination.pathname + destination.search + destination.hash;
    const item = { l: lang, y: Math.round(scrollY), x: Math.round(scrollX),
                   a: scrollY > 0 ? sectionPosition() : null, c: comparisonPosition(), u: target, t: Date.now() };
    let stored = false;
    try {
      const data = JSON.stringify(item);
      sessionStorage.setItem(STORAGE, data);
      stored = sessionStorage.getItem(STORAGE) === data;
    } catch {}
    if (!stored) {
      // When storage is disabled, use a one-time, same-origin transfer and
      // remove it before the page hydrates. Do not forward the original URL.
      const { l, y, x, a, c } = item;
      destination.search += (destination.search ? "&" : "?") + PARAM + "=" +
        encodeURIComponent(JSON.stringify({ l, y, x, a, c }));
    }
    location.assign(destination.href);
    return true;
  }

  function incoming() {
    let info;
    try {
      const serialized = sessionStorage.getItem(STORAGE);
      if (serialized) {
        sessionStorage.removeItem(STORAGE);
        const item = JSON.parse(serialized);
        if (item.u === location.pathname+location.search+location.hash && Date.now()-item.t < 30000) info = item;
      }
    } catch {}
    let clean;
    // Locate only the parameter appended by this script and preserve existing
    // query bytes and the fragment, without round-tripping URLSearchParams.
    const match = location.search.match(new RegExp("[?&]" + PARAM + "=([^&]{1,600})$"));
    if (match) {
      try {
        info = JSON.parse(decodeURIComponent(match[1]));
        clean = location.pathname + location.search.slice(0, match.index) + location.hash;
      } catch {}
    }
    if (!info || !LOCALES.has(info.l) || (info.l === "sv") !== swedish(location.pathname) ||
        ![info.x,info.y].every(validScroll)) return null;
    // Optional, bounded coordinates only; old transfers and non-plan pages remain compatible.
    info.c = Array.isArray(info.c) && info.c.length === 2 && info.c.every(validScroll) ? info.c : null;
    // The browser may perform its default fragment scroll after DOMContentLoaded.
    // Restore the original address (without triggering a fragment navigation)
    // only after placing the viewport, leaving auth fragments alone.
    const original = clean || location.pathname + location.search + location.hash;
    info.url = original;
    markLanguage(info.l, original.split("#")[0]);
    return info;
  }

  const pending = incoming();
  const backForward = performance.getEntriesByType("navigation")[0]?.type === "back_forward";
  window.nxLocaleNavigation = { go, markLanguage, initialLanguage: pending?.l || (backForward ? entryLanguage() : null) };
  if (!pending) return;

  // The old page stays visible until navigation commits. Hold the incoming
  // document only until its first laid-out, correctly localized viewport.
  ROOT.style.visibility = "hidden";
  const previousScrollRestoration = history.scrollRestoration;
  if (previousScrollRestoration) history.scrollRestoration = "manual";
  let complete = false;
  let moved = false;
  const noteInput = () => { moved = true; };
  for (const type of ["wheel", "touchmove", "keydown"])
    addEventListener(type, noteInput, { once: true, passive: true });
  function show() {
    if (complete) return;
    complete = true;
    ROOT.style.removeProperty("visibility");
    markLanguage(pending.l, pending.url);
    for (const type of ["wheel", "touchmove", "keydown"]) removeEventListener(type, noteInput);
    if (previousScrollRestoration) history.scrollRestoration = previousScrollRestoration;
  }
  function restore() {
    if (complete || moved) return;
    let y = pending.y;
    const ref = pending.a;
    if (Array.isArray(ref) && ROOTS.includes(ref[0]) && Array.isArray(ref[1]) &&
        ref[1].length < 14 && ref[1].every(n => Number.isSafeInteger(n) && n >= 0) && Number.isFinite(ref[3])) {
      let node = document.querySelector(ref[0]);
      for (const n of ref[1]) node = node?.children[n];
      if (node?.tagName === ref[2]) {
        const rect = node.getBoundingClientRect();
        if (rect.height) y = scrollY + rect.top - ref[3];
      }
    }
    window.scrollTo({ top: y, left: pending.x, behavior: "instant" });
    if (pending.c) {
      const table = document.querySelector(COMPARISON);
      if (table) table.scrollTo({left: pending.c[0], top: pending.c[1], behavior: "instant"});
    }
  }
  function afterDOM() {
    requestAnimationFrame(() => {
      restore();
      requestAnimationFrame(() => { restore(); show(); });
    });
  }
  // Never strand a page hidden, even if a stylesheet or extension blocks boot.
  setTimeout(() => ROOT.style.removeProperty("visibility"), 700);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", afterDOM, { once: true });
  else afterDOM();
})();
