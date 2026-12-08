window.TIU_WORLD_DISCOVERIES = [
  {
    id: 'coordinate-dossier',
    requires: 'personnel-pilehead-followUp',
    key: '우회좌표',
    page: 'nations.html',
    group: '호주 · 지역 기록',
    reference: 'AU / ROUTE',
    title: '거절 이력에 남은 우회 신청',
    record: '같은 차량이 두 번 돌아섰다. 안내 앱은 첫 시도에는 “경로 없음”, 두 번째에는 “목적지 거절”을 표시했다. 신청서에는 두 출발 시각과 운전자의 진술이 함께 붙어 있지만, 회신에는 두 번째 시각만 남아 있다.',
    note: '반송 자료의 운전자 진술은 글 대신 음성으로 남았다. 사건 색인에 넘긴 사본의 분류명은 음성 잔본이다.',
    next: { id: 'voice-dossier', label: '삭제된 음성 메시지 사건 대조' }
  },
  {
    id: 'voice-dossier',
    requires: 'coordinate-dossier',
    key: '음성잔본',
    page: 'records.html',
    group: '사건 · 후속 기록',
    reference: 'CASE / VOICE',
    title: '삭제된 채팅방의 재생 대기열',
    record: '채팅방의 주소는 열리지 않는다. 당시 열람자가 재생 대기열을 종이에 옮겨 둔 덕분에 음성 두 건의 순서는 남았다. 첫 줄의 녹음은 멈추라는 말로 끝난다. 두 번째 줄의 응답은 들을 수 없지만, 재생 위치에는 읽음 표시가 있다.',
    note: '중국 지역 색인에는 전사본을 넘겼다. 글자가 남지 않은 항목은 무문자 접수로 분류했다.',
    next: { id: 'relay-dossier', label: '중국 지역 기록 대조' }
  },
  {
    id: 'relay-dossier',
    requires: 'voice-dossier',
    key: '무문자접수',
    page: 'nations.html',
    group: '중국 · 지역 기록',
    reference: 'CN / RECEIPT',
    title: '본문 없이 들어온 접수표',
    record: '접수표의 본문은 비어 있다. 담당자는 음성이 전달됐음을 확인했지만, 양식의 “텍스트 있음”에는 표시할 수 없었다. 종이 사본에는 자신이 실제로 확인한 사실만 적어 반환했다.',
    note: '접수 서명 옆에 손으로 적은 한 줄. “글은 없음. 수신은 확인.”'
  }
];
