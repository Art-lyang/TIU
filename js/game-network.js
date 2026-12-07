(function () {
  'use strict';
  const canvas = document.getElementById('globe');
  if (!canvas || !('IntersectionObserver' in window)) return;

  function load(file) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = file;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    try {
      await load('./js/globe-data.js');
      await load('./js/globe-intro.js?v=20261207');
    } catch {
      // The branch identifier and links are available without the rendering script.
    }
  }, { rootMargin: '180px' });
  observer.observe(canvas);
})();
