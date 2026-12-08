(function () {
  'use strict';

  // In-world puzzles for the public static site. The records are fictional story excerpts.
  const officers = window.TIU_PERSONNEL;
  const store = window.TIU_DISCOVERIES;

  const frame = document.querySelector('.terminal-frame');
  const entry = frame.querySelector('.terminal-body');
  const reader = document.getElementById('public-terminal-name');
  const mode = document.getElementById('terminal-mode');
  const channel = document.getElementById('terminal-channel');
  const footer = frame.querySelector('.terminal-footer');
  const personnel = frame.querySelector('.terminal-personnel');
  const form = personnel.querySelector('form');
  const password = document.getElementById('terminal-personnel-code');
  const help = document.getElementById('terminal-personnel-help');
  const error = document.getElementById('terminal-personnel-error');
  const archive = frame.querySelector('.terminal-archive');
  const archiveTitle = archive.querySelector('h2');
  const fileIndex = archive.querySelector('ul');
  const fileArticle = archive.querySelector('article');
  const fileTitle = fileArticle.querySelector('h3');
  const fileCopy = fileArticle.querySelector('.terminal-file-copy');
  const fileSender = fileArticle.querySelector('.terminal-file-sender');
  const fileLog = fileArticle.querySelector('.terminal-file-log');
  const compare = fileArticle.querySelector('button');
  const dossier = frame.querySelector('.terminal-dossier');
  const name = dossier.querySelector('h2');
  const close = dossier.querySelector('.terminal-dossier__close');
  const certificate = dossier.querySelector('.terminal-dossier__code');
  const role = dossier.querySelector('.terminal-dossier__role');
  const heading = dossier.querySelector('h3');
  const record = dossier.querySelector('.terminal-dossier__record');
  const note = dossier.querySelector('blockquote');
  const trace = dossier.querySelector('.terminal-dossier__trace');
  const traceMessage = trace.querySelector('p');
  const next = trace.querySelector('button');
  const regionLink = trace.querySelector('a');
  const backButtons = frame.querySelectorAll('.terminal-trail-back');
  const past = [];
  let openedRecord = null;
  let officer = null;
  let selectedFile = null;
  let archiveTrigger = null;

  const normalize = value => value.normalize('NFKC').trim().toUpperCase();
  function clearError() {
    error.hidden = true;
    password.removeAttribute('aria-invalid');
    password.setAttribute('aria-describedby', help.id);
  }

  function syncPersonnel() {
    const value = normalize(reader.value);
    const matchingOfficer = officers.find(person => person.name === value || person.code === value) || null;
    if (matchingOfficer === officer) return;

    officer = matchingOfficer;
    password.value = '';
    clearError();
    personnel.hidden = !officer;
    help.textContent = officer ? `${officer.name}의 개인 기록에 연결합니다.` : '';
    mode.textContent = officer ? '암호 대기' : '게스트';
    frame.toggleAttribute('data-personnel', Boolean(officer));
  }

  function showArchive() {
    if (!archive.hidden) return;
    frame.setAttribute('data-archive', '');
    channel.textContent = '교대 자료';
    entry.hidden = true;
    footer.hidden = true;
    archive.hidden = false;
    archiveTitle.focus({ preventScroll: true });
    archive.scrollIntoView({ block: 'nearest' });
  }

  function hideArchive() {
    if (archive.hidden) return;
    archive.hidden = true;
    frame.removeAttribute('data-archive');
    channel.textContent = '공개 열람';
    entry.hidden = false;
    footer.hidden = false;
    if (archiveTrigger) archiveTrigger.focus();
    else reader.focus();
  }

  function syncArchive() {
    if (location.hash === '#shift-index') {
      if (!dossier.hidden) closeRecord();
      showArchive();
    }
    else {
      hideArchive();
      const id = location.hash.slice(1);
      const saved = store.get(id);
      if (saved?.person && store.has(id)) {
        reader.value = saved.person.code;
        syncPersonnel();
        showRecord(saved.person, saved.kind);
      }
    }
  }

  function leaveArchive() {
    history.replaceState(history.state, '', location.pathname + location.search);
    hideArchive();
  }

  officers.forEach(person => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = person.file;
    button.setAttribute('aria-controls', fileArticle.id);
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
      selectedFile = person;
      fileIndex.querySelector('[aria-expanded="true"]')?.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-expanded', 'true');
      fileTitle.textContent = person.file;
      fileCopy.textContent = `${person.excerpt}\n\n${person.margin}`;
      fileSender.textContent = `작성 · ${person.name} / ${person.code}`;
      fileLog.textContent = `2032년 근무 기록 · ${person.logTitle}`;
      fileArticle.hidden = false;
      fileTitle.focus();
    });
    row.append(button);
    fileIndex.append(row);
  });
  frame.querySelectorAll('.terminal-archive-link').forEach(link => {
    link.addEventListener('click', () => { archiveTrigger = link; });
  });
  archive.querySelector('.terminal-archive__close').addEventListener('click', leaveArchive);
  archive.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      leaveArchive();
    }
  });
  compare.addEventListener('click', () => {
    reader.value = selectedFile.code;
    syncPersonnel();
    leaveArchive();
    password.focus();
  });
  window.addEventListener('hashchange', syncArchive);

  function closeRecord() {
    if (location.hash.startsWith('#personnel-')) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    openedRecord = null;
    dossier.hidden = true;
    trace.hidden = true;
    for (const field of [certificate, name, role, heading, record, note, traceMessage]) field.textContent = '';
    frame.removeAttribute('data-dossier');
    frame.removeAttribute('data-trace');
    channel.textContent = '공개 열람';
    entry.hidden = false;
    footer.hidden = false;
    password.focus();
  }

  function updateTrail() {
    for (const button of backButtons) button.hidden = !past.length;
  }

  function showRecord(person, kind) {
    const contents = kind === 'primary' ? person : person[kind];
    const isAttachment = kind === 'attachment';
    const isLast = kind === 'followUp' && person.code === 'PILEHEAD';
    openedRecord = {person, kind};
    store.save(store.personnelId(person, kind));
    certificate.textContent = isAttachment ? `근무 LOG 첨부 / ${person.log}` : `KR-INIT-001 / ${person.code}`;
    name.textContent = person.name;
    role.textContent = person.role;
    heading.textContent = contents.title;
    record.textContent = contents.record;
    note.textContent = contents.note;
    traceMessage.textContent = isLast
      ? '좌표는 반려됐지만 신청서는 남았다. 호주 지역 색인에 보낸 자료의 분류명은 우회 좌표다.'
      : isAttachment ? '' : person.trace;
    trace.hidden = !traceMessage.textContent;
    next.hidden = isLast;
    regionLink.hidden = !isLast;
    channel.textContent = isAttachment ? '근무 첨부' : '인사 기록';
    frame.setAttribute('data-dossier', '');
    frame.toggleAttribute('data-trace', !trace.hidden);
    entry.hidden = true;
    footer.hidden = true;
    dossier.hidden = false;
    updateTrail();
    name.focus({ preventScroll: true });
    frame.querySelector('.terminal-screen').scrollIntoView({ block: 'start' });
  }

  next.addEventListener('click', () => {
    const destination = openedRecord.person.next;
    past.push(openedRecord);
    reader.value = destination;
    syncPersonnel();
    updateTrail();
    closeRecord();
  });
  backButtons.forEach(button => {
    button.addEventListener('click', () => {
      const {person, kind} = past.pop();
      reader.value = person.code;
      syncPersonnel();
      showRecord(person, kind);
    });
  });

  reader.addEventListener('input', syncPersonnel);
  password.addEventListener('input', clearError);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!officer) return;
    const value = normalize(password.value).replace(/\s+/g, '');
    let kind;
    if (value === officer.passphrase) kind = 'primary';
    else if (value === officer.followUp.passphrase) kind = 'followUp';
    else if (value === officer.log) kind = 'attachment';
    if (!kind) {
      error.hidden = false;
      password.setAttribute('aria-invalid', 'true');
      password.setAttribute('aria-describedby', `${help.id} ${error.id}`);
      password.focus();
      password.select();
      return;
    }

    password.value = '';
    clearError();
    showRecord(officer, kind);
  });

  close.addEventListener('click', closeRecord);
  dossier.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeRecord();
    }
  });
  syncPersonnel();
  syncArchive();
  window.addEventListener('pageshow', event => { if (event.persisted) syncArchive(); });
})();
