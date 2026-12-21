let offlineEarned = 0;

function showOfflineModal(amount) {
  if (amount < 10) return;
  offlineEarned = amount;
  const modal = document.getElementById('offline-modal');
  const valEl = document.getElementById('offline-amount');
  if (modal && valEl) {
    valEl.textContent = `+${formatNum(amount)}`;
    modal.style.display = 'flex';
  }
}

function claimOffline(multiplier) {
  if (offlineEarned <= 0) return;
  const total = offlineEarned * multiplier;
  state.score += total;
  state.totalScore += total;
  offlineEarned = 0;
  document.getElementById('offline-modal').style.display = 'none';
  sfx.playBuy();
  saveGame();
  updateUI();
}

document.getElementById('claim-normal-btn')?.addEventListener('click', () => claimOffline(1));
document.getElementById('claim-ad-btn')?.addEventListener('click', () => {
  if (typeof showSafeRewardedAd === 'function') {
    showSafeRewardedAd(() => claimOffline(2));
  } else {
    claimOffline(2);
  }
});

function collectPacket(pkt, x, y) {
  pkt.remove();
  state.packetsCaught = (state.packetsCaught || 0) + 1;

  if (Math.random() < 0.6) {
    const bonus = Math.max(getClickPower() * 25, getCps() * 180);
    state.score += bonus;
    state.totalScore += bonus;
    spawnFloatingText(x, y, `ПАКЕТ ДАННЫХ: +${formatNum(bonus)}!`, true);
  } else {
    state.heat = 100;
    state.isOverclocked = true;
    state.overclockCount = (state.overclockCount || 0) + 1;
    advanceQuest('overclock', 1);
    appEl.classList.add('overclock-active');
    spawnFloatingText(x, y, `ТУРБО-РАЗГОН x${state.overclockMult}!`, true);
  }

  spawnParticles(x, y, 22, true);
  sfx.playTap(true, true);
  appEl.classList.remove('shake');
  void appEl.offsetWidth;
  appEl.classList.add('shake');
  updateUI();
}

function spawnGoldenPacket() {
  if (getCps() <= 0 && state.totalScore < 50) return;

  const pkt = document.createElement('div');
  pkt.className = 'golden-packet';
  pkt.innerHTML = '📦';

  const startY = 50 + Math.random() * 140;
  const fromLeft = Math.random() > 0.5;
  pkt.style.top = `${startY}px`;
  pkt.style.left = fromLeft ? '-50px' : 'calc(100% + 50px)';

  coreZone.appendChild(pkt);

  requestAnimationFrame(() => {
    pkt.style.transition = 'left 7.5s linear, transform 0.3s ease';
    pkt.style.left = fromLeft ? 'calc(100% + 50px)' : '-50px';
  });

  const removeTimer = setTimeout(() => pkt.remove(), 7600);

  let autoTimer = null;
  const magLvl = typeof getPerkLevel === 'function' ? getPerkLevel('perk_magnet') : 0;
  if (magLvl > 0) {
    const autoDelayMs = Math.max(1500, (6.5 - magLvl * 0.9) * 1000);
    autoTimer = setTimeout(() => {
      if (pkt.parentElement) {
        clearTimeout(removeTimer);
        collectPacket(pkt, coreZone.clientWidth / 2, startY);
      }
    }, autoDelayMs);
  }

  pkt.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    clearTimeout(removeTimer);
    if (autoTimer) clearTimeout(autoTimer);
    const rect = coreZone.getBoundingClientRect();
    collectPacket(pkt, e.clientX - rect.left, e.clientY - rect.top);
  });
}

function scheduleNextPacket() {
  const delay = (65 + Math.random() * 45) * 1000;
  setTimeout(() => {
    spawnGoldenPacket();
    scheduleNextPacket();
  }, delay);
}

scheduleNextPacket();
