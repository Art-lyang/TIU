(function () {
  'use strict';

  // In-world puzzles for the public static site. The records are fictional story excerpts.
  const officers = [
    {
      name: '이중철', code: 'PILEHEAD', role: '한국지부 지휘관',
      passphrase: '귀대명단', log: 'LOG-001', logTitle: '지부 설립 명령서',
      file: '당직 인계표',
      excerpt: '야간 당직 인계 시 출동 일지와 귀대 명단을 함께 넘길 것. 부임 인계에 누락된 첨부가 한 건 있다.',
      margin: '반려된 첨부는 서류 이름으로 조회할 것.',
      title: '부임 전 인계 메모',
      record: '당직자는 출동 기록과 돌아온 인원의 명단을 나란히 놓고 보고할 것. 두 기록이 맞지 않으면 이름을 확인할 때까지 해당 보고를 종결하지 않는다.',
      note: '“미복귀 한 명으로 끝내지 마십시오. 이름을 불러 주십시오.”'
    },
    {
      name: '서하은', code: 'PARALLAX', role: '부지휘관 · 데이터 분석',
      passphrase: '먹지사본', log: 'LOG-006', logTitle: '서하은 분석 보고 #1',
      file: '당직함 분류표',
      excerpt: '단말에서 뽑은 통계표는 정식 기록철로. 먹지 사본은 당직함 두 번째 칸에 남길 것.',
      margin: '종이로 남긴 쪽의 이름을 개인 기록 색인에도 썼습니다.',
      title: '종이 기록 보관 메모',
      record: '보고서를 두 장으로 남겼다. 위 장은 정식 기록철에 꽂고 아래 장은 당직함에 넣었다. 다음 교대 때 단말 기록이 바뀌면 아래 장과 먼저 대조할 것.',
      note: '“틀린 시각도 고치지 마세요. 어긋난 부분이 있어야 비교할 수 있으니까요.”'
    },
    {
      name: '강도윤', code: 'ANCHOR', role: '전술지휘관',
      passphrase: '빈초소', log: 'LOG-008', logTitle: '미분류 활동 보고',
      file: '외곽 교대 대조표',
      excerpt: '교대 표는 정상이었다. 순찰표 여백에는 빈 초소라고 적혀 있었다. 좌표는 원본에서 지워졌다.',
      margin: '개인 메모는 여백에 적힌 이름으로 분류했다.',
      title: '순찰 수첩에서 떼어 낸 쪽지',
      record: '교대 표에는 경계 근무가 이어진다고 나와 있다. 그런데 같은 초소가 저번 순찰 때와 똑같이 비어 있었다. 다음 교대에는 교대표를 가져가 두 사람이 함께 확인할 것.',
      note: '“한 번이면 착오다. 같은 자리에서 또 그러면 기록에 남겨.”'
    },
    {
      name: '윤세진', code: 'KINDLE', role: '연구원 · 의료관',
      passphrase: '대조군', log: 'LOG-007', logTitle: '윤세진 관찰 일지 발췌',
      file: '연구 기록 반출표',
      excerpt: '종료된 실험지 두 장을 회수했습니다. 처치군 표는 정식 보고에 첨부했습니다. 대조군 표는 제가 보관하겠습니다.',
      margin: '제가 챙긴 표의 이름으로 관찰 일지를 찾아주세요.',
      title: '비공식 관찰 일지',
      record: '내가 측정한 값과 단말이 표시하는 기준값을 한 장에 옮겼다. 다시 측정해도 차이가 같은 방향으로 남는다. 어느 값이 왜 달라졌는지 확인할 때까지 두 기록을 다 보관한다.',
      note: '“하나를 지우면 수치가 맞아 보이겠죠. 그래도 확인한 건 아니잖아요.”'
    },
    {
      name: '임재혁', code: 'VOIDWALK', role: '정보분석관 · 기술관',
      passphrase: '벽시계', log: 'LOG-012', logTitle: '단말기 미등록 인터페이스 보고',
      file: '단말 점검표',
      excerpt: '당직실 벽시계는 단말보다 몇 분 늦습니다. 단말이 재부팅됐을 때 두 시각을 함께 적어 두었습니다.',
      margin: '별도 메모 색인은 단말 바깥에서 확인한 시계의 이름입니다.',
      title: '교대 점검 여백 메모',
      record: '점검표에 단말 시각과 당직실 벽시계 시각을 함께 적기 시작했다. 다음 교대에도 차이가 나면 둘 중 하나를 먼저 고치지 말고, 그때의 시각을 둘 다 적어 달라고 인계했다.',
      note: '“단말 하나만 봐서는 어느 쪽이 먼저 틀렸는지 모르니까요.”'
    }
  ];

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
  const close = dossier.querySelector('button');
  const certificate = dossier.querySelector('.terminal-dossier__code');
  const role = dossier.querySelector('.terminal-dossier__role');
  const heading = dossier.querySelector('h3');
  const record = dossier.querySelector('.terminal-dossier__record');
  const note = dossier.querySelector('blockquote');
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
    if (location.hash === '#shift-index') showArchive();
    else hideArchive();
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
    dossier.hidden = true;
    for (const field of [certificate, name, role, heading, record, note]) field.textContent = '';
    frame.removeAttribute('data-dossier');
    channel.textContent = '공개 열람';
    entry.hidden = false;
    footer.hidden = false;
    password.focus();
  }

  reader.addEventListener('input', syncPersonnel);
  password.addEventListener('input', clearError);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!officer) return;
    const value = normalize(password.value).replace(/\s+/g, '');
    if (value !== officer.passphrase && value !== officer.log) {
      error.hidden = false;
      password.setAttribute('aria-invalid', 'true');
      password.setAttribute('aria-describedby', `${help.id} ${error.id}`);
      password.focus();
      password.select();
      return;
    }

    password.value = '';
    clearError();
    certificate.textContent = `KR-INIT-001 / ${officer.code}`;
    name.textContent = officer.name;
    role.textContent = officer.role;
    heading.textContent = officer.title;
    record.textContent = officer.record;
    note.textContent = officer.note;
    channel.textContent = '인사 기록';
    frame.setAttribute('data-dossier', '');
    entry.hidden = true;
    footer.hidden = true;
    dossier.hidden = false;
    name.focus({ preventScroll: true });
    frame.querySelector('.terminal-screen').scrollIntoView({ block: 'start' });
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
})();
