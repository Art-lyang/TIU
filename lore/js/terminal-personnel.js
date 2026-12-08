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
      note: '“미복귀 한 명으로 끝내지 마십시오. 이름을 불러 주십시오.”',
      next: 'PARALLAX',
      trace: '서하은에게 돌려보낸 봉투에는 사본 2호라고 적었다. 검색할 때는 봉투에 적힌 이름을 그대로 쓴다.',
      followUp: {
        passphrase: '미결인계',
        title: '서명 없는 인계서',
        record: '종이 사본과 단말은 같은 시각에 서로 다른 상태를 보여준다. 따라서 완료란에 서명하지 않는다. 사라진 행은 공란으로 둔다. 값이 없는 이유부터 표시한다.',
        note: '“확인하지 못한 일을 끝났다고 넘길 수는 없습니다.”'
      },
      attachment: {
        title: '설립 명령서의 수신 확인',
        record: '발령문에는 지휘관 직책과 지부의 임무만 있었다. 수신 확인서에는 이중철이 입력한 문장이 하나 더 있다. 인수 시점에 이미 닫혀 있던 보고가 있다면, 그 보고의 인수자는 누구인가.',
        note: '수신 확인 · 질문은 발령문 본문에 합쳐지지 않았다.'
      }
    },
    {
      name: '서하은', code: 'PARALLAX', role: '부지휘관 · 데이터 분석',
      passphrase: '먹지사본', log: 'LOG-006', logTitle: '서하은 분석 보고 #1',
      file: '당직함 분류표',
      excerpt: '단말에서 뽑은 통계표는 정식 기록철로. 먹지 사본은 당직함 두 번째 칸에 남길 것.',
      margin: '종이로 남긴 쪽의 이름을 개인 기록 색인에도 썼습니다.',
      title: '종이 기록 보관 메모',
      record: '보고서를 두 장으로 남겼다. 위 장은 정식 기록철에 꽂고 아래 장은 당직함에 넣었다. 다음 교대 때 단말 기록이 바뀌면 아래 장과 먼저 대조할 것.',
      note: '“틀린 시각도 고치지 마세요. 어긋난 부분이 있어야 비교할 수 있으니까요.”',
      next: 'ANCHOR',
      trace: '당직함에서 찾은 두 장의 교대 표가 같은 자리에 비어 있었다. 강도윤에게 넘긴 봉투에는 교대 공란이라고 적었다.',
      followUp: {
        passphrase: '사본2호',
        title: '두 번째 사본',
        record: '당직함에서 꺼낸 두 장을 겹쳤다. 근무자 이름이 없는 칸은 정확히 포개졌다. 단말 출력물에서는 같은 칸이 교대 완료였다. 강도윤에게 빈칸을 펜으로 동그라미 쳐 보냈다.',
        note: '“종이에 빈 자리도 기록입니다.”'
      },
      attachment: {
        title: '오차를 남기는 방식',
        record: '분석 보고서에는 차이의 크기만 들어갔다. 따로 보관한 표에는 오차를 발견한 순서가 남아 있다. 나는 가장 큰 값부터 나열하라는 지시를 따르지 않았다. 표를 그렇게 바꾸면 처음 발견한 어긋남이 맨 아래로 밀린다.',
        note: '서하은 · 공식 보고 후 추가 보관'
      }
    },
    {
      name: '강도윤', code: 'ANCHOR', role: '전술지휘관',
      passphrase: '빈초소', log: 'LOG-008', logTitle: '미분류 활동 보고',
      file: '외곽 교대 대조표',
      excerpt: '교대 표는 정상이었다. 순찰표 여백에는 빈 초소라고 적혀 있었다. 좌표는 원본에서 지워졌다.',
      margin: '개인 메모는 여백에 적힌 이름으로 분류했다.',
      title: '순찰 수첩에서 떼어 낸 쪽지',
      record: '교대 표에는 경계 근무가 이어진다고 나와 있다. 그런데 같은 초소가 저번 순찰 때와 똑같이 비어 있었다. 다음 교대에는 교대표를 가져가 두 사람이 함께 확인할 것.',
      note: '“한 번이면 착오다. 같은 자리에서 또 그러면 기록에 남겨.”',
      next: 'KINDLE',
      trace: '윤세진에게 보낸 현장 표에는 참고 자료 채택 보류라고 찍었다. 연구 쪽에선 도장에 찍힌 상태로 따로 찾아볼 수 있다고 했다.',
      followUp: {
        passphrase: '교대공란',
        title: '비어 있는 칸의 당직자',
        record: '초소가 비었는데도 교대 완료로 뜬 날을 따로 적었다. 모두 인수 서명이 없었다. 그날 근무표와 목격 시각을 함께 연구실에 보냈다.',
        note: '“근무자 이름부터 확인해. 칸에 찍힌 완료는 그다음이다.”'
      },
      attachment: {
        title: '외곽 보고의 접수 여백',
        record: '분류 결과가 돌아오기 전에 적어 둔 기록이다. 관측자가 본 것은 흔적뿐이었다. 후속 검토자가 흔적을 만든 주체까지 단정하려 해서, 둘을 구분하는 문장을 접수 여백에 남겼다.',
        note: '강도윤 · 관측과 판단을 구분해서 보관'
      }
    },
    {
      name: '윤세진', code: 'KINDLE', role: '연구원 · 의료관',
      passphrase: '대조군', log: 'LOG-007', logTitle: '윤세진 관찰 일지 발췌',
      file: '연구 기록 반출표',
      excerpt: '종료된 실험지 두 장을 회수했습니다. 처치군 표는 정식 보고에 첨부했습니다. 대조군 표는 제가 보관하겠습니다.',
      margin: '제가 챙긴 표의 이름으로 관찰 일지를 찾아주세요.',
      title: '비공식 관찰 일지',
      record: '내가 측정한 값과 단말이 표시하는 기준값을 한 장에 옮겼다. 다시 측정해도 차이가 같은 방향으로 남는다. 어느 값이 왜 달라졌는지 확인할 때까지 두 기록을 다 보관한다.',
      note: '“하나를 지우면 수치가 맞아 보이겠죠. 그래도 확인한 건 아니잖아요.”',
      next: 'VOIDWALK',
      trace: '임재혁에게는 단말 시각과 종이 표를 같이 건넸어요. 그쪽 접수표의 분류명은 수기 대조였어요.',
      followUp: {
        passphrase: '채택보류',
        title: '보고서에서 빠진 비교표',
        record: '순찰표의 빈칸을 기준값 표 옆에 붙였다. 둘 다 시간이 적혀 있었지만 같은 시계로 기록한 것인지는 알 수 없었다. 대조를 끝내기 전에 이 표를 정식 보고서에 붙이지 않기로 했다.',
        note: '“결과가 같아 보여도, 같은 때를 보고 있는지부터 확인해야 해요.”'
      },
      attachment: {
        title: '관찰 일지의 지워진 결론',
        record: '처음엔 ‘기기 오차로 추정’이라고 썼다가 줄을 그었다. 원인을 확인하지 못했기 때문이다. 반복해서 적은 관찰값 옆에 단말 값을 그대로 남겼다. 다음 사람이 같은 가설에서 시작할 필요는 없으니까.',
        note: '윤세진 · 일지 여백'
      }
    },
    {
      name: '임재혁', code: 'VOIDWALK', role: '정보분석관 · 기술관',
      passphrase: '벽시계', log: 'LOG-012', logTitle: '단말기 미등록 인터페이스 보고',
      file: '단말 점검표',
      excerpt: '당직실 벽시계는 단말보다 몇 분 늦습니다. 단말이 재부팅됐을 때 두 시각을 함께 적어 두었습니다.',
      margin: '별도 메모 색인은 단말 바깥에서 확인한 시계의 이름입니다.',
      title: '교대 점검 여백 메모',
      record: '점검표에 단말 시각과 당직실 벽시계 시각을 함께 적기 시작했다. 다음 교대에도 차이가 나면 둘 중 하나를 먼저 고치지 말고, 그때의 시각을 둘 다 적어 달라고 인계했다.',
      note: '“단말 하나만 봐서는 어느 쪽이 먼저 틀렸는지 모르니까요.”',
      next: 'PILEHEAD',
      trace: '확인 끝에 남은 것은 지휘관에게 돌려보냈다. 그의 접수함에는 서명 전 문서를 미결 인계로 묶어 둔다고 한다.',
      followUp: {
        passphrase: '수기대조',
        title: '두 시각이 남은 출력물',
        record: '단말과 벽시계가 달랐던 시간대를 추렸다. 출력물에는 누군가 표기를 고친 시각만 남아 있었다. 그 전후를 나눠 적은 뒤 서명란을 비워 지휘관에게 돌려보냈다.',
        note: '“둘 다 기록해 두면, 한쪽이 지워져도 비교할 게 남습니다.”'
      },
      attachment: {
        title: '접수되지 않은 화면 스케치',
        record: '처음 보였던 항목의 위치를 종이에 그려 뒀다. 기술 보고에는 재현할 수 없다고 적었다. 그 판단은 지금도 같다. 다만 접수본을 받아 보니 무엇을 봤는지 적어 둔 첫 문장이 빠져 있었다.',
        note: '임재혁 · 종이 스케치와 함께 보관'
      }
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
  const close = dossier.querySelector('.terminal-dossier__close');
  const certificate = dossier.querySelector('.terminal-dossier__code');
  const role = dossier.querySelector('.terminal-dossier__role');
  const heading = dossier.querySelector('h3');
  const record = dossier.querySelector('.terminal-dossier__record');
  const note = dossier.querySelector('blockquote');
  const trace = dossier.querySelector('.terminal-dossier__trace');
  const traceMessage = trace.querySelector('p');
  const next = trace.querySelector('button');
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
    certificate.textContent = isAttachment ? `근무 LOG 첨부 / ${person.log}` : `KR-INIT-001 / ${person.code}`;
    name.textContent = person.name;
    role.textContent = person.role;
    heading.textContent = contents.title;
    record.textContent = contents.record;
    note.textContent = contents.note;
    traceMessage.textContent = isAttachment || isLast ? '' : person.trace;
    trace.hidden = !traceMessage.textContent;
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
})();
