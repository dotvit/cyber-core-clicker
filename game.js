const appEl = document.getElementById('app');
const coreTarget = document.getElementById('core-target');
const buildingsListEl = document.getElementById('buildings-list');
const upgradesListEl = document.getElementById('upgrades-list');
const scoreDisplayEl = document.getElementById('score-display');
const overclockBarEl = document.getElementById('overclock-bar');

document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });

const isDesktopPointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
let tapBounceTimer = null;

function handleCoreTap(e) {
  if (e && e.cancelable) e.preventDefault();
  const isCrit = Math.random() < state.critChance;
  const gain = getClickPower() * (isCrit ? state.critMult : 1);

  state.score += gain;
  state.totalScore += gain;
  state.totalClicks = (state.totalClicks || 0) + 1;
  advanceQuest('clicks', 1);

  if (!state.isOverclocked) {
    const heatLvl = typeof getPerkLevel === 'function' ? getPerkLevel('perk_heat') : 0;
    const heatStep = 6.5 * (1 + heatLvl * 0.15);
    state.heat = Math.min(100, state.heat + heatStep);
    if (state.heat >= 100) {
      state.isOverclocked = true;
      state.overclockCount = (state.overclockCount || 0) + 1;
      advanceQuest('overclock', 1);
      appEl.classList.add('overclock-active');
      if (typeof triggerHaptic === 'function') triggerHaptic(28);
    }
  }

  // Пружинящая анимация сжатия Ядра только на ПК, чтобы не грузить iOS Safari
  if (isDesktopPointer) {
    coreTarget.classList.add('tap-anim');
    clearTimeout(tapBounceTimer);
    tapBounceTimer = setTimeout(() => coreTarget.classList.remove('tap-anim'), 65);
  }

  scoreDisplayEl.textContent = formatNum(state.score);
  overclockBarEl.style.width = `${state.heat}%`;

  const x = cachedCoreCenter.x + (Math.random() - 0.5) * 70;
  const y = cachedCoreCenter.y + (Math.random() - 0.5) * 50;

  spawnParticles(x, y, isCrit ? 8 : 4, isCrit);
  spawnFloatingText(x, y - 16, `+${formatNum(gain)}${isCrit ? '!' : ''}`, isCrit);
  sfx.playTap(isCrit, state.isOverclocked);

  if (isCrit && typeof triggerHaptic === 'function') {
    triggerHaptic(14);
  }
}

coreTarget.addEventListener('touchstart', handleCoreTap, { passive: false });
coreTarget.addEventListener('mousedown', (e) => {
  if (e.button === 0) handleCoreTap(e);
});

function renderBuildings() {
  buildingsListEl.innerHTML = '';
  BUILDINGS_CONFIG.forEach(b => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.id = `card-${b.id}`;
    card.innerHTML = `
      <div class="item-left">
        <div class="item-icon" id="icon-${b.id}">❓</div>
        <div class="item-info">
          <h4>
            <span id="name-${b.id}">???</span>
            <span class="item-count" id="count-${b.id}">0</span>
          </h4>
          <div class="item-desc" id="desc-${b.id}">${t('unknownTech')}</div>
        </div>
      </div>
      <button class="buy-btn">
        <span class="buy-qty" id="qty-${b.id}">x1</span>
        <span id="cost-${b.id}">0</span>
      </button>
    `;
    card.addEventListener('click', () => buyBuilding(b));
    buildingsListEl.appendChild(card);
  });
}

function buyBuilding(b) {
  const res = state.buyMult === 'max' ? getMaxAffordable(b) : { count: state.buyMult, cost: getBulkCost(b, state.buyMult) };
  if (state.score >= res.cost) {
    state.score -= res.cost;
    state.buildings[b.id] += res.count;
    advanceQuest('buildings', res.count);
    sfx.playBuy();
    if (typeof triggerHaptic === 'function') triggerHaptic(14);
    updateUI(true);
  }
}

function isUpgradeUnlocked(u) {
  if (state.purchasedUpgrades[u.id]) return false;
  if (u.reqBuilding) return state.buildings[u.reqBuilding] >= u.reqLevel;
  if (u.reqScore) return state.totalScore >= u.reqScore;
  return true;
}

function buyUpgrade(u, silent = false) {
  if (state.score < u.cost || state.purchasedUpgrades[u.id]) return false;
  state.score -= u.cost;
  state.purchasedUpgrades[u.id] = true;

  if (u.type === 'crit') {
    state.critChance = Math.min(0.85, state.critChance + u.chance);
    state.critMult = Math.max(state.critMult, u.mult);
  } else if (u.type === 'overclock') {
    state.overclockMult = Math.max(state.overclockMult, u.val);
  }

  if (!silent) {
    sfx.playBuy();
    if (typeof triggerHaptic === 'function') triggerHaptic(14);
    renderUpgrades();
    updateUI(true);
  }
  return true;
}

