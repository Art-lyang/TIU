(function () {
  'use strict';
  const key = 'tiu-public-guest';
  const form = document.querySelector('.terminal-form');
  const reader = document.getElementById('public-reader');
  let previous = '';
  try { previous = (sessionStorage.getItem(key) || '').slice(0, 16); } catch { /* Optional tab storage. */ }

  if (reader && previous) {
    reader.textContent = `${reader.dataset.readerLabel || '열람자'} · ${previous}`;
    reader.hidden = false;
  }

  if (!form) return;
  const input = document.getElementById('public-terminal-name');
  const ui = document.querySelector('.terminal-ui');
  const approval = document.querySelector('.terminal-approved');
  const approvalTitle = document.getElementById('terminal-approved-title');
  let pendingNavigation;
  if (document.documentElement.hasAttribute('data-terminal-boot')) {
    requestAnimationFrame(() => {
      setTimeout(() => document.documentElement.removeAttribute('data-terminal-boot'), 900);
    });
  }
  input.value = previous === '게스트' ? '' : previous;
  input.closest('.terminal-name').hidden = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!approval.hidden) return;
    const name = input.value.trim().slice(0, 16) || '게스트';
    try { sessionStorage.setItem(key, name); } catch { /* The form can still open the archive. */ }
    document.documentElement.removeAttribute('data-terminal-boot');
    document.documentElement.setAttribute('data-terminal-approved', '');
    approval.hidden = false;
    approvalTitle.focus({ preventScroll: true });
    ui.inert = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    pendingNavigation = setTimeout(() => location.assign(form.action), reduced ? 600 : 1100);
  });
  window.addEventListener('pagehide', () => clearTimeout(pendingNavigation));
  window.addEventListener('pageshow', event => {
    if (!event.persisted || approval.hidden) return;
    document.documentElement.removeAttribute('data-terminal-approved');
    approval.hidden = true;
    ui.inert = false;
  });
})();
