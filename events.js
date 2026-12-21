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
  if (ysdk) {
    ysdk.adv.showRewardedVideo({ callbacks: { onRewarded: () => claimOffline(2) } });
  } else {
    claimOffline(2); // Тест без SDK
  }
});

// === ЗОЛОТЫЕ ПАКЕТЫ ДАННЫХ (GOLDEN PACKETS) ===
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

  pkt.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    clearTimeout(removeTimer);
    pkt.remove();

    const rect = coreZone.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 60% шанс на мгновенный куш (доход за 3 минуты), 40% шанс на мгновенный Разгон
    if (Math.random() < 0.6) {
      const bonus = Math.max(getClickPower() * 25, getCps() * 180);
      state.score += bonus;
      state.totalScore += bonus;
      spawnFloatingText(x, y, `ПАКЕТ ДАННЫХ: +${formatNum(bonus)}!`, true);
    } else {
      state.heat = 100;
      state.isOverclocked = true;
      appEl.classList.add('overclock-active');
      spawnFloatingText(x, y, `ТУРБО-РАЗГОН x${state.overclockMult}!`, true);
    }

    spawnParticles(x, y, 22, true);
    sfx.playTap(true, true);
    appEl.classList.remove('shake');
    void appEl.offsetWidth;
    appEl.classList.add('shake');
    updateUI();
  });
}

// Спавн золотого пакета каждые 65–110 секунд
function scheduleNextPacket() {
  const delay = (65 + Math.random() * 45) * 1000;
  setTimeout(() => {
    spawnGoldenPacket();
    scheduleNextPacket();
  }, delay);
}

scheduleNextPacket();
