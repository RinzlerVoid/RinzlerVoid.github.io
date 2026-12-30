(() => {
  'use strict';
  const galleryCopy = {
    es: { dialog: 'Vista ampliada de la imagen', close: 'Cerrar imagen', image: 'Vista ampliada del trabajo' },
    en: { dialog: 'Enlarged image view', close: 'Close image', image: 'Enlarged project image' },
    pt: { dialog: 'Visualização ampliada da imagem', close: 'Fechar imagem', image: 'Imagem ampliada do trabalho' },
    de: { dialog: 'Vergrößerte Bildansicht', close: 'Bild schließen', image: 'Vergrößerte Projektansicht' },
    fr: { dialog: 'Agrandissement de l’image', close: 'Fermer l’image', image: 'Image agrandie du projet' },
    id: { dialog: 'Tampilan gambar yang diperbesar', close: 'Tutup gambar', image: 'Gambar proyek yang diperbesar' }
  };
  galleryCopy.sv = { dialog: 'Förstorad bild', close: 'Stäng bilden', image: 'Förstorad projektbild' };
  function currentLanguage() {
    if (/^\/sv(?:\/|$)/.test(location.pathname)) return 'sv';
    try {
      const lang = localStorage.getItem('nekronex-language-v3') || localStorage.getItem('nyvex-language') || 'es';
      return galleryCopy[lang] ? lang : 'es';
    } catch { return 'es'; }
  }
  let language = currentLanguage();
  let viewer;
  let currentButton = null;
  const inerted = new Set();

  document.querySelectorAll('.portfolio-browser').forEach((browser) => {
    const filters = [...browser.querySelectorAll('[data-filter]')];
    const cards = [...browser.querySelectorAll('[data-category]')];
    filters.forEach((filter) => filter.addEventListener('click', () => {
      const value = filter.dataset.filter;
      filters.forEach((button) => {
        const active = button === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        card.hidden = value !== 'todo' && !categories.includes(value);
      });
    }));
    // Never expose non-functional filter controls when this script is unavailable.
    browser.querySelectorAll('.portfolio-filters').forEach(group => { group.hidden = false; });
  });

  function translateViewer(lang) {
    language = galleryCopy[lang] ? lang : 'es';
    if (!viewer) return;
    const copy = galleryCopy[language];
    viewer.setAttribute('aria-label', copy.dialog);
    viewer.querySelector('.image-viewer-close')?.setAttribute('aria-label', copy.close);
    if (currentButton) {
      const caption = currentButton.dataset.caption || currentButton.querySelector('img')?.alt || copy.image;
      viewer.querySelector('figcaption').textContent = caption;
      const image = viewer.querySelector('img');
      image.alt = currentButton.querySelector('img')?.alt || copy.image;
    }
  }
  window.addEventListener('nekronex:language', (event) => translateViewer(event.detail?.lang || currentLanguage()));

  function getViewer() {
    if (viewer) return viewer;
    viewer = document.createElement('div');
    viewer.className = 'image-viewer';
    viewer.hidden = true;
    viewer.setAttribute('role', 'dialog');
    viewer.setAttribute('aria-modal', 'true');
    const copy = galleryCopy[language];
    viewer.setAttribute('aria-label', copy.dialog);
    viewer.innerHTML = `<button class="image-viewer-close" type="button" aria-label="${copy.close}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button><figure><img alt=""><figcaption></figcaption></figure>`;
    document.body.appendChild(viewer);
    viewer.addEventListener('click', (event) => { if (event.target === viewer || event.target.closest('.image-viewer-close')) closeViewer(); });
    return viewer;
  }
  function openViewer(button) {
    currentButton = button;
    const modal = getViewer();
    const img = modal.querySelector('img');
    const copy = galleryCopy[language];
    img.src = button.dataset.full || button.querySelector('img')?.src || '';
    img.alt = button.querySelector('img')?.alt || copy.image;
    modal.querySelector('figcaption').textContent = button.dataset.caption || img.alt;
    modal.hidden = false;
    for (const el of document.body.children) {
      if (el !== modal && !el.inert && !["SCRIPT", "STYLE", "LINK"].includes(el.tagName)) {
        el.inert = true;
        inerted.add(el);
      }
    }
    document.body.classList.add('viewer-open');
    modal.querySelector('.image-viewer-close').focus({preventScroll:true});
  }
  function closeViewer() {
    if (!viewer || viewer.hidden) return;
    viewer.hidden = true;
    for (const el of inerted) el.inert = false;
    inerted.clear();
    const image = viewer.querySelector('img');
    image.removeAttribute('src');
    document.body.classList.remove('viewer-open');
    if (currentButton) currentButton.focus({preventScroll:true});
    currentButton = null;
  }
  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('.gallery-image-button') : null;
    if (!button || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    openViewer(button);
    if (viewer && !viewer.hidden) event.preventDefault();
  });
  // An enhanced link behaves like the original modal button, including Space.
  document.querySelectorAll('a.gallery-image-button[href]').forEach(link => {
    link.setAttribute('role', 'button');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('keydown', event => {
      if (event.key === ' ' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        link.click();
      }
    });
  });
  document.addEventListener('keydown', (event) => {
    if (!viewer || viewer.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeViewer();
      return;
    }
    if (event.key === 'Tab') {
      // The close button is the only interactive control in this modal.
      event.preventDefault();
      viewer.querySelector('.image-viewer-close')?.focus({preventScroll:true});
    }
  });
})();
