(() => {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = document.querySelector('main.main');
  if (!main || reducedMotion) return;

  const animatedSelector = [
    '.book', '.group', '.stat', '.hero', '.goal', '.year-summary-item',
    '.achievement-card', '.home-achievement-item', '.reading-history-milestone',
    '.reading-emotion-summary', '.purchase-page', '.shelf-status-section'
  ].join(',');

  const animateElement = (element, delay = 0) => {
    if (!(element instanceof Element) || element.dataset.magicAnimated === 'true') return;
    element.dataset.magicAnimated = 'true';
    window.setTimeout(() => {
      if (!element.isConnected) return;
      element.classList.add('magic-rise');
      element.addEventListener('animationend', () => element.classList.remove('magic-rise'), { once: true });
    }, delay);
  };

  const animateInside = (root) => {
    if (!(root instanceof Element)) return;
    const found = [];
    if (root.matches(animatedSelector)) found.push(root);
    root.querySelectorAll(animatedSelector).forEach(element => found.push(element));
    found.slice(0, 12).forEach((element, index) => animateElement(element, index * 34));
  };

  animateInside(main);
  const observer = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) animateInside(node);
    }));
  });
  observer.observe(main, { childList: true, subtree: true });

  const playSparkles = () => {
    if (document.hidden) return;
    const layer = document.createElement('div');
    layer.className = 'magic-particle-layer';
    layer.setAttribute('aria-hidden', 'true');
    const symbols = ['✦', '✧', '⋆', '·', '✧', '✦', '⋆', '·', '✧', '✦'];
    symbols.forEach((symbol, index) => {
      const particle = document.createElement('span');
      particle.className = 'magic-particle';
      particle.textContent = symbol;
      const angle = (Math.PI * 2 * index) / symbols.length;
      const distance = 42 + (index % 3) * 18;
      particle.style.setProperty('--magic-left', 'calc(50% + ' + Math.cos(angle) * 8 + 'px)');
      particle.style.setProperty('--magic-top', '42%');
      particle.style.setProperty('--magic-x', Math.cos(angle) * distance + 'px');
      particle.style.setProperty('--magic-y', Math.sin(angle) * distance + 'px');
      particle.style.animationDelay = (index * 22) + 'ms';
      layer.appendChild(particle);
    });
    document.body.appendChild(layer);
    window.setTimeout(() => layer.remove(), 1250);
  };

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : event.target.parentElement;
    if (!target) return;

    const pageControl = target.closest('.bottom-nav [data-page], #shelfCategories button, #metasCategories button, .shelf-categories button');
    if (pageControl) {
      main.classList.remove('magic-page-enter');
      void main.offsetWidth;
      main.classList.add('magic-page-enter');
      main.addEventListener('animationend', () => main.classList.remove('magic-page-enter'), { once: true });
    }

    const completeAction = target.closest('#bookForm button[type="submit"]');
    if (completeAction) {
      const status = document.querySelector('#bookForm [name="status"]');
      if (status && status.value === 'Lido') window.setTimeout(playSparkles, 180);
    }
  });

  document.addEventListener('submit', event => {
    if (event.target && event.target.id === 'bookForm') {
      const status = event.target.elements.status;
      if (status && status.value === 'Lido') window.setTimeout(playSparkles, 240);
    }
  }, true);

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : event.target.parentElement;
    if (!target) return;
    const saveControl = target.closest('#progressSave, #journalSave, #bookForm button[type="submit"]');
    if (saveControl) {
      saveControl.classList.remove('magic-page-enter');
      void saveControl.offsetWidth;
      saveControl.classList.add('magic-page-enter');
      saveControl.addEventListener('animationend', () => saveControl.classList.remove('magic-page-enter'), { once: true });
    }
  });
})();
