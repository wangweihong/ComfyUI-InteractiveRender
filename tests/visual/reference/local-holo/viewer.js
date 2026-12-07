const canvas = document.querySelector('canvas'),
  card = document.querySelector('.card'),
  status = document.querySelector('.status');
const immersiveButton = document.querySelector('#immersive');
const fullscreenButton = document.querySelector('#fullscreen');
let displayMode = 'cover';
function setImmersive(active) {
  document.body.classList.toggle('immersive', active);
  document.body.dataset.fit = displayMode;
  immersiveButton.setAttribute('aria-pressed', String(active));
  immersiveButton.setAttribute('aria-label', active ? 'Exit immersive mode' : 'Enter immersive mode');
  immersiveButton.title = active ? 'Exit immersive mode' : 'Immersive mode';
  canvas.dispatchEvent(new Event('holo-layout-change'));
}
immersiveButton.addEventListener('click', () => setImmersive(!document.body.classList.contains('immersive')));
const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
let fullscreenActive = false, immersiveBeforeFullscreen = false, fullscreenTargetFill = true;
function syncFullscreen() {
  const active = Boolean(fullscreenElement());
  if (active !== fullscreenActive) {
    if (active) {
      immersiveBeforeFullscreen = document.body.classList.contains('immersive');
      setImmersive(fullscreenTargetFill);
    } else setImmersive(immersiveBeforeFullscreen);
  }
  fullscreenActive = active;
  document.body.classList.toggle('fullscreen', active);
  fullscreenButton.setAttribute('aria-pressed', String(active));
  fullscreenButton.setAttribute('aria-label', active ? '退出全屏' : '全屏显示');
  fullscreenButton.title = active ? '退出全屏（Esc / F）' : '全屏显示（F）';
}
async function toggleFullscreen(options = {}) {
  const fill = typeof options.fill === 'boolean' ? options.fill : true;
  try {
    if (fullscreenElement()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) await exit.call(document);
    } else {
      fullscreenTargetFill = fill;
      const enter = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
      if (!enter) {
        setImmersive(fill);
        fullscreenButton.title = '此浏览器使用页面展示；按 Esc 恢复控制栏';
        return;
      }
      await enter.call(document.documentElement);
    }
  } catch {
    setImmersive(fill);
    fullscreenButton.title = '全屏未获允许，保留页面展示；可在新标签页重试';
  }
}
fullscreenButton.addEventListener('click', toggleFullscreen);
document.addEventListener('fullscreenchange', syncFullscreen);
document.addEventListener('webkitfullscreenchange', syncFullscreen);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !fullscreenElement()) setImmersive(false);
  if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat
      && !e.target.closest('input,textarea,select,[contenteditable="true"]')) {
    e.preventDefault();
    toggleFullscreen();
  }
});
let renderer, raf;
let depth = 1.6, contourBrightness = 0.15, dirty = true;
canvas.addEventListener('holo-layout-change', () => { dirty = true; });
addEventListener('resize', () => { dirty = true; });
for (const input of document.querySelectorAll(".controls input")) {
  input.addEventListener("input", () => {
    if(input.id === "depth") depth = Number(input.value);
    else contourBrightness = Number(input.value);
    document.querySelector(`output[for="${input.id}"]`).value = (input.id === "depth" && Number(input.value) > 0 ? "+" : "") + Number(input.value).toFixed(2) + "×";
    dirty = true;
    if (window.parent !== window) window.parent.postMessage({type:'holo-card-settings',depth,glow:contourBrightness}, '*');
  });
}
try {
  const query = location.search;
  const factory =
    globalThis.HOLO_CREATE_RENDERER ??
    (await import('./renderer.js' + query)).createCardRenderer;
  const manifest =
    globalThis.HOLO_MANIFEST ??
    (await fetch('manifest.json' + query).then((r) => {
      if (!r.ok) throw new Error('Preview expired');
      return r.json();
    }));
  // The embedded 3D viewer starts with raised planes; the slider remains signed.
  depth = Number(manifest.defaults?.depth ?? document.getElementById("depth").defaultValue);
  contourBrightness = Number(manifest.defaults?.contourGlow ?? document.getElementById("brightness").defaultValue);
  // The node's new-tab link carries the currently selected slider settings.
  const initialSettings = new URLSearchParams(location.hash.slice(1));
  const initialDepth = Number(initialSettings.get('depth'));
  const initialGlow = Number(initialSettings.get('glow'));
  if (initialSettings.has('depth') && Number.isFinite(initialDepth)) depth = Math.max(-3, Math.min(3, initialDepth));
  if (initialSettings.has('glow') && Number.isFinite(initialGlow)) contourBrightness = Math.max(0, Math.min(3, initialGlow));
  const readDisplayDefault = (key, fallback) => {
    if (initialSettings.has(key)) return initialSettings.get(key) === '1';
    return typeof manifest.defaults?.[key] === 'boolean' ? manifest.defaults[key] : fallback;
  };
  const standalone = window.parent === window;
  const defaultFill = readDisplayDefault('fill', true);
  const defaultFullscreen = readDisplayDefault('fullscreen', false);
  const requestedMode = initialSettings.get('displayMode') ?? manifest.defaults?.displayMode;
  displayMode = ['contain', 'cover', 'stretch'].includes(requestedMode) ? requestedMode : 'cover';
  setImmersive(standalone && defaultFill);
  // Native fullscreen requires a real gesture. Leave permission controls usable
  // and consume only the first card/background click for the startup request.
  if (standalone && defaultFullscreen) {
    const clearStartupFullscreen = () => {
      document.removeEventListener('click', startFullscreen);
      document.removeEventListener('fullscreenchange', onStartupFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onStartupFullscreenChange);
      document.body.classList.remove('fullscreen-pending');
    };
    const startFullscreen = event => {
      if (!event.isTrusted || event.target.closest('.viewer-actions,.controls,a,button,input,textarea,select')) return;
      clearStartupFullscreen();
      if (!fullscreenElement()) toggleFullscreen({fill: defaultFill});
    };
    const onStartupFullscreenChange = () => { if (fullscreenElement()) clearStartupFullscreen(); };
    fullscreenButton.title = '已设置默认全屏：首次点击卡片时进入（或按 F）';
    document.body.classList.add('fullscreen-pending');
    document.addEventListener('click', startFullscreen);
    document.addEventListener('fullscreenchange', onStartupFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onStartupFullscreenChange);
  }
  for (const [id, value] of [['depth', depth], ['brightness', contourBrightness]]) {
    document.getElementById(id).value = String(value);
    document.querySelector(`output[for="${id}"]`).value = (value > 0 && id === 'depth' ? '+' : '') + value.toFixed(2) + '×';
  }
  // The ComfyUI widgets serialize the live slider values into the HTML output.
  window.addEventListener('message', event => {
    if (event.source !== window.parent || event.data?.type !== 'holo-card-apply-settings') return;
    const d = Number(event.data.depth), g = Number(event.data.glow);
    if (!Number.isFinite(d) || !Number.isFinite(g)) return;
    depth = Math.max(-3, Math.min(3, d));
    contourBrightness = Math.max(0, Math.min(3, g));
    for (const [id,value] of [['depth',depth],['brightness',contourBrightness]]) {
      document.getElementById(id).value = String(value);
      document.querySelector(`output[for="${id}"]`).value = (id === 'depth' && value > 0 ? '+' : '') + value.toFixed(2) + '×';
    }
    dirty = true;
  });
  const mobileButton = document.querySelector('#mobile');
  if (manifest.previewUrl && manifest.previewQr) {
    const url = new URL(manifest.previewUrl);
    if (url.protocol === 'https:') {
      mobileButton.hidden = false;
      document.querySelector('#mobile-qr').src = manifest.previewQr;
      document.querySelector('#mobile-link').href = url.href;
      mobileButton.addEventListener('click', () => document.querySelector('#mobile-dialog').showModal());
    }
  }
  document.title = manifest.name + ' · Holo Card';
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    cancelAnimationFrame(raf);
    status.hidden = false;
    status.textContent = '设备暂停了图形渲染，请刷新页面重试；也可关闭其他占用图形资源的标签页。';
  });
  renderer = await factory(canvas, manifest.assets);
  const aspect = manifest.height / manifest.width;
  card.style.setProperty('--card-aspect', aspect);
  card.style.aspectRatio = `1 / ${aspect}`;
  card.style.width = `min(79vw,440px,calc(74svh / ${aspect}))`;
  const m = {
    x: -10,
    y: -20,
    tx: -10,
    ty: -20,
    base: 0,
    down: false,
    px: 0,
    py: 0,
    moved: false,
    pointer: null,
    startX: 0, startY: 0,
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motionButton = document.querySelector('#motion');
  const resetButton = document.querySelector('#reset');
  const hint = document.querySelector('#motion-hint');
  const orientationAPI = globalThis.DeviceOrientationEvent;
  const motionAPI = globalThis.DeviceMotionEvent;
  const mobileLike = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  const supported = Boolean(orientationAPI || motionAPI);
  const needsPermission = [orientationAPI, motionAPI].some(api => typeof api?.requestPermission === 'function');
  let motionEnabled = false, motionReady = false, motionWanted = false;
  let origin = null, sensorX = 0, sensorY = 0, sensorOffsetX = 0, sensorOffsetY = 0;
  let sensorTimer, hintTimer, orientationSeen = false;
  let allowedSensors = {orientation: Boolean(orientationAPI), motion: Boolean(motionAPI)};
  const wrap = v => ((v + 180) % 360 + 360) % 360 - 180;
  const clamp = v => Math.max(-28, Math.min(28, v));
  const deadband = v => Math.abs(v) < .3 ? 0 : v;
  function showMotionHint(message, duration = 0) {
    clearTimeout(hintTimer);
    hint.textContent = message;
    hint.hidden = !message;
    if (message && duration) hintTimer = setTimeout(() => { hint.hidden = true; }, duration);
  }
  function calibrate() {
    origin = null;
    sensorX = sensorY = sensorOffsetX = sensorOffsetY = 0;
    m.tx = 0; m.ty = m.base;
  }
  function anchorMotionToCard() {
    if (!motionReady) return;
    sensorOffsetX = m.tx - sensorX;
    sensorOffsetY = m.ty - m.base - sensorY;
  }
  function stopMotion(message = '', preserveIntent = false) {
    motionEnabled = motionReady = false;
    if (!preserveIntent) motionWanted = false;
    clearTimeout(sensorTimer);
    removeEventListener('deviceorientation', onOrientation);
    removeEventListener('devicemotion', onMotion);
    motionButton.textContent = '启用倾斜';
    motionButton.setAttribute('aria-pressed', 'false');
    motionButton.title = '启用陀螺仪倾斜感应';
    showMotionHint(message);
  }
  function applyOrientation(beta, gamma, source) {
    if (!motionEnabled || document.hidden || !Number.isFinite(beta) || !Number.isFinite(gamma)) return;
    if (!origin || origin.source !== source) {
      // Keep the displayed angle continuous when switching from gravity to orientation data.
      if (origin) { sensorOffsetX += sensorX; sensorOffsetY += sensorY; }
      origin = {beta, gamma, source};
    }
    const b = wrap(beta - origin.beta), g = wrap(gamma - origin.gamma);
    const a = (screen.orientation?.angle ?? window.orientation ?? 0) * Math.PI / 180;
    sensorX = deadband(clamp(-(b * Math.cos(a) + g * Math.sin(a)) * .85));
    sensorY = deadband(clamp((g * Math.cos(a) - b * Math.sin(a)) * .85));
    clearTimeout(sensorTimer);
    if (!motionReady) {
      motionReady = true;
      motionButton.textContent = '关闭倾斜';
      motionButton.title = '已启用倾斜感应，点击关闭';
      motionButton.setAttribute('aria-pressed', 'true');
      showMotionHint('倾斜感应已启用 · 拖动优先 · 回正可重新校准', 3500);
    }
  }
  function onOrientation(e) {
    if (!motionEnabled || document.hidden || !Number.isFinite(e.beta) || !Number.isFinite(e.gamma)) return;
    orientationSeen = true;
    applyOrientation(e.beta, e.gamma, 'orientation');
  }
  function onMotion(e) {
    if (!motionEnabled || document.hidden || orientationSeen) return;
    const g = e.accelerationIncludingGravity;
    if (!g || ![g.x, g.y, g.z].every(Number.isFinite) || Math.hypot(g.x, g.y, g.z) < 1) return;
    applyOrientation(Math.atan2(-g.y, Math.hypot(g.x, g.z)) * 180 / Math.PI,
                     Math.atan2(g.x, -g.z) * 180 / Math.PI, 'gravity');
  }
  function startListening() {
    stopMotion('', true);
    calibrate();
    motionWanted = motionEnabled = true;
    orientationSeen = false;
    if (allowedSensors.orientation) addEventListener('deviceorientation', onOrientation, {passive: true});
    if (allowedSensors.motion) addEventListener('devicemotion', onMotion, {passive: true});
    showMotionHint(needsPermission ? '若未自动响应，请点“启用倾斜”并允许访问运动与方向。' : '保持舒适握姿，轻轻倾斜手机即可。');
    sensorTimer = setTimeout(() => stopMotion('未收到倾斜数据。请在 HTTPS 页面用手机浏览器打开，并允许运动与方向访问；仍可手动拖动。'), 6000);
  }
  motionButton.addEventListener('click', async () => {
    if (motionEnabled && motionReady) { stopMotion(); showMotionHint('倾斜感应已关闭，可手动拖动。', 2200); return; }
    if (!isSecureContext) { showMotionHint('倾斜感应需要 HTTPS 页面；当前可手动拖动。'); return; }
    if (!supported) { showMotionHint('此设备未提供方向传感器，可手动拖动。'); return; }
    clearTimeout(sensorTimer);
    motionButton.disabled = true;
    try {
      const sensors = [{name: 'orientation', api: orientationAPI}, {name: 'motion', api: motionAPI}].filter(item => item.api);
      // Call both permission methods in the original tap, before awaiting anything.
      const requests = sensors.map(({api}) => {
        try { return typeof api.requestPermission === 'function' ? api.requestPermission() : Promise.resolve('granted'); }
        catch (error) { return Promise.reject(error); }
      });
      const permissions = await Promise.allSettled(requests);
      allowedSensors = {orientation: false, motion: false};
      sensors.forEach(({name}, i) => {
        allowedSensors[name] = permissions[i].status === 'fulfilled' && permissions[i].value === 'granted';
      });
      if (!allowedSensors.orientation && !allowedSensors.motion) {
        stopMotion('未获得运动与方向权限，可在浏览器设置中允许后重试；仍可手动拖动。');
        return;
      }
      startListening();
    } catch {
      stopMotion('倾斜感应未能启动，请检查浏览器权限；仍可手动拖动。');
    } finally { motionButton.disabled = false; }
  });
  resetButton.addEventListener('click', () => {
    calibrate();
    if (motionReady) showMotionHint('已按当前握持姿势回正。', 2200);
  });
  screen.orientation?.addEventListener('change', calibrate);
  addEventListener('orientationchange', calibrate);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (motionEnabled) stopMotion('', true);
    } else if (motionWanted) startListening();
  });
  motionButton.hidden = !mobileLike || !supported;
  if (mobileLike && supported) {
    if (isSecureContext) startListening(); // Passive detection never requests permission without a tap.
    else showMotionHint('倾斜感应需要 HTTPS 页面；当前可手动拖动。');
  }

  const flip = () => {
    m.base += 180;
    sensorOffsetX = sensorOffsetY = 0;
    m.tx = 0;
    m.ty = m.base;
  };
  card.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      flip();
    }
    if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      if (e.key === 'ArrowLeft') m.ty -= 8;
      if (e.key === 'ArrowRight') m.ty += 8;
      if (e.key === 'ArrowUp') m.tx = Math.min(45, m.tx + 8);
      if (e.key === 'ArrowDown') m.tx = Math.max(-45, m.tx - 8);
      anchorMotionToCard();
    }
  });
  card.addEventListener('pointerdown', (e) => {
    if (m.pointer !== null || (e.pointerType === 'mouse' && e.button !== 0)) return;
    m.pointer = e.pointerId;
    m.startX = e.clientX; m.startY = e.clientY;
    m.down = true;
    m.px = e.clientX;
    m.py = e.clientY;
    m.moved = false;
    card.setPointerCapture(e.pointerId);
  });
  card.addEventListener('pointermove', (e) => {
    if (m.down && m.pointer === e.pointerId) {
      const dx = e.clientX - m.px,
        dy = e.clientY - m.py;
      if (Math.hypot(e.clientX - m.startX, e.clientY - m.startY) > 5) m.moved = true;
      m.ty += dx * 0.62;
      m.tx = Math.max(-50, Math.min(50, m.tx - dy * 0.3));
      m.px = e.clientX;
      m.py = e.clientY;
    } else if (!m.down && !motionEnabled && e.pointerType === 'mouse') {
      const rect = card.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)));
      m.tx = -ny * 26;
      m.ty = m.base + nx * 32;
    }
  });
  card.addEventListener('pointerup', (e) => {
    if (m.pointer !== e.pointerId) return;
    m.pointer = null;
    m.down = false;
    if (card.hasPointerCapture(e.pointerId))
      card.releasePointerCapture(e.pointerId);
    if (!m.moved) {
      if (!document.body.classList.contains('fullscreen-pending')) flip();
    }
    else { m.base = Math.round(m.ty / 180) * 180; anchorMotionToCard(); }
  });
  const cancelDrag = () => { m.pointer = null; m.down = false; m.base = Math.round(m.ty / 180) * 180; anchorMotionToCard(); };
  card.addEventListener('pointercancel', cancelDrag);
  card.addEventListener('lostpointercapture', () => { if (m.down) cancelDrag(); });
  card.addEventListener('pointerleave', () => {
    if (!m.down && !motionEnabled) {
      m.tx = -10;
      m.ty = m.base - 20;
    }
  });
  let lastX = 999,
    lastY = 999;
  function frame() {
    if (motionEnabled && motionReady && !m.down) {
      m.tx = Math.max(-50, Math.min(50, sensorOffsetX + sensorX));
      m.ty = m.base + sensorOffsetY + sensorY;
    }
    const ease = motionEnabled ? 0.115 : reduced ? 1 : 0.115;
    m.x += (m.tx - m.x) * ease;
    m.y += (m.ty - m.y) * ease;
    if (
      !document.hidden &&
      (dirty || Math.abs(m.x - lastX) > 0.015 || Math.abs(m.y - lastY) > 0.015)
    ) {
      try {
        renderer.draw(m.x, m.y, 1, depth, contourBrightness, document.body.classList.contains('immersive') && displayMode !== 'contain');
        status.hidden = true;
      } catch (error) {
        status.hidden = false;
        status.textContent = '闪卡渲染失败：' + (error?.message || '请刷新页面重试');
        stopMotion();
        return;
      }
      dirty = false;
      lastX = m.x;
      lastY = m.y;
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  addEventListener(
    'pagehide',
    event => {
      cancelAnimationFrame(raf);
      // Safari may cache the live page when switching apps or navigating back.
      // Keep its GPU resources for pageshow instead of restoring disposed art.
      if (event.persisted) return;
      stopMotion();
      renderer.dispose();
    },
  );
  addEventListener('pageshow', event => {
    if (!event.persisted) return;
    cancelAnimationFrame(raf);
    dirty = true;
    raf = requestAnimationFrame(frame);
  });
} catch (error) {
  status.hidden = false;
  status.textContent =
    '闪卡预览加载失败：' + (error?.message || '请重新运行预览节点');
}
