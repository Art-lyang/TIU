(function () {
  'use strict';
  const storageKey = 'tiu-discovered-records-v1';
  const found = new Set();
  const kinds = {
    primary: '한국지부 · 인사 기록',
    followUp: '한국지부 · 이어진 기록',
    attachment: '한국지부 · 근무 LOG 첨부'
  };
  const suffix = {primary: '01', followUp: '02'};
  const catalog = new Map();
  const personnelId = (person, kind) => `personnel-${person.code.toLowerCase()}-${kind}`;
  for (const person of window.TIU_PERSONNEL) {
    for (const [kind, group] of Object.entries(kinds)) {
      const id = personnelId(person, kind);
      catalog.set(id, {
        id, group, title: kind === 'primary' ? person.title : person[kind].title,
        type: kind === 'attachment' ? 'log' : 'personnel',
        reference: kind === 'attachment' ? person.log : `${person.code}/${suffix[kind]}`,
        href: `./index.html#${id}`, person, kind
      });
    }
  }
  for (const entry of window.TIU_WORLD_DISCOVERIES) {
    catalog.set(entry.id, {...entry, type: 'world', href: `./${entry.page}#${entry.id}`});
  }

  function read() {
    for (const name of ['localStorage', 'sessionStorage']) {
      try {
        const saved = JSON.parse(window[name].getItem(storageKey) || '[]');
        if (Array.isArray(saved)) {
          for (const id of saved) if (catalog.has(id)) found.add(id);
        }
      } catch { /* Storage may be disabled or contain invalid data. */ }
    }
  }

  function save(id) {
    if (!catalog.has(id)) return;
    read();
    if (found.has(id)) return;
    found.add(id);
    for (const name of ['localStorage', 'sessionStorage']) {
      try {
        window[name].setItem(storageKey, JSON.stringify([...found]));
        break;
      } catch { /* Try the next storage for navigation within this tab. */ }
    }
    window.dispatchEvent(new Event('tiu-discoveries-change'));
  }

  window.addEventListener('storage', event => {
    if (event.key !== storageKey) return;
    read();
    window.dispatchEvent(new Event('tiu-discoveries-change'));
  });

  window.TIU_DISCOVERIES = {
    save, personnelId,
    list() { read(); return [...found].reverse().map(id => catalog.get(id)); },
    get(id) { return catalog.get(id); },
    has(id) { read(); return found.has(id); }
  };
})();
