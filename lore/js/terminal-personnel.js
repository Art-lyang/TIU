(function () {
  'use strict';

  // In-world puzzles for the public static site. The records are fictional story excerpts.
  const officers = [
    {
      name: '이중철', code: 'PILEHEAD', role: '한국지부 지휘관',
      passphrase: '귀대명단',
      clue: '부대로 돌아가는 일을 군에서는 ‘귀대’라고 부릅니다. 돌아올 사람들의 이름을 적은 목록은 무엇일까요? (ㄱㄷ ㅁㄷ)',
      title: '부임 전 인계 메모',
      record: '당직자는 출동 기록과 돌아온 인원의 명단을 나란히 놓고 보고할 것. 두 기록이 맞지 않으면 이름을 확인할 때까지 해당 보고를 종결하지 않는다.',
      note: '“미복귀 한 명으로 끝내지 마십시오. 이름을 불러 주십시오.”'
    },
    {
      name: '서하은', code: 'PARALLAX', role: '부지휘관 · 데이터 분석',
      passphrase: '먹지사본',
      clue: '한 번 쓴 글씨를 아래 장에 옮기는 검은 종이와, 원본에서 베껴 만든 문서를 차례로 적으세요. (ㅁㅈ ㅅㅂ)',
      title: '종이 기록 보관 메모',
      record: '보고서를 두 장으로 남겼다. 위 장은 정식 기록철에 꽂고 아래 장은 당직함에 넣었다. 다음 교대 때 단말 기록이 바뀌면 아래 장과 먼저 대조할 것.',
      note: '“틀린 시각도 고치지 마세요. 어긋난 부분이 있어야 비교할 수 있으니까요.”'
    },
    {
      name: '강도윤', code: 'ANCHOR', role: '전술지휘관',
      passphrase: '빈초소',
      clue: '경계 근무자가 서 있어야 할 작은 경비 시설. 정해진 시간마다 그곳에 아무도 없습니다. (ㅂ ㅊㅅ)',
      title: '순찰 수첩에서 떼어 낸 쪽지',
      record: '교대 표에는 경계 근무가 이어진다고 나와 있다. 그런데 같은 초소가 저번 순찰 때와 똑같이 비어 있었다. 다음 교대에는 교대표를 가져가 두 사람이 함께 확인할 것.',
      note: '“한 번이면 착오다. 같은 자리에서 또 그러면 기록에 남겨.”'
    },
    {
      name: '윤세진', code: 'KINDLE', role: '연구원 · 의료관',
      passphrase: '대조군',
      clue: '실험에서 변화가 있었는지 비교하려고, 같은 조건에서 처치 없이 두는 집단입니다. (ㄷㅈㄱ)',
      title: '비공식 관찰 일지',
      record: '내가 측정한 값과 단말이 표시하는 기준값을 한 장에 옮겼다. 다시 측정해도 차이가 같은 방향으로 남는다. 어느 값이 왜 달라졌는지 확인할 때까지 두 기록을 다 보관한다.',
      note: '“하나를 지우면 수치가 맞아 보이겠죠. 그래도 확인한 건 아니잖아요.”'
    },
    {
      name: '임재혁', code: 'VOIDWALK', role: '정보분석관 · 기술관',
      passphrase: '벽시계',
      clue: '단말 화면을 끄고 고개를 들면 시간이 보입니다. 책상이나 손목 대신 벽에 걸려 있는 물건입니다. (ㅂㅅㄱ)',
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
  const hint = personnel.querySelector('details');
  const clue = hint.querySelector('p');
  const dossier = frame.querySelector('.terminal-dossier');
  const name = dossier.querySelector('h2');
  const close = dossier.querySelector('button');
  const certificate = dossier.querySelector('.terminal-dossier__code');
  const role = dossier.querySelector('.terminal-dossier__role');
  const heading = dossier.querySelector('h3');
  const record = dossier.querySelector('.terminal-dossier__record');
  const note = dossier.querySelector('blockquote');
  let officer = null;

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
    hint.open = false;
    help.textContent = officer ? `${officer.name}의 개인 기록에 연결합니다.` : '';
    clue.textContent = officer ? officer.clue : '';
    mode.textContent = officer ? '암호 대기' : '게스트';
    frame.toggleAttribute('data-personnel', Boolean(officer));
  }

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
    if (normalize(password.value).replace(/\s+/g, '') !== officer.passphrase) {
      error.hidden = false;
      password.setAttribute('aria-invalid', 'true');
      password.setAttribute('aria-describedby', `${help.id} ${error.id}`);
      password.focus();
      password.select();
      return;
    }

    password.value = '';
    hint.open = false;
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
})();
