(function () {
  'use strict';

  const training = document.querySelector('.orientation-training');
  const card = training.querySelector('.training-card');
  const controls = training.querySelector('.training-controls');
  const result = training.querySelector('.training-result');
  const title = result.querySelector('h3');
  const feedback = result.querySelector('#training-feedback');
  const deltas = result.querySelector('#training-deltas');
  const restart = result.querySelector('button');
  const phase = training.querySelector('#training-phase');
  const stats = [...training.querySelectorAll('[data-stat]')].map(row => {
    const meter = row.querySelector('meter');
    return {
      row, meter, initial: meter.value,
      name: row.querySelector('dt').textContent,
      number: row.querySelector('b'),
      change: row.querySelector('dd span')
    };
  });
  // The visible effects use the same five-point multiplier as game report C-002.
  const choices = {
    left: {
      title: '경고 방송 송출',
      feedback: '자원 소모 없이 민간인 신뢰를 얻었습니다. 봉쇄와 평가가 하락했습니다.',
      effects: { c: -5, r: 0, t: 5, o: -5 }
    },
    right: {
      title: '요원 파견 지시',
      feedback: '봉쇄와 평가가 올랐습니다. 현장에 인력을 투입한 만큼 자원이 줄었고 민간인 신뢰도 하락했습니다.',
      effects: { c: 5, r: -5, t: -5, o: 5 }
    }
  };
  let drag = null;
  let previewed = null;

  function updateGauges(effects) {
    const summary = stats.map(({row, meter, initial, name, number, change}) => {
      const delta = effects ? effects[row.dataset.stat] : 0;
      number.textContent = meter.value = initial + delta;
      return delta ? `${name} ${Math.abs(delta)} ${delta > 0 ? '상승' : '하락'}` : `${name} 변화 없음`;
    });
    showChanges(effects);
    deltas.textContent = effects ? summary.join('. ') + '.' : '';
  }

  function showChanges(effects) {
    for (const {row, change} of stats) {
      const delta = effects?.[row.dataset.stat] ?? 0;
      change.textContent = effects ? (delta > 0 ? '+' + delta : String(delta).replace('-', '−')) : '';
      row.dataset.change = delta > 0 ? 'up' : delta < 0 ? 'down' : '';
    }
  }

  function preview(direction) {
    if (previewed === direction || !result.hidden) return;
    previewed = direction;
    if (direction) training.dataset.direction = direction;
    else delete training.dataset.direction;
    showChanges(choices[direction]?.effects);
    phase.textContent = direction ? '변화 예측' : '훈련 세션';
  }

  function clearDrag() {
    drag = null;
    delete card.dataset.dragging;
    preview(null);
    card.style.removeProperty('--drag-x');
    card.style.removeProperty('--drag-angle');
  }

  function choose(direction) {
    if (!result.hidden) return;
    const choice = choices[direction];
    clearDrag();
    updateGauges(choice.effects);
    title.textContent = choice.title;
    feedback.textContent = choice.feedback;
    training.dataset.complete = '';
    phase.textContent = '결과 반영';
    controls.hidden = true;
    result.hidden = false;
    title.focus({preventScroll: true});
    const area = training.getBoundingClientRect();
    if (area.top < 0 || area.bottom > innerHeight) {
      training.scrollIntoView({block: 'nearest', behavior: 'instant'});
    }
  }

  card.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = {id: event.pointerId, startX: event.clientX, startY: event.clientY};
    card.setPointerCapture(event.pointerId);
    card.dataset.dragging = '';
  });
  card.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const x = event.clientX - drag.startX;
    const y = event.clientY - drag.startY;
    if (Math.abs(y) > Math.abs(x)) {
      card.style.removeProperty('--drag-x');
      card.style.removeProperty('--drag-angle');
      preview(null);
      return;
    }
    const offset = Math.max(-125, Math.min(x, 125));
    card.style.setProperty('--drag-x', offset + 'px');
    card.style.setProperty('--drag-angle', offset / 16 + 'deg');
    preview(Math.abs(x) >= 24 ? (x < 0 ? 'left' : 'right') : null);
  });
  card.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    const x = event.clientX - drag.startX;
    const y = event.clientY - drag.startY;
    const threshold = Math.min(72, card.clientWidth * 0.24);
    if (Math.abs(x) >= threshold && Math.abs(x) > Math.abs(y)) choose(x < 0 ? 'left' : 'right');
    else clearDrag();
  });
  card.addEventListener('lostpointercapture', clearDrag);
  card.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    choose(event.key === 'ArrowLeft' ? 'left' : 'right');
  });
  controls.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('focus', () => preview(button.dataset.choice));
    button.addEventListener('blur', () => preview(null));
    button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') preview(button.dataset.choice); });
    button.addEventListener('pointerleave', () => { if (button !== document.activeElement) preview(null); });
    button.addEventListener('click', () => choose(button.dataset.choice));
  });
  restart.addEventListener('click', () => {
    updateGauges();
    delete training.dataset.complete;
    phase.textContent = '훈련 세션';
    result.hidden = true;
    controls.hidden = false;
    card.focus();
  });
  training.hidden = false;
})();
