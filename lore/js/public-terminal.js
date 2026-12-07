(function () {
  'use strict';
  const dialog = document.getElementById('public-terminal');
  const open = document.getElementById('public-terminal-open');
  const form = document.getElementById('public-terminal-form');
  const input = document.getElementById('public-terminal-name');
  const status = document.getElementById('announcement');
  const key = 'tiu-public-guest';
  if (typeof dialog?.showModal !== 'function') return;

  let guest = '';
  try { guest = (sessionStorage.getItem(key) || '').slice(0, 16); } catch { /* Session stays in memory. */ }

  function updateButton() {
    open.textContent = guest ? `열람자 · ${guest}` : '게스트 단말';
  }

  open.addEventListener('click', () => {
    input.value = guest === '게스트' ? '' : guest;
    dialog.showModal();
    input.focus();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    guest = input.value.trim().slice(0, 16) || '게스트';
    try { sessionStorage.setItem(key, guest); } catch { /* Session stays in memory. */ }
    updateButton();
    dialog.close();
    status.textContent = `${guest} 이름으로 공개 기록을 열람합니다.`;
    const index = document.getElementById('public-index');
    index.tabIndex = -1;
    index.focus({ preventScroll: true });
    index.scrollIntoView({ behavior: 'instant' });
  });
  updateButton();
  open.hidden = false;
})();
