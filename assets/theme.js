
(() => {
  'use strict';
  const KEY = 'cipherbox-theme';
  const root = document.documentElement;
  const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) {}
  root.dataset.theme = saved || (systemDark ? 'dark' : 'light');

  function sync() {
    const dark = root.dataset.theme === 'dark';
    document.querySelectorAll('[data-cb-theme]').forEach(btn => {
      btn.textContent = dark ? '☀' : '☾';
      btn.setAttribute('aria-label', dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
      btn.title = dark ? 'Mode terang' : 'Mode gelap';
    });
  }
  document.addEventListener('click', event => {
    const btn = event.target.closest('[data-cb-theme]');
    if (!btn) return;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, root.dataset.theme); } catch (_) {}
    sync();
  });
  document.addEventListener('DOMContentLoaded', sync);
})();
