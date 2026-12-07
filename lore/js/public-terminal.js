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
  const frame = document.querySelector('.terminal-frame');
  const mode = document.getElementById('terminal-mode');
  const personnel = document.querySelector('.terminal-personnel');
  const codeForm = personnel.querySelector('form');
  const codeInput = document.getElementById('terminal-personnel-code');
  const codeError = document.getElementById('terminal-personnel-error');
  const match = personnel.querySelector('.terminal-personnel-match');
  const matchTitle = match.querySelector('p');
  // Use the Korea branch personnel roster and its in-world code-name convention.
  const officers = [
    {name: '이중철', code: 'PILEHEAD', role: '지휘관'},
    {name: '서하은', code: 'PARALLAX', role: '부지휘관 · 데이터 분석'},
    {name: '강도윤', code: 'ANCHOR', role: '현장 작전'},
    {name: '윤세진', code: 'KINDLE', role: '의료 · 연구'},
    {name: '임재혁', code: 'VOIDWALK', role: '보안 · 기술'}
  ];
  const normalize = value => value.normalize('NFKC').trim().toUpperCase();
  let officer = null;
  let pendingNavigation;

  function clearCodeError() {
    codeError.hidden = true;
    codeInput.removeAttribute('aria-invalid');
    codeInput.removeAttribute('aria-describedby');
  }

  function syncPersonnel() {
    const value = normalize(input.value);
    const nextOfficer = officers.find(person => person.name === value || person.code === value) || null;
    if (nextOfficer === officer) return;
    officer = nextOfficer;
    codeInput.value = '';
    codeForm.hidden = false;
    match.hidden = true;
    clearCodeError();
    personnel.hidden = !officer;
    frame.toggleAttribute('data-personnel', Boolean(officer));
    mode.textContent = officer ? '암호 대기' : '게스트';
  }

  codeInput.addEventListener('input', clearCodeError);
  codeForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!officer) return;
    if (normalize(codeInput.value) !== officer.code) {
      codeError.hidden = false;
      codeInput.setAttribute('aria-invalid', 'true');
      codeInput.setAttribute('aria-describedby', 'terminal-personnel-error');
      codeInput.focus();
      codeInput.select();
      return;
    }
    codeInput.value = '';
    clearCodeError();
    codeForm.hidden = true;
    matchTitle.textContent = `${officer.name} / ${officer.role}`;
    mode.textContent = '암호 확인';
    match.hidden = false;
    matchTitle.focus();
  });
  if (document.documentElement.hasAttribute('data-terminal-boot')) {
    requestAnimationFrame(() => {
      setTimeout(() => document.documentElement.removeAttribute('data-terminal-boot'), 900);
    });
  }
  input.value = previous === '게스트' ? '' : previous;
  input.closest('.terminal-name').hidden = false;
  input.addEventListener('input', syncPersonnel);
  syncPersonnel();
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
