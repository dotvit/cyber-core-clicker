class SoundFX {
  constructor() { this.ctx = null; }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended' && !isAdPlaying && !isTabHidden) {
      this.ctx.resume();
    }
  }

  playTap(isCrit = false, isOverclock = false) {
    if (!state.soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = isCrit ? 'triangle' : 'sine';
    const baseFreq = isOverclock ? 520 : 320;
    osc.frequency.setValueAtTime(isCrit ? baseFreq * 1.6 : baseFreq + Math.random() * 80, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.08);

    gain.gain.setValueAtTime(isCrit ? 0.18 : 0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  playBuy() {
    if (!state.soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(660, now + 0.06);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }
}

const sfx = new SoundFX();
const canvas = document.getElementById('fx-canvas');
const ctx = canvas.getContext('2d');
const coreZone = document.getElementById('core-zone');

const particles = new Array();
const shockwaves = new Array();
const bolts = new Array();
const floatingTexts = new Array();
const bgStars = Array.from({ length: 24 }, () => ({
  x: Math.random(),
  y: Math.random(),
  speed: 0.15 + Math.random() * 0.4,
  size: 1 + Math.random() * 1.8
}));

const DRONE_COLORS = new Array(
  '#00f0ff', '#38bdf8', '#6366f1', '#a855f7', '#ec4899',
  '#f43f5e', '#f97316', '#eab308', '#84cc16', '#10b981',
  '#14b8a6', '#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef',
  '#fb7185', '#fb923c', '#facc15', '#a3e635', '#34d399'
);

let droneAngle = 0;
let lastDroneTime = performance.now() / 1000;
let cachedCoreCenter = { x: 180, y: 180 };

function updateCoreCenterCache() {
  const targetEl = document.getElementById('core-target');
  if (targetEl && canvas) {
    const cRect = canvas.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();
    if (cRect.width > 0 && tRect.width > 0) {
      cachedCoreCenter = {
        x: (tRect.left - cRect.left) + tRect.width / 2,
        y: (tRect.top - cRect.top) + tRect.height / 2
      };
      return;
    }
  }
  cachedCoreCenter = { x: canvas.width / 2, y: canvas.height / 2 };
}

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  updateCoreCenterCache();
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
setTimeout(updateCoreCenterCache, 100);

function getAccentColor() {
  return state.isOverclocked ? '#ff3b5c' : (ERAS_CONFIG[currentEraIndex]?.color || '#00f0ff');
}

function spawnParticles(x, y, count, isCrit) {
  const cx = cachedCoreCenter.x;
  const cy = cachedCoreCenter.y;
  const color = isCrit ? '#fbbf24' : getAccentColor();

  if (shockwaves.length < 6) {
    shockwaves.push({ x: cx, y: cy, radius: 82, maxRadius: isCrit ? 190 : 145, alpha: isCrit ? 0.75 : 0.45, color });
  }

  if (bolts.length < 5) {
    bolts.push({ x1: x, y1: y, x2: cx, y2: cy, alpha: 1, color });
  }

  if (particles.length > 70) return;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * (isCrit ? 6 : 4);
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: isCrit ? 4 : 2.5,
      alpha: 1,
      color
    });
  }
}
function drawLightningBolt(b) {
  ctx.save();
  ctx.strokeStyle = b.color;
  ctx.lineWidth = 4.5;
  ctx.globalAlpha = b.alpha * 0.3;

  ctx.beginPath();
  ctx.moveTo(b.x1, b.y1);
  const steps = 4;
  const pts = new Array();
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const mx = b.x1 + (b.x2 - b.x1) * t + (Math.random() - 0.5) * 22;
    const my = b.y1 + (b.y2 - b.y1) * t + (Math.random() - 0.5) * 22;
    pts.push({ x: mx, y: my });
    ctx.lineTo(mx, my);
  }
  ctx.lineTo(b.x2, b.y2);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.globalAlpha = b.alpha;
  ctx.beginPath();
  ctx.moveTo(b.x1, b.y1);
  for (const p of pts) ctx.lineTo(p.x, p.y);
  ctx.lineTo(b.x2, b.y2);
  ctx.stroke();
  ctx.restore();
}

