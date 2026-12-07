(function () {
  'use strict';
  const key = 'tiu-public-guest';
  const form = document.querySelector('.terminal-form');
  const reader = document.getElementById('public-reader');
  let previous = '';
  try { previous = (sessionStorage.getItem(key) || '').slice(0, 16); } catch { /* Optional tab storage. */ }

  if (reader && previous) {
    reader.textContent = `열람자 · ${previous}`;
    reader.hidden = false;
  }

  if (!form) return;
  const input = document.getElementById('public-terminal-name');
  input.value = previous === '게스트' ? '' : previous;
  input.closest('.terminal-name').hidden = false;
  form.addEventListener('submit', () => {
    const name = input.value.trim().slice(0, 16) || '게스트';
    try { sessionStorage.setItem(key, name); } catch { /* The form can still open the archive. */ }
  });
})();
