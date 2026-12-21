const ERAS_CONFIG = new Array(
  { tier: 'MK-I', name: 'Старый калькулятор', icon: '📟', req: 0, color: '#00f0ff', bg: '#132038' },
  { tier: 'MK-II', name: 'Домашний ПК из 2000-х', icon: '🖥️', req: 25000, color: '#38bdf8', bg: '#0f2942' },
  { tier: 'MK-III', name: 'Кастомный игровой ПК', icon: '🎮', req: 1.5e6, color: '#818cf8', bg: '#1e1b4b' },
  { tier: 'MK-IV', name: 'Гаражная майнинг-ферма', icon: '⛏️', req: 1e8, color: '#a855f7', bg: '#2e1065' },
  { tier: 'MK-V', name: 'Профессиональный сервер', icon: '🗄️', req: 1e10, color: '#ec4899', bg: '#4a044e' },
  { tier: 'MK-VI', name: 'Массив графических ускорителей', icon: '📼', req: 1.5e12, color: '#f43f5e', bg: '#4c0519' },
  { tier: 'MK-VII', name: 'Модульный дата-центр', icon: '🏢', req: 2.5e14, color: '#f97316', bg: '#431407' },
  { tier: 'MK-VIII', name: 'Нейросетевой мейнфрейм', icon: '🧠', req: 5e16, color: '#eab308', bg: '#422006' },
  { tier: 'MK-IX', name: 'Криогенный суперкомпьютер', icon: '🧊', req: 1e19, color: '#84cc16', bg: '#1a2e05' },
  { tier: 'MK-X', name: 'Оптический фотонный чип', icon: '💎', req: 2.5e21, color: '#10b981', bg: '#022c22' },
  { tier: 'MK-XI', name: 'Квантовый криостат', icon: '⚛️', req: 5e23, color: '#06b6d4', bg: '#083344' },
  { tier: 'OMEGA-XII', name: 'Главное Ядро Технопарка', icon: '🏛️', req: 1e26, color: '#fbbf24', bg: '#3b2604' }
);

let currentEraIndex = 0;
let ysdk = null;
let lb = null;
let adBoostEndTime = 0;

function getCurrentEra() {
  let idx = 0;
  for (let i = 0; i < ERAS_CONFIG.length; i++) {
    if (state.totalScore >= ERAS_CONFIG[i].req) idx = i;
  }
  return idx;
}

function applyEraVisuals(idx, isUpgrade = false) {
  const era = ERAS_CONFIG[idx];
  document.getElementById('tier-badge').textContent = era.tier;

  document.documentElement.style.setProperty('--accent', era.color);
  document.documentElement.style.setProperty('--accent-glow', era.color + '77');
  appEl.style.background = `radial-gradient(circle at 50% 25%, ${era.bg} 0%, var(--bg-dark) 72%)`;

  const chipIconEl = document.querySelector('.chip-icon');
  const spritePath = `assets/era_${idx + 1}.webp`;
  const testImg = new Image();
  testImg.onload = () => {
    chipIconEl.innerHTML = `<img src="${spritePath}" class="era-sprite" alt="${getEraName(idx)}">`;
  };
  testImg.onerror = () => {
    chipIconEl.textContent = era.icon;
  };
  testImg.src = spritePath;

  if (isUpgrade) {
    sfx.playBuy();
    appEl.classList.remove('shake');
    void appEl.offsetWidth;
    appEl.classList.add('shake');
  }
}

function initDesktopBackdrop() {
  const bgContainer = document.getElementById('desktop-bg-flow');
  if (!bgContainer || window.innerWidth <= 500) return;

  bgContainer.innerHTML = '';
  const totalItems = 18;
  for (let i = 0; i < totalItems; i++) {
    const eraIdx = i % ERAS_CONFIG.length;
    const era = ERAS_CONFIG[eraIdx];
    const item = document.createElement('div');
    item.className = 'bg-float-item';

    const isLeft = i % 2 === 0;
    const leftPct = isLeft ? (2 + Math.random() * 19) : (76 + Math.random() * 19);
    const sizePx = 44 + Math.random() * 34;
    const durationSec = 22 + Math.random() * 20;
    const delaySec = -Math.random() * 35;

    item.style.left = `${leftPct}%`;
    item.style.width = `${sizePx}px`;
    item.style.height = `${sizePx}px`;
    item.style.fontSize = `${Math.floor(sizePx * 0.6)}px`;
    item.style.animationDuration = `${durationSec}s`;
    item.style.animationDelay = `${delaySec}s`;

    const img = new Image();
    img.src = `assets/era_${eraIdx + 1}.webp`;
    img.onload = () => {
      item.innerHTML = '';
      item.appendChild(img);
    };
    img.onerror = () => {
      item.textContent = era.icon;
    };

    bgContainer.appendChild(item);
  }
}