function buyAllUpgrades() {
  const unlocked = UPGRADES_CONFIG.filter(isUpgradeUnlocked);
  let boughtAny = false;
  for (const u of unlocked) {
    if (buyUpgrade(u, true)) boughtAny = true;
  }
  if (boughtAny) {
    sfx.playBuy();
    if (typeof triggerHaptic === 'function') triggerHaptic(18);
    renderUpgrades();
    updateUI(true);
  }
}

let lastUnlockedCount = -1;
function renderUpgrades() {
  const unlocked = UPGRADES_CONFIG.filter(isUpgradeUnlocked);
  if (unlocked.length === 0) {
    upgradesListEl.innerHTML = `<div class="placeholder-msg">${t('noUpgrades')}</div>`;
    return;
  }

  upgradesListEl.innerHTML = `
    <button id="buy-all-upg-btn" class="action-btn ready" style="margin-top:0; margin-bottom:6px;">
      ${t('buyAll')}
    </button>
  `;
  document.getElementById('buy-all-upg-btn')?.addEventListener('click', buyAllUpgrades);

  unlocked.slice(0, 25).forEach(u => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.id = `upg-${u.id}`;
    const uText = typeof getUpgradeText === 'function' ? getUpgradeText(u) : { name: u.name, desc: u.desc };
    card.innerHTML = `
      <div class="item-left">
        <div class="item-icon">${u.icon || '⚡'}</div>
        <div class="item-info">
          <h4>${uText.name}</h4>
          <div class="item-desc">${uText.desc}</div>
        </div>
      </div>
      <button class="buy-btn">
        <span class="buy-qty">${t('study')}</span>
        <span>${formatNum(u.cost)}</span>
      </button>
    `;
    card.addEventListener('click', () => buyUpgrade(u));
    upgradesListEl.appendChild(card);
  });
}
let lastShopSyncTime = 0;

function updateUI(forceShop = false) {
  scoreDisplayEl.textContent = formatNum(state.score);
  document.getElementById('cps-display').textContent = formatNum(getCps());

  const superLeft = typeof superClickEndTime !== 'undefined' ? Math.max(0, Math.ceil((superClickEndTime - Date.now()) / 1000)) : 0;
  const cpcEl = document.getElementById('cpc-display');
  cpcEl.textContent = formatNum(getClickPower()) + (superLeft > 0 ? ` (💎x50: ${superLeft}s)` : '');
  cpcEl.style.color = superLeft > 0 ? '#e879f9' : '';

  overclockBarEl.style.width = `${state.heat}%`;
  document.getElementById('overclock-status').textContent = state.isOverclocked ? t('overclockActive') : t('tempCore');
  document.getElementById('overclock-mult').textContent = state.isOverclocked ? `x${state.overclockMult} ${t('income')}` : 'x1';

  const eraIdx = getCurrentEra();
  if (eraIdx !== currentEraIndex) {
    currentEraIndex = eraIdx;
    applyEraVisuals(eraIdx, true);
    if (typeof triggerHaptic === 'function') triggerHaptic(35);
  }

  const nowMs = performance.now();
  if (!forceShop && nowMs - lastShopSyncTime < 120) return;
  lastShopSyncTime = nowMs;

  const nameLabel = document.getElementById('era-name-label');
  if (nameLabel) {
    const curEra = ERAS_CONFIG[currentEraIndex];
    const nextEra = ERAS_CONFIG[currentEraIndex + 1];
    const eraTitle = getEraName(currentEraIndex);
    if (nextEra) {
      const pct = Math.min(99, Math.floor((state.totalScore / nextEra.req) * 100));
      nameLabel.textContent = `${curEra.tier} • ${eraTitle} (${pct}%)`;
    } else {
      nameLabel.textContent = `${curEra.tier} • ${eraTitle} (MAX)`;
    }
  }

  const boostBtn = document.getElementById('ad-boost-btn');
  if (boostBtn) {
    const left = Math.max(0, Math.ceil((adBoostEndTime - Date.now()) / 1000));
    boostBtn.textContent = left > 0 ? `⚡ x2 (${left}s)` : t('boostBtn');
    boostBtn.classList.toggle('active', left > 0);
  }

  let maxUnlockedIndex = 1;
  BUILDINGS_CONFIG.forEach((b, idx) => {
    if (state.buildings[b.id] > 0 || state.totalScore >= b.baseCost * 0.35) {
      maxUnlockedIndex = Math.max(maxUnlockedIndex, idx + 1);
    }
  });

  const globalMult = getGlobalMult();

  BUILDINGS_CONFIG.forEach((b, idx) => {
    const card = document.getElementById(`card-${b.id}`);
    if (idx > maxUnlockedIndex) { card.style.display = 'none'; return; }
    card.style.display = 'flex';

    const owned = state.buildings[b.id];
    const isDiscovered = owned > 0 || state.totalScore >= b.baseCost * 0.5;
    const res = state.buyMult === 'max' ? getMaxAffordable(b) : { count: state.buyMult, cost: getBulkCost(b, state.buyMult) };
    const mult = getBuildingMult(b.id);
    const totalGainCps = b.baseCps * mult * globalMult * res.count;

    document.getElementById(`icon-${b.id}`).textContent = isDiscovered ? b.icon : '❓';
    document.getElementById(`name-${b.id}`).textContent = isDiscovered ? getBuildingName(b) : '???';
    document.getElementById(`count-${b.id}`).textContent = owned;

    if (isDiscovered) {
      const qtyPrefix = res.count > 1 ? `(${res.count} ${t('pcs')}) ` : '';
      document.getElementById(`desc-${b.id}`).textContent = `${qtyPrefix}+${formatNum(totalGainCps)}/${t('sec')}`;
    } else {
      document.getElementById(`desc-${b.id}`).textContent = t('needMoreFlops');
    }

    document.getElementById(`qty-${b.id}`).textContent = state.buyMult === 'max' ? `MAX (x${res.count})` : `x${res.count}`;
    document.getElementById(`cost-${b.id}`).textContent = formatNum(res.cost);

    card.classList.toggle('can-buy', state.score >= res.cost);
    card.classList.toggle('locked', state.score < res.cost);
  });

  const unlocked = UPGRADES_CONFIG.filter(isUpgradeUnlocked);
  if (unlocked.length !== lastUnlockedCount) {
    lastUnlockedCount = unlocked.length;
    renderUpgrades();
  }

  let affordableUpgrades = 0;
  unlocked.forEach(u => {
    const canBuy = state.score >= u.cost;
    if (canBuy) affordableUpgrades++;
    const el = document.getElementById(`upg-${u.id}`);
    if (el) {
      el.classList.toggle('can-buy', canBuy);
      el.classList.toggle('locked', !canBuy);
    }
  });

  const buyAllBtn = document.getElementById('buy-all-upg-btn');
  if (buyAllBtn) {
    buyAllBtn.style.display = affordableUpgrades > 1 ? 'block' : 'none';
  }

  const badge = document.getElementById('upg-badge');
  badge.style.display = affordableUpgrades > 0 ? 'inline-block' : 'none';
  badge.textContent = affordableUpgrades;
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn, .tab-content').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    document.querySelector('.buy-controls').style.display = btn.dataset.tab === 'buildings' ? 'flex' : 'none';
    if (btn.dataset.tab === 'evolution') renderEvolutionTab();
    if (btn.dataset.tab === 'achievements') renderAchievementsTab();
    updateUI(true);
  });
});

