const explorer = document.querySelector('.world-explorer');
const nations = window.TIU_NATIONS;

if (explorer && nations?.length) {
  const regions = new Map(nations.map(nation => [nation.id, nation]));
  const links = Array.from(explorer.querySelectorAll('[data-region]'));
  const preview = explorer.querySelector('.world-region');
  const code = preview.querySelector('.world-region__code');
  const title = preview.querySelector('h3');
  const description = preview.querySelector('.world-region__line');
  const record = preview.querySelector('.world-region__link');
  const map = explorer.querySelector('.world-map');
  const stage = map.querySelector('.world-map__stage');
  const hint = map.querySelector('.world-map__hint');
  let globe;
  let current;

  function selectRegion(id) {
    const nation = regions.get(id);
    const link = links.find(item => item.dataset.region === id);
    if (!nation || !link) return;
    if (id === current) {
      globe?.focusRegion(id);
      return;
    }
    current = id;
    for (const item of links) item.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    code.textContent = nation.en;
    title.textContent = nation.name;
    description.textContent = nation.line;
    record.href = link.href;
    record.querySelector('span').textContent = `${nation.name} 기록 읽기`;
    globe?.focusRegion(id);
  }

  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectRegion(link.dataset.region);
    });
  }
  selectRegion('korea');
  preview.hidden = false;

  function loadCoastlines() {
    if (window.GLOBE_LAND) return Promise.resolve(window.GLOBE_LAND);
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('../../js/globe-data.js', import.meta.url);
      script.onload = () => resolve(window.GLOBE_LAND);
      script.onerror = reject;
      document.head.append(script);
    });
  }

  function showRegionList() {
    globe = undefined;
    map.hidden = true;
  }

  async function loadGlobe() {
    const canvas = document.createElement('canvas');
    let context;
    try {
      context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
      if (!context) return;
      map.hidden = false;
      const [{ createGlobe }, coastlines] = await Promise.all([
        import('./world-globe.mjs?v=1'),
        loadCoastlines(),
      ]);
      globe = createGlobe({ stage, canvas, context, coastlines, selectRegion, onContextLost: showRegionList });
      globe.focusRegion(current, { immediate: true });
      hint.removeAttribute('role');
      hint.textContent = '끌어서 돌리고, 점을 눌러 지역을 선택하세요.';
    } catch {
      context?.getExtension('WEBGL_lose_context')?.loseContext();
      showRegionList();
    }
  }

  if ('IntersectionObserver' in window && 'ResizeObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      loadGlobe();
    }, { rootMargin: '220px' });
    observer.observe(explorer);
  }
}
