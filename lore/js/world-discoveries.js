(function () {
  'use strict';
  const store = window.TIU_DISCOVERIES;
  const normalize = text => text.normalize('NFKC').replace(/\s+/g, '').toUpperCase();

  const collection = document.getElementById('discovered-records');
  if (collection) {
    const list = collection.querySelector('ul');
    const empty = collection.querySelector('.discovery-empty');
    function renderCollection() {
      const items = store.list();
      empty.hidden = items.length > 0;
      list.replaceChildren(...items.map(item => {
        const row = document.createElement('li');
        const link = document.createElement('a');
        const group = document.createElement('span');
        const title = document.createElement('strong');
        link.href = item.href;
        group.textContent = item.group;
        title.textContent = item.title;
        link.append(group, title);
        row.append(link);
        return row;
      }));
    }
    renderCollection();
    window.addEventListener('pageshow', renderCollection);
    window.addEventListener('tiu-discoveries-change', renderCollection);
  }

  for (const panel of document.querySelectorAll('[data-discovery]')) {
    const item = store.get(panel.id);
    const form = panel.querySelector('form');
    const field = form.querySelector('input');
    const message = panel.querySelector('[role="status"]');
    const locked = panel.querySelector('.discovery-locked');
    const result = panel.querySelector('template').content.firstElementChild.cloneNode(true);
    const heading = result.querySelector('h3');
    const previous = document.createElement('a');
    previous.className = 'text-link';
    previous.href = store.get(item.requires).href;
    previous.textContent = '앞 기록 다시 읽기';
    form.append(previous);
    heading.textContent = item.title;
    result.querySelector('.discovery-copy').textContent = item.record;
    result.querySelector('.discovery-note').textContent = item.note;
    if (item.next) {
      const link = document.createElement('a');
      link.className = 'text-link';
      link.href = store.get(item.next.id).href;
      link.textContent = item.next.label + ' →';
      result.querySelector('.discovery-actions').prepend(link);
    }

    function render() {
      const discovered = store.has(item.id);
      const available = store.has(item.requires);
      form.hidden = discovered || !available;
      locked.hidden = discovered || available;
      if (discovered && !result.isConnected) panel.append(result);
    }

    field.addEventListener('input', () => {
      message.textContent = '';
      field.removeAttribute('aria-invalid');
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!store.has(item.requires) || normalize(field.value) !== item.key) {
        field.setAttribute('aria-invalid', 'true');
        message.textContent = '대조할 표기가 일치하지 않습니다. 앞 기록의 인계 메모를 다시 확인하세요.';
        field.focus();
        return;
      }
      field.value = '';
      message.textContent = '';
      store.save(item.id);
      heading.focus();
    });
    render();
    window.addEventListener('pageshow', render);
    window.addEventListener('tiu-discoveries-change', render);
  }
})();