window.addEventListener('resize', () => {
  const bgContainer = document.getElementById('desktop-bg-flow');
  if (bgContainer && bgContainer.children.length === 0 && window.innerWidth > 500) {
    initDesktopBackdrop();
  }
});
function calcPendingChips() {
  if (state.totalScore < 1e10) return 0;
  const rawTotal = Math.floor(Math.pow(state.totalScore / 1e10, 0.25));
  const alreadyEarned = state.totalEarnedChips || 0;
  return Math.max(0, rawTotal - alreadyEarned);
}

function doPrestige() {
  const pending = calcPendingChips();
  if (pending <= 0) return;

  state.neuroChips = (state.neuroChips || 0) + pending;
  state.totalEarnedChips = (state.totalEarnedChips || 0) + pending;
  state.score = 0;
  state.totalScore = 0;
  state.heat = 0;
  state.isOverclocked = false;

  const critLvl = getPerkLevel('perk_crit');
  state.critChance = Math.min(0.85, 0.08 + critLvl * 0.02);
  state.critMult = 4 + critLvl * 2;
  state.overclockMult = 5;
  state.purchasedUpgrades = {};
  BUILDINGS_CONFIG.forEach(b => { state.buildings[b.id] = 0; });

  const startLvl = getPerkLevel('perk_start');
  if (startLvl > 0) {
    state.buildings['cursor'] = startLvl * 10;
    state.buildings['cooler'] = startLvl * 5;
  }

  currentEraIndex = 0;
  applyEraVisuals(0, true);
  saveGame();
  renderBuildings();
  renderUpgrades();
  renderEvolutionTab();
  updateUI();
}

function hardResetGame() {
  if (!confirm(t('hardResetConfirm1'))) return;
  if (!confirm(t('hardResetConfirm2'))) return;
  localStorage.removeItem('cyber_core_save_v1');
  if (typeof saveToYandexCloud === 'function') saveToYandexCloud({});
  location.reload();
}

function renderEvolutionTab() {
  const container = document.getElementById('evolution-panel');
  if (!container) return;

  const era = ERAS_CONFIG[currentEraIndex];
  const nextEra = ERAS_CONFIG[currentEraIndex + 1];
  const chips = state.neuroChips || 0;
  const pending = calcPendingChips();

  let perksHtml = `<div class="evo-title" style="margin-top:12px;">${t('shopTitle')}</div>`;
  PRESTIGE_PERKS.forEach(p => {
    const lvl = getPerkLevel(p.id);
    const isMax = lvl >= p.maxLevel;
    const cost = getPerkCost(p);
    const canBuy = !isMax && chips >= cost;

    perksHtml += `
      <div class="item-card ${isMax ? 'can-buy' : (canBuy ? 'can-buy' : 'locked')}" style="margin-top:6px;">
        <div class="item-info">
          <h4>${getPerkName(p)} <span class="item-count">${t('lvl')} ${lvl}/${p.maxLevel}</span></h4>
          <div class="item-desc">${isMax ? t('maxReached') : getPerkDesc(p)}</div>
        </div>
        <button class="buy-btn" onclick="buyPrestigePerk('${p.id}')" ${isMax || !canBuy ? 'disabled' : ''}>
          ${isMax ? 'MAX' : cost + ' 🧬'}
        </button>
      </div>
    `;
  });

  container.innerHTML = `
    <div class="evo-card">
      <div class="evo-title">${t('curEra')} <b>${era.tier} — ${getEraName(currentEraIndex)}</b></div>
      <div class="item-desc">${nextEra ? `${t('nextEra')} (${getEraName(currentEraIndex + 1)}): ${t('need')} ${formatNum(nextEra.req)} FLOPS` : t('maxEra')}</div>
    </div>
    <div class="evo-card prestige-card">
      <div class="evo-title">${t('prestigeTitle')}</div>
      <div class="item-desc">${t('freeChips')} <b style="color:var(--gold)">${chips} 🧬</b> (+${chips * 10}% ${t('allIncome')})</div>
      <div class="item-desc" style="margin-top:4px">${t('onReset')} <b style="color:var(--gold)">+${pending} ${t('chipsWord')}</b> ${t('from10B')}</div>
      <button id="prestige-btn" class="action-btn ${pending > 0 ? 'ready' : ''}" ${pending <= 0 ? 'disabled' : ''}>
        ${t('resetBtn')} +${pending} 🧬
      </button>
    </div>
    ${perksHtml}
    <div style="margin-top:18px; padding-top:12px; border-top:1px solid rgba(255,255,255,0.08);">
      <button id="hard-reset-btn" class="danger-btn">${t('hardResetBtn')}</button>
    </div>
  `;

  document.getElementById('prestige-btn')?.addEventListener('click', doPrestige);
  document.getElementById('hard-reset-btn')?.addEventListener('click', hardResetGame);
}

