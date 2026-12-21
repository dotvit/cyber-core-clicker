const ACHIEVEMENTS_CONFIG = [
  { id: 'tap_1', name: 'Первый импульс', desc: 'Сделать 1 клик по Ядру', icon: '👆', check: s => s.totalClicks >= 1 },
  { id: 'tap_100', name: 'Разминка пальцев', desc: 'Сделать 100 кликов', icon: '✌️', check: s => s.totalClicks >= 100 },
  { id: 'tap_1000', name: 'Кибер-палец', desc: 'Сделать 1 000 кликов', icon: '⚡', check: s => s.totalClicks >= 1000 },
  { id: 'tap_5000', name: 'Сверхзвуковой тап', desc: 'Сделать 5 000 кликов', icon: '🔥', check: s => s.totalClicks >= 5000 },

  { id: 'score_1k', name: 'Первая тысяча', desc: 'Накопить 1 000 FLOPS', icon: '💾', check: s => s.totalScore >= 1e3 },
  { id: 'score_1m', name: 'Мегафлопс', desc: 'Накопить 1M FLOPS', icon: '💿', check: s => s.totalScore >= 1e6 },
  { id: 'score_1b', name: 'Гигафлопс', desc: 'Накопить 1B FLOPS', icon: '📀', check: s => s.totalScore >= 1e9 },
  { id: 'score_1t', name: 'Терафлопс', desc: 'Накопить 1T FLOPS', icon: '🛰️', check: s => s.totalScore >= 1e12 },
  { id: 'score_1qa', name: 'Петафлопс', desc: 'Накопить 1Qa FLOPS', icon: '🌌', check: s => s.totalScore >= 1e15 },
  { id: 'score_1qi', name: 'Экзафлопс', desc: 'Накопить 1Qi FLOPS', icon: '👁️', check: s => s.totalScore >= 1e18 },

  { id: 'bld_1', name: 'Начало автоматизации', desc: 'Купить 1 здание', icon: '⚙️', check: s => getTotalBuildings() >= 1 },
  { id: 'bld_50', name: 'Малый дата-центр', desc: 'Владеть 50 зданиями', icon: '🏢', check: s => getTotalBuildings() >= 50 },
  { id: 'bld_200', name: 'Вычислительная империя', desc: 'Владеть 200 зданиями', icon: '🏙️', check: s => getTotalBuildings() >= 200 },
  { id: 'bld_500', name: 'Планетарная сеть', desc: 'Владеть 500 зданиями', icon: '🌍', check: s => getTotalBuildings() >= 500 },
  { id: 'bld_1000', name: 'Архитектор Матрицы', desc: 'Владеть 1 000 зданий', icon: '♾️', check: s => getTotalBuildings() >= 1000 },

  { id: 'upg_5', name: 'Инженер', desc: 'Изучить 5 технологий', icon: '🔧', check: s => Object.keys(s.purchasedUpgrades).length >= 5 },
  { id: 'upg_25', name: 'Главный конструктор', desc: 'Изучить 25 технологий', icon: '🧬', check: s => Object.keys(s.purchasedUpgrades).length >= 25 },
  { id: 'upg_60', name: 'Гений сингулярности', desc: 'Изучить 60 технологий', icon: '🧠', check: s => Object.keys(s.purchasedUpgrades).length >= 60 },

  { id: 'oc_1', name: 'Горячий старт', desc: 'Активировать режим Разгона', icon: '🌡️', check: s => s.overclockCount >= 1 },
  { id: 'oc_15', name: 'Повелитель плазмы', desc: 'Активировать Разгон 15 раз', icon: '☄️', check: s => s.overclockCount >= 15 },
  { id: 'pkt_1', name: 'Перехватчик', desc: 'Поймать Золотой пакет данных', icon: '📦', check: s => s.packetsCaught >= 1 },
  { id: 'pkt_10', name: 'Охотник за данными', desc: 'Поймать 10 Золотых пакетов', icon: '🎁', check: s => s.packetsCaught >= 10 },
  { id: 'pres_1', name: 'Перерождение ИИ', desc: 'Сделать 1 Престиж', icon: '🔄', check: s => (s.neuroChips || 0) >= 1 || Object.keys(s.prestigePerks || {}).length >= 1 }
];

function getTotalBuildings() {
  let sum = 0;
  for (const id in state.buildings) sum += state.buildings[id] || 0;
  return sum;
}

function getUnlockedAchievementsCount() {
  if (!state.unlockedAchievements) state.unlockedAchievements = {};
  return Object.keys(state.unlockedAchievements).length;
}

function showAchievementToast(ach) {
  const toast = document.getElementById('ach-toast');
  if (!toast) return;
  document.getElementById('ach-toast-icon').textContent = ach.icon;
  document.getElementById('ach-toast-title').textContent = ach.name;
  toast.classList.add('show');
  sfx.playBuy();
  clearTimeout(window._achTimer);
  window._achTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function checkAchievements() {
  if (!state.unlockedAchievements) state.unlockedAchievements = {};
  let newlyUnlocked = false;
  for (const ach of ACHIEVEMENTS_CONFIG) {
    if (!state.unlockedAchievements[ach.id] && ach.check(state)) {
      state.unlockedAchievements[ach.id] = true;
      newlyUnlocked = true;
      showAchievementToast(ach);
    }
  }
  if (newlyUnlocked && document.getElementById('tab-achievements')?.classList.contains('active')) {
    renderAchievementsTab();
  }
}

function renderAchievementsTab() {
  const list = document.getElementById('achievements-list');
  const summary = document.getElementById('ach-summary');
  if (!list) return;

  ensureActiveQuest();
  const q = state.quest;
  const isReady = q.progress >= q.target;
  const rewardText = q.rewardType === 'flops' ? 'Куш FLOPS' : (q.rewardType === 'boost' ? 'Буст x2 (1м)' : `+${q.rewardVal} 🧬`);

  const unlockedCount = getUnlockedAchievementsCount();
  if (summary) {
    summary.innerHTML = `
      <div class="evo-title">📋 Контракт ИИ #${q.step + 1}</div>
      <div class="item-desc">${q.title}: <b>${q.progress} / ${q.target}</b> • Награда: <b style="color:var(--gold)">${rewardText}</b></div>
      <button class="action-btn ${isReady ? 'ready' : ''}" onclick="claimQuestReward()" ${!isReady ? 'disabled' : ''}>
        ${isReady ? '🎁 Забрать награду!' : 'В процессе...'}
      </button>
      <div style="margin-top:12px; padding-top:10px; border-top:1px solid rgba(255,255,255,0.08);">
        Достижения: <b>${unlockedCount} / ${ACHIEVEMENTS_CONFIG.length}</b> • Бонус: <b style="color:var(--gold)">+${unlockedCount * 2}%</b>
      </div>
    `;
  }

  list.innerHTML = '';
  ACHIEVEMENTS_CONFIG.forEach(ach => {
    const isDone = !!state.unlockedAchievements?.[ach.id];
    const card = document.createElement('div');
    card.className = `item-card ${isDone ? 'can-buy' : 'locked'}`;
    card.innerHTML = `
      <div class="item-left">
        <div class="item-icon">${isDone ? ach.icon : '🔒'}</div>
        <div class="item-info">
          <h4>${isDone ? ach.name : 'Секретное достижение'}</h4>
          <div class="item-desc">${ach.desc}</div>
        </div>
      </div>
      <div style="font-size:12px; font-weight:800; color:${isDone ? 'var(--gold)' : 'var(--text-muted)'}">
        ${isDone ? '+2%' : '—'}
      </div>
    `;
    list.appendChild(card);
  });
}
