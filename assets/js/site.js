/* Build-free enhancement. Content and booking links also work without JavaScript. */
(() => {
  'use strict';
  const updateNavigation = () => {
    const path = location.pathname.split('/').pop() || 'index.html';
    for (const nav of document.querySelectorAll('.desktop-nav, .bottom-nav')) {
      for (const link of nav.querySelectorAll('a')) {
        const target = new URL(link.href, location.href);
        let active = target.pathname.split('/').pop() === path;
        if (path === 'index.html') active = active && !target.hash;
        if (active) link.setAttribute('aria-current', target.hash ? 'location' : 'page');
        else link.removeAttribute('aria-current');
      }
    }
  };
  updateNavigation();
  window.addEventListener('hashchange', updateNavigation);
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = [...document.querySelectorAll('[role="tabpanel"]')];
  const fromHash = () => {
    const direct = tabs.find(t => t.getAttribute('href') === window.location.hash);
    if (direct) return direct;
    // A shared link to pricing must also open its containing service tab.
    const target = document.getElementById(window.location.hash.slice(1));
    const panel = target?.closest('[role="tabpanel"]');
    return panel && tabs.find(t => t.getAttribute('aria-controls') === panel.id);
  };
  const selectTab = (tab, updateHash = false) => {
    if (!tab) return;
    const id = tab.getAttribute('aria-controls');
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    }
    for (const panel of panels) panel.hidden = panel.id !== id;
    if (updateHash) history.replaceState(null, '', '#' + id);
  };
  if (tabs.length && panels.length) {
    document.documentElement.classList.add('tabs-ready');
    selectTab(fromHash() || tabs[0]);
    for (const tab of tabs) {
      tab.addEventListener('click', e => { e.preventDefault(); selectTab(tab, true); });
      tab.addEventListener('keydown', e => {
        let index = tabs.indexOf(tab);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') index = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') index = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') index = 0;
        else if (e.key === 'End') index = tabs.length - 1;
        else return;
        e.preventDefault(); selectTab(tabs[index], true); tabs[index].focus();
      });
    }
    // The overview cards also switch to their matching service, including when already on this page.
    for (const link of document.querySelectorAll('.service-card .card-link')) {
      link.addEventListener('click', e => {
        const id = new URL(link.href, window.location.href).hash;
        const tab = tabs.find(t => t.getAttribute('href') === id);
        if (!tab) return;
        e.preventDefault(); selectTab(tab, true);
        document.querySelector('#explore').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
        document.getElementById(tab.getAttribute('aria-controls')).focus({ preventScroll: true });
      });
    }
    window.addEventListener('hashchange', () => selectTab(fromHash()));
    if (fromHash()) requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      const section = target?.getAttribute('role') === 'tabpanel' ? document.querySelector('#explore') : target;
      section?.scrollIntoView({ block: 'start' });
    });
  }
  // Animate each section once, using opacity and transforms only. Never hide content without an observer.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('visible'); observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    document.documentElement.classList.add('js-motion');
    for (const element of document.querySelectorAll('.reveal')) observer.observe(element);
  }
  for (const year of document.querySelectorAll('[data-year]')) year.textContent = String(new Date().getFullYear());
})();
