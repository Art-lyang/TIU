import {
  WebGLRenderer, Scene, Group, OrthographicCamera, SphereGeometry, Mesh, MeshPhongMaterial,
  AmbientLight, DirectionalLight, BufferGeometry, Float32BufferAttribute, LineBasicMaterial,
  LineSegments, Vector3, Color,
} from '../vendor/three-r187/three.mjs';

// Representative map locations for the existing public records.
const locations = {
  korea: [127.8, 36.4],
  usa: [-98.6, 39.8],
  japan: [138.0, 37.4],
  china: [104.2, 35.8],
  russia: [101.0, 61.0],
  eu: [4.35, 50.85],
  germany: [13.4, 52.5],
  australia: [134.0, -25.0],
};
const radians = Math.PI / 180;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function point(longitude, latitude, radius = 1) {
  const lon = longitude * radians;
  const lat = latitude * radians;
  return new Vector3(
    radius * Math.cos(lat) * Math.sin(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.cos(lon),
  );
}

function linework(paths, material, radius) {
  const vertices = [];
  for (const path of paths) {
    let previous;
    for (const [longitude, latitude] of path) {
      const next = point(longitude, latitude, radius);
      if (previous) vertices.push(...previous.toArray(), ...next.toArray());
      previous = next;
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  return new LineSegments(geometry, material);
}

function graticule() {
  const paths = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    paths.push(Array.from({ length: 121 }, (_, i) => [i * 3 - 180, lat]));
  }
  for (let lon = -180; lon < 180; lon += 30) {
    paths.push(Array.from({ length: 61 }, (_, i) => [lon, i * 3 - 90]));
  }
  return paths;
}

export function createGlobe({ stage, canvas, context, coastlines, selectRegion, onContextLost }) {
  const renderer = new WebGLRenderer({ canvas, context });
  renderer.setClearAlpha(0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const colors = getComputedStyle(stage);
  function color(token) {
    // Resolve OKLCH with Canvas, then let Three.js convert sRGB to linear color.
    const swatch = document.createElement('canvas');
    swatch.width = swatch.height = 1;
    const swatchContext = swatch.getContext('2d');
    swatchContext.fillStyle = colors.getPropertyValue(token).trim();
    swatchContext.fillRect(0, 0, 1, 1);
    const [r, g, b] = swatchContext.getImageData(0, 0, 1, 1).data;
    return new Color((r << 16) | (g << 8) | b);
  }

  const paper = color('--color-paper');
  const surface = color('--color-paper-2');
  const mint = color('--color-accent');
  const scene = new Scene();
  const globe = new Group();
  scene.add(globe);
  const camera = new OrthographicCamera(-1.25, 1.25, 1.25, -1.25, 0.1, 20);
  camera.position.z = 4;
  camera.updateMatrixWorld();

  const globeSurface = new Mesh(new SphereGeometry(1, 64, 48), new MeshPhongMaterial({
    color: surface.clone().lerp(mint, 0.05), emissive: paper, shininess: 22, specular: surface,
  }));
  globe.add(globeSurface);
  const coastLines = linework(coastlines, new LineBasicMaterial({ color: mint, transparent: true, opacity: 0.74 }), 1.005);
  const gridLines = linework(graticule(), new LineBasicMaterial({ color: mint, transparent: true, opacity: 0.24 }), 1.004);
  globe.add(coastLines, gridLines);
  scene.add(new AmbientLight(0xffffff, 1.25));
  const light = new DirectionalLight(0xffffff, 2.1);
  light.position.set(-3, 3, 5);
  scene.add(light);

  const markers = Object.entries(locations).map(([id, [lon, lat]]) => {
    const element = document.createElement('span');
    element.className = 'world-map__marker';
    element.hidden = true;
    return { id, element, point: point(lon, lat, 1.01), x: 0, y: 0 };
  });
  stage.replaceChildren(canvas, ...markers.map(marker => marker.element));

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const projected = new Vector3();
  const handlers = new AbortController();
  const options = { signal: handlers.signal };
  let selected;
  let animation;
  let width = 0;
  let height = 0;
  let frame = 0;
  let visible = false;
  let pointer;

  function draw(now) {
    frame = 0;
    if (!visible || document.hidden || !stage.isConnected) return;
    if (animation) {
      const progress = Math.min((now - animation.start) / 420, 1);
      const easing = 1 - (1 - progress) ** 3;
      globe.rotation.y = animation.yaw + animation.yawChange * easing;
      globe.rotation.x = animation.pitch + animation.pitchChange * easing;
      if (progress < 1) queueFrame();
      else animation = undefined;
    }
    renderer.render(scene, camera);
    for (const marker of markers) {
      projected.copy(marker.point).applyMatrix4(globe.matrixWorld);
      marker.element.hidden = projected.z < 0.14;
      if (marker.element.hidden) continue;
      projected.project(camera);
      marker.x = (projected.x + 1) * width / 2;
      marker.y = (1 - projected.y) * height / 2;
      marker.element.style.transform = `translate(${marker.x - 4}px, ${marker.y - 4}px)`;
    }
  }

  function queueFrame() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function resize() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    const halfWidth = 1.22 * Math.max(1, aspect);
    const halfHeight = 1.22 * Math.max(1, 1 / aspect);
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    queueFrame();
  }

  function focusRegion(id, { immediate = false } = {}) {
    if (!locations[id]) return;
    const [lon, lat] = locations[id];
    const yaw = globe.rotation.y;
    const pitch = globe.rotation.x;
    const yawChange = Math.atan2(Math.sin(-lon * radians - yaw), Math.cos(-lon * radians - yaw));
    const targetPitch = lat * radians;
    selected = id;
    for (const marker of markers) marker.element.classList.toggle('is-selected', marker.id === id);
    if (immediate || motion.matches || !visible || document.hidden) {
      globe.rotation.y = yaw + yawChange;
      globe.rotation.x = targetPitch;
      animation = undefined;
    } else {
      animation = { start: performance.now(), yaw, pitch, yawChange, pitchChange: targetPitch - pitch };
    }
    queueFrame();
  }

  function pickRegion(event) {
    const bounds = stage.getBoundingClientRect();
    let best;
    let distance = 22;
    for (const marker of markers) {
      if (marker.element.hidden) continue;
      const next = Math.hypot(event.clientX - bounds.left - marker.x, event.clientY - bounds.top - marker.y);
      if (next < distance) {
        best = marker;
        distance = next;
      }
    }
    if (best?.id === selected) focusRegion(selected);
    else if (best) selectRegion(best.id);
  }

  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || pointer) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, dragged: false };
    stage.setPointerCapture(event.pointerId);
  }, options);
  stage.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer?.id) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (!pointer.dragged && Math.hypot(dx, dy) < 5) return;
    pointer.dragged = true;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    animation = undefined;
    stage.classList.add('is-dragging');
    const speed = Math.PI / Math.min(width, height);
    globe.rotation.y += dx * speed;
    globe.rotation.x = clamp(globe.rotation.x + dy * speed, -1.36, 1.36);
    queueFrame();
  }, options);
  function releasePointer(event) {
    if (event.pointerId !== pointer?.id) return;
    const isClick = event.type === 'pointerup' && !pointer.dragged;
    pointer = undefined;
    stage.classList.remove('is-dragging');
    if (isClick) pickRegion(event);
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    stage.addEventListener(type, releasePointer, options);
  }

  const resizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) queueFrame();
    else cancelFrame();
  });

  function cancelFrame() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function suspendIfHidden() {
    if (document.hidden) cancelFrame();
    else queueFrame();
  }

  motion.addEventListener('change', event => {
    if (event.matches && animation) focusRegion(selected, { immediate: true });
  }, options);
  document.addEventListener('visibilitychange', suspendIfHidden, options);
  canvas.addEventListener('webglcontextlost', () => {
    cancelFrame();
    handlers.abort();
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    renderer.dispose();
    for (const mesh of [globeSurface, coastLines, gridLines]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    stage.replaceChildren();
    onContextLost();
  }, { once: true });

  resize();
  resizeObserver.observe(stage);
  visibilityObserver.observe(stage);
  return { focusRegion };
}
