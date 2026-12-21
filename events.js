let offlineEarned = 0;
let superClickEndTime = 0;

const PACKET_I18N = {
  ru: {
    superTitle: '💎 КВАНТОВЫЙ ФРЕНЗИ!',
    superSub: 'Сила клика x50 на 12 секунд!',
    flopsTitle: '📦 ПАКЕТ ДАННЫХ ПОЛУЧЕН',
    flopsSub: 'Мгновенный бонус: +{val} FLOPS',
    ocTitle: '🔥 ТУРБО-РАЗГОН ЯДРА',
    ocSub: 'Весь доход увеличен в x{val} раз!'
  },
  en: {
    superTitle: '💎 QUANTUM FRENZY!',
    superSub: 'Click power x50 for 12 seconds!',
    flopsTitle: '📦 DATA PACKET COLLECTED',
    flopsSub: 'Instant bonus: +{val} FLOPS',
    ocTitle: '🔥 TURBO OVERCLOCK',
    ocSub: 'All income multiplied by x{val}!'
  },
  de: {
    superTitle: '💎 QUANTEN-RAUSCH!',
    superSub: 'Klickkraft x50 für 12 Sekunden!',
    flopsTitle: '📦 DATENPAKET ERHALTEN',
    flopsSub: 'Sofortbonus: +{val} FLOPS',
    ocTitle: '🔥 TURBO-ÜBERTAKTUNG',
    ocSub: 'Gesamteinkommen x{val}!'
  },
  es: {
    superTitle: '💎 ¡FRENESÍ CUÁNTICO!',
    superSub: '¡Poder de clic x50 durante 12 segundos!',
    flopsTitle: '📦 PAQUETE DE DATOS',
    flopsSub: 'Bono instantáneo: +{val} FLOPS',
    ocTitle: '🔥 TURBO OVERCLOCK',
    ocSub: '¡Todos los ingresos multiplicados por x{val}!'
  },
  fr: {
    superTitle: '💎 FRÉNÉSIE QUANTIQUE !',
    superSub: 'Puissance de clic x50 pendant 12 secondes !',
    flopsTitle: '📦 PAQUET DE DONNÉES REÇU',
    flopsSub: 'Bonus instantané : +{val} FLOPS',
    ocTitle: '🔥 TURBO OVERCLOCK',
    ocSub: 'Tous les revenus multipliés par x{val} !'
  },
  kk: {
    superTitle: '💎 КВАНТТЫҚ ФРЕНЗИ!',
    superSub: 'Басу күші 12 секундқа x50 артты!',
    flopsTitle: '📦 ДЕРЕКТЕР ПАКЕТІ АЛЫНДЫ',
    flopsSub: 'Жылдам бонус: +{val} FLOPS',
    ocTitle: '🔥 ЯДРОНЫ ТУРБО-ҮДЕТУ',
    ocSub: 'Барлық табыс x{val} есе артты!'
  }
};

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

function showPacketBanner(icon, title, subtitle) {
  let banner = document.getElementById('packet-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'packet-banner';
    banner.className = 'packet-banner';
    coreZone.appendChild(banner);
  }
  banner.innerHTML = `
    <span class="packet-banner-icon">${icon}</span>
    <div>
      <div class="packet-banner-title">${title}</div>
      <div class="packet-banner-sub">${subtitle}</div>
    </div>
  `;
  banner.classList.add('show');
  clearTimeout(window._pktBannerTimer);
   banner.classList.remove('show');
  void banner.offsetWidth;
  banner.classList.add('show');
  clearTimeout(window._pktBannerTimer);
  window._pktBannerTimer = setTimeout(() => {
    banner.classList.remove('show');
  }, 2000);

}

function collectPacket(pkt, x, y, isSuper = false) {
  pkt.remove();
  state.packetsCaught = (state.packetsCaught || 0) + 1;
  const pDict = PACKET_I18N[currentLang] || PACKET_I18N.ru;

  if (isSuper) {
    superClickEndTime = Date.now() + 12000;
    showPacketBanner('💎', pDict.superTitle, pDict.superSub);
  } else if (Math.random() < 0.6) {
    const bonus = Math.max(getClickPower() * 25, getCps() * 180);
    state.score += bonus;
    state.totalScore += bonus;
    showPacketBanner('📦', pDict.flopsTitle, pDict.flopsSub.replace('{val}', formatNum(bonus)));
  } else {
    state.heat = 100;
    state.isOverclocked = true;
    state.overclockCount = (state.overclockCount || 0) + 1;
    advanceQuest('overclock', 1);
    appEl.classList.add('overclock-active');
    showPacketBanner('🔥', pDict.ocTitle, pDict.ocSub.replace('{val}', state.overclockMult));
  }

  spawnParticles(x, y, isSuper ? 32 : 22, true);
  sfx.playTap(true, true);
  appEl.classList.remove('shake');
  void appEl.offsetWidth;
  appEl.classList.add('shake');
  updateUI();
}

function spawnGoldenPacket(forceSuper = false) {
  if (getCps() <= 0 && state.totalScore < 50) return;

  const isSuper = forceSuper || Math.random() < 0.22;
  const pkt = document.createElement('div');
  pkt.className = isSuper ? 'golden-packet super-packet' : 'golden-packet';
  pkt.innerHTML = isSuper ? '💎' : '📦';

  const startY = 50 + Math.random() * 140;
  const fromLeft = Math.random() > 0.5;
  pkt.style.top = `${startY}px`;
  pkt.style.left = fromLeft ? '-50px' : 'calc(100% + 50px)';

  coreZone.appendChild(pkt);

  requestAnimationFrame(() => {
    pkt.style.transition = `left ${isSuper ? 6.2 : 7.5}s linear, transform 0.3s ease`;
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
        collectPacket(pkt, coreZone.clientWidth / 2, startY, isSuper);
      }
    }, autoDelayMs);
  }

  pkt.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    clearTimeout(removeTimer);
    if (autoTimer) clearTimeout(autoTimer);
    const rect = coreZone.getBoundingClientRect();
    collectPacket(pkt, e.clientX - rect.left, e.clientY - rect.top, isSuper);
  });
}

function scheduleNextPacket() {
  const delay = (60 + Math.random() * 45) * 1000;
  setTimeout(() => {
    spawnGoldenPacket(false);
    scheduleNextPacket();
  }, delay);
}

scheduleNextPacket();