document.querySelectorAll('.mult-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mult-btn').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    state.buyMult = btn.dataset.mult === 'max' ? 'max' : Number(btn.dataset.mult);
    updateUI(true);
  });
});

document.getElementById('sound-btn').addEventListener('click', (e) => {
  state.soundEnabled = !state.soundEnabled;
  e.target.textContent = state.soundEnabled ? '🔊' : '🔇';
  if (typeof syncAudioMuteState === 'function') syncAudioMuteState();
});

const vibroBtn = document.getElementById('vibro-btn');
if (vibroBtn) {
  vibroBtn.textContent = state.vibroEnabled ? '📳' : '📴';
  vibroBtn.style.opacity = state.vibroEnabled ? '1' : '0.55';
  vibroBtn.addEventListener('click', () => {
    state.vibroEnabled = !state.vibroEnabled;
    localStorage.setItem('cyber_core_vibro', state.vibroEnabled ? 'true' : 'false');
    vibroBtn.textContent = state.vibroEnabled ? '📳' : '📴';
    vibroBtn.style.opacity = state.vibroEnabled ? '1' : '0.55';
    if (state.vibroEnabled && typeof triggerHaptic === 'function') triggerHaptic(18);
  });
}

document.getElementById('ad-boost-btn')?.addEventListener('click', watchAdForBoost);

let lastTime = performance.now();
function gameLoop(now) {
  const dt = (now - lastTime) / 1000;
  lastTime = now;

  const cps = getCps();
  if (cps > 0) {
    state.score += cps * dt;
    state.totalScore += cps * dt;
  }

  if (state.isOverclocked) {
    state.heat -= 10 * dt;
    if (state.heat <= 0) {
      state.heat = 0;
      state.isOverclocked = false;
      appEl.classList.remove('overclock-active');
    }
  } else if (state.heat > 0) {
    state.heat = Math.max(0, state.heat - 14 * dt);
  }

  if (typeof checkAchievements === 'function') checkAchievements();
  updateAndDrawParticles();
  updateUI(false);
  requestAnimationFrame(gameLoop);
}

loadGame();
ensureActiveQuest();
applyLanguage(currentLang);
currentEraIndex = getCurrentEra();
applyEraVisuals(currentEraIndex, false);
if (typeof initDesktopBackdrop === 'function') initDesktopBackdrop();
initYandexSDK();
renderBuildings();
renderUpgrades();
updateUI(true);
requestAnimationFrame(gameLoop);