function drawOrbitalDrones(nowSec, cx, cy) {
  const dt = Math.min(0.1, Math.max(0, nowSec - lastDroneTime));
  lastDroneTime = nowSec;

  const speed = state.isOverclocked ? 0.55 : 0.22;
  droneAngle += speed * dt;

  const ownedBuildings = new Array();
  BUILDINGS_CONFIG.forEach((b, idx) => {
    const count = state.buildings[b.id] || 0;
    if (count > 0) ownedBuildings.push({ b, idx, count });
  });

  if (ownedBuildings.length === 0) return;

  ctx.strokeStyle = state.isOverclocked ? 'rgba(255, 59, 92, 0.16)' : 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 1;
  const orbitRadii = new Array(124, 150);
  orbitRadii.forEach(r => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.82, 0, 0, Math.PI * 2);
    ctx.stroke();
  });

  ctx.font = '800 10px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ownedBuildings.forEach((item, activeIdx) => {
    const ring = activeIdx % 2;
    const orbitRx = ring === 0 ? 124 : 150;
    const orbitRy = orbitRx * 0.82;

    const sameRingItems = ownedBuildings.filter((_, i) => i % 2 === ring);
    const posInRing = Math.floor(activeIdx / 2);
    const baseAngle = (posInRing / Math.max(1, sameRingItems.length)) * Math.PI * 2;

    const direction = ring === 0 ? 1 : -1;
    const angle = baseAngle + droneAngle * direction;

    const dx = cx + Math.cos(angle) * orbitRx;
    const dy = cy + Math.sin(angle) * orbitRy;
    const color = state.isOverclocked ? '#ff3b5c' : DRONE_COLORS[item.idx % DRONE_COLORS.length];
    const radius = 12;

    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.18;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(dx, dy);
    ctx.lineTo(cx, cy);
    ctx.stroke();

    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.arc(dx, dy, radius + 3.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(dx, dy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = color;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    const label = item.count >= 1000 ? formatNum(item.count) : String(item.count);
    ctx.fillText(label, dx, dy + 0.5);
  });
}

function updateAndDrawParticles() {
  const w = canvas.width;
  const h = canvas.height;
  const cx = cachedCoreCenter.x;
  const cy = cachedCoreCenter.y;
  const nowSec = performance.now() / 1000;
  const accent = getAccentColor();

  ctx.clearRect(0, 0, w, h);

  const speedMult = state.isOverclocked ? 4.5 : (getCps() > 0 ? 1.4 : 0.5);
  ctx.fillStyle = accent;
  for (const s of bgStars) {
    s.y -= s.speed * 0.006 * speedMult;
    if (s.y < 0) { s.y = 1; s.x = Math.random(); }
    ctx.globalAlpha = state.isOverclocked ? 0.35 : 0.16;
    ctx.beginPath();
    ctx.arc(s.x * w, s.y * h, s.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  drawOrbitalDrones(nowSec, cx, cy);

  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.radius += 4.2;
    sw.alpha -= 0.032;
    if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) {
      shockwaves.splice(i, 1);
      continue;
    }
    ctx.strokeStyle = sw.color;
    ctx.globalAlpha = sw.alpha;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (let i = bolts.length - 1; i >= 0; i--) {
    const b = bolts[i];
    drawLightningBolt(b);
    b.alpha -= 0.12;
    if (b.alpha <= 0) bolts.splice(i, 1);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.12;
    p.alpha -= 0.035;
    if (p.alpha <= 0) { particles.splice(i, 1); continue; }
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y += ft.vy;
    ft.vy *= 0.94;
    ft.alpha -= 0.024;
    if (ft.alpha <= 0) {
      floatingTexts.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = ft.alpha;
    ctx.font = ft.isCrit
      ? '800 24px -apple-system, BlinkMacSystemFont, sans-serif'
      : '800 18px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = '#05080f';
    ctx.fillText(ft.text, ft.x + 1.5, ft.y + 1.5);
    ctx.fillStyle = ft.isCrit ? '#fbbf24' : '#ffffff';
    ctx.fillText(ft.text, ft.x, ft.y);
  }
  ctx.globalAlpha = 1;
}

function spawnFloatingText(x, y, text, isCrit) {
  if (floatingTexts.length > 16) floatingTexts.shift();
  floatingTexts.push({
    x,
    y,
    vy: isCrit ? -3.4 : -2.6,
    alpha: 1,
    text,
    isCrit
  });
}

let iosHapticLabel = null;
function initIosHaptic() {
  if (iosHapticLabel || typeof document === 'undefined') return;
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.id = 'ios-haptic-switch';
  input.setAttribute('switch', '');
  input.style.cssText = 'position:fixed;top:-100px;left:-100px;opacity:0;pointer-events:none;';

  const label = document.createElement('label');
  label.htmlFor = 'ios-haptic-switch';
  label.style.cssText = 'position:fixed;top:-100px;left:-100px;opacity:0;pointer-events:none;';

  document.body.appendChild(input);
  document.body.appendChild(label);
  iosHapticLabel = label;
}

function triggerHaptic(ms = 12) {
  if (!state.vibroEnabled) return;
  if (navigator.vibrate) {
    try {
      navigator.vibrate(ms);
      return;
    } catch (e) {}
  }
  try {
    if (!iosHapticLabel) initIosHaptic();
    if (iosHapticLabel) iosHapticLabel.click();
  } catch (e) {}
}