function saveGame() {
  const payload = {
    score: state.score,
    totalScore: state.totalScore,
    totalClicks: state.totalClicks || 0,
    overclockCount: state.overclockCount || 0,
    packetsCaught: state.packetsCaught || 0,
    buildings: state.buildings,
    purchasedUpgrades: state.purchasedUpgrades,
    unlockedAchievements: state.unlockedAchievements || {},
    prestigePerks: state.prestigePerks || {},
    quest: state.quest || null,
    neuroChips: state.neuroChips || 0,
    totalEarnedChips: state.totalEarnedChips || 0,
    critChance: state.critChance,
    critMult: state.critMult,
    overclockMult: state.overclockMult,
    lastSave: Date.now()
  };
  localStorage.setItem('cyber_core_save_v1', JSON.stringify(payload));
  if (typeof saveToYandexCloud === 'function') saveToYandexCloud(payload);
  if (lb) lb.setLeaderboardScore('top_flops', Math.floor(Math.log10(Math.max(1, state.totalScore)) * 1000)).catch(() => {});
}

function loadGame() {
  try {
    const raw = localStorage.getItem('cyber_core_save_v1');
    if (!raw) return;
    const saved = JSON.parse(raw);
    Object.assign(state, saved);
    if (saved.lastSave) {
      const offlineSec = Math.min(28800, (Date.now() - saved.lastSave) / 1000);
      if (offlineSec > 15) {
        const offLvl = typeof getPerkLevel === 'function' ? getPerkLevel('perk_offline') : 0;
        const mult = 0.5 + offLvl * 0.1;
        const offlineGain = getCps() * offlineSec * mult;
        if (typeof showOfflineModal === 'function') {
          setTimeout(() => showOfflineModal(offlineGain), 400);
        } else {
          state.score += offlineGain;
          state.totalScore += offlineGain;
        }
      }
    }
  } catch (e) {}
}

function initYandexSDK() {
  if (typeof YaGames === 'undefined') return;
  YaGames.init().then(_ysdk => {
    ysdk = _ysdk;
       if (ysdk.environment && ysdk.environment.i18n && ysdk.environment.i18n.lang && typeof applyLanguage === 'function') {
      applyLanguage(ysdk.environment.i18n.lang);
    }

    ysdk.features?.LoadingAPI?.ready();
    ysdk.features?.GameplayAPI?.start();
    ysdk.getLeaderboards().then(_lb => { lb = _lb; }).catch(() => {});
    if (typeof initYandexPlayerAndCloud === 'function') initYandexPlayerAndCloud();
  }).catch(() => {});
}

function watchAdForBoost() {
  const activate = () => {
    adBoostEndTime = Math.max(Date.now(), adBoostEndTime) + 120000;
    sfx.playBuy();
  };
  if (typeof showSafeRewardedAd === 'function') {
    showSafeRewardedAd(activate);
  } else {
    activate();
  }
}

setInterval(saveGame, 15000);


