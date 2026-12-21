const ACHIEVEMENTS_CONFIG = new Array(
  { id: 'tap_1', icon: '👆', check: s => s.totalClicks >= 1 },
  { id: 'tap_100', icon: '✌️', check: s => s.totalClicks >= 100 },
  { id: 'tap_1000', icon: '⚡', check: s => s.totalClicks >= 1000 },
  { id: 'tap_5000', icon: '🔥', check: s => s.totalClicks >= 5000 },

  { id: 'score_1k', icon: '💾', check: s => s.totalScore >= 1e3 },
  { id: 'score_1m', icon: '💿', check: s => s.totalScore >= 1e6 },
  { id: 'score_1b', icon: '📀', check: s => s.totalScore >= 1e9 },
  { id: 'score_1t', icon: '🛰️', check: s => s.totalScore >= 1e12 },
  { id: 'score_1qa', icon: '🌌', check: s => s.totalScore >= 1e15 },
  { id: 'score_1qi', icon: '👁️', check: s => s.totalScore >= 1e18 },

  { id: 'bld_1', icon: '⚙️', check: s => getTotalBuildings() >= 1 },
  { id: 'bld_50', icon: '🏢', check: s => getTotalBuildings() >= 50 },
  { id: 'bld_200', icon: '🏙️', check: s => getTotalBuildings() >= 200 },
  { id: 'bld_500', icon: '🌍', check: s => getTotalBuildings() >= 500 },
  { id: 'bld_1000', icon: '♾️', check: s => getTotalBuildings() >= 1000 },

  { id: 'upg_5', icon: '🔧', check: s => Object.keys(s.purchasedUpgrades).length >= 5 },
  { id: 'upg_25', icon: '🧬', check: s => Object.keys(s.purchasedUpgrades).length >= 25 },
  { id: 'upg_60', icon: '🧠', check: s => Object.keys(s.purchasedUpgrades).length >= 60 },

  { id: 'oc_1', icon: '🌡️', check: s => s.overclockCount >= 1 },
  { id: 'oc_15', icon: '☄️', check: s => s.overclockCount >= 15 },
  { id: 'pkt_1', icon: '📦', check: s => s.packetsCaught >= 1 },
  { id: 'pkt_10', icon: '🎁', check: s => s.packetsCaught >= 10 },
  { id: 'pres_1', icon: '🔄', check: s => (s.neuroChips || 0) >= 1 || Object.keys(s.prestigePerks || {}).length >= 1 }
);

const ACH_I18N = {
  ru: {
    tap_1: ['Первый импульс', 'Сделать 1 клик по Ядру'],
    tap_100: ['Разминка пальцев', 'Сделать 100 кликов'],
    tap_1000: ['Кибер-палец', 'Сделать 1 000 кликов'],
    tap_5000: ['Сверхзвуковой тап', 'Сделать 5 000 кликов'],
    score_1k: ['Первая тысяча', 'Накопить 1 000 FLOPS'],
    score_1m: ['Мегафлопс', 'Накопить 1M FLOPS'],
    score_1b: ['Гигафлопс', 'Накопить 1B FLOPS'],
    score_1t: ['Терафлопс', 'Накопить 1T FLOPS'],
    score_1qa: ['Петафлопс', 'Накопить 1Qa FLOPS'],
    score_1qi: ['Экзафлопс', 'Накопить 1Qi FLOPS'],
    bld_1: ['Начало автоматизации', 'Купить 1 здание'],
    bld_50: ['Малый дата-центр', 'Владеть 50 зданиями'],
    bld_200: ['Вычислительная империя', 'Владеть 200 зданиями'],
    bld_500: ['IT-Корпорация', 'Владеть 500 зданиями'],
    bld_1000: ['Архитектор Технопарка', 'Владеть 1 000 зданий'],
    upg_5: ['Инженер', 'Изучить 5 технологий'],
    upg_25: ['Главный конструктор', 'Изучить 25 технологий'],
    upg_60: ['Гений разработки', 'Изучить 60 технологий'],
    oc_1: ['Горячий старт', 'Активировать режим Разгона'],
    oc_15: ['Повелитель частот', 'Активировать Разгон 15 раз'],
    pkt_1: ['Перехватчик', 'Поймать бонусный пакет'],
    pkt_10: ['Охотник за данными', 'Поймать 10 бонусных пакетов'],
    pres_1: ['Перерождение ИИ', 'Сделать 1 Престиж']
  },
  en: {
    tap_1: ['First Impulse', 'Tap the Core once'],
    tap_100: ['Finger Warmup', 'Make 100 clicks'],
    tap_1000: ['Cyber Finger', 'Make 1,000 clicks'],
    tap_5000: ['Supersonic Tap', 'Make 5,000 clicks'],
    score_1k: ['First Thousand', 'Reach 1,000 FLOPS'],
    score_1m: ['Megaflops', 'Reach 1M FLOPS'],
    score_1b: ['Gigaflops', 'Reach 1B FLOPS'],
    score_1t: ['Teraflops', 'Reach 1T FLOPS'],
    score_1qa: ['Petaflops', 'Reach 1Qa FLOPS'],
    score_1qi: ['Exaflops', 'Reach 1Qi FLOPS'],
    bld_1: ['Automation Begins', 'Buy 1 building'],
    bld_50: ['Small Data Center', 'Own 50 buildings'],
    bld_200: ['Computing Empire', 'Own 200 buildings'],
    bld_500: ['IT Corporation', 'Own 500 buildings'],
    bld_1000: ['Tech Park Architect', 'Own 1,000 buildings'],
    upg_5: ['Engineer', 'Research 5 technologies'],
    upg_25: ['Chief Designer', 'Research 25 technologies'],
    upg_60: ['R&D Genius', 'Research 60 technologies'],
    oc_1: ['Hot Start', 'Trigger Overclock mode'],
    oc_15: ['Frequency Master', 'Trigger Overclock 15 times'],
    pkt_1: ['Interceptor', 'Catch a bonus packet'],
    pkt_10: ['Data Hunter', 'Catch 10 bonus packets'],
    pres_1: ['AI Rebirth', 'Perform 1 Prestige']
  }
};
ACH_I18N.de = {
  tap_1: ['Erster Impuls', 'Klicke 1-mal auf den Kern'],
  tap_100: ['Finger-Aufwärmen', 'Mache 100 Klicks'],
  tap_1000: ['Cyber-Finger', 'Mache 1.000 Klicks'],
  tap_5000: ['Überschall-Tipp', 'Mache 5.000 Klicks'],
  score_1k: ['Erstes Tausend', 'Erreiche 1.000 FLOPS'],
  score_1m: ['Megaflops', 'Erreiche 1M FLOPS'],
  score_1b: ['Gigaflops', 'Erreiche 1B FLOPS'],
  score_1t: ['Teraflops', 'Erreiche 1T FLOPS'],
  score_1qa: ['Petaflops', 'Erreiche 1Qa FLOPS'],
  score_1qi: ['Exaflops', 'Erreiche 1Qi FLOPS'],
  bld_1: ['Start der Automation', 'Kaufe 1 Gebäude'],
  bld_50: ['Kleines Rechenzentrum', 'Besitze 50 Gebäude'],
  bld_200: ['Rechen-Imperium', 'Besitze 200 Gebäude'],
  bld_500: ['IT-Konzern', 'Besitze 500 Gebäude'],
  bld_1000: ['Techpark-Architekt', 'Besitze 1.000 Gebäude'],
  upg_5: ['Ingenieur', 'Erforsche 5 Technologien'],
  upg_25: ['Chefkonstrukteur', 'Erforsche 25 Technologien'],
  upg_60: ['Entwicklungsgenie', 'Erforsche 60 Technologien'],
  oc_1: ['Heißer Start', 'Aktiviere Overclock'],
  oc_15: ['Frequenzmeister', 'Aktiviere Overclock 15-mal'],
  pkt_1: ['Abfangjäger', 'Fange ein Bonuspaket'],
  pkt_10: ['Datenjäger', 'Fange 10 Bonuspakete'],
  pres_1: ['KI-Wiedergeburt', 'Führe 1 Prestige durch']
};

ACH_I18N.es = {
  tap_1: ['Primer Impulso', 'Haz 1 clic en el Núcleo'],
  tap_100: ['Calentamiento', 'Haz 100 clics'],
  tap_1000: ['Ciber-dedo', 'Haz 1.000 clics'],
  tap_5000: ['Toque Supersónico', 'Haz 5.000 clics'],
  score_1k: ['Primer Millar', 'Acumula 1.000 FLOPS'],
  score_1m: ['Megaflops', 'Acumula 1M FLOPS'],
  score_1b: ['Gigaflops', 'Acumula 1B FLOPS'],
  score_1t: ['Teraflops', 'Acumula 1T FLOPS'],
  score_1qa: ['Petaflops', 'Acumula 1Qa FLOPS'],
  score_1qi: ['Exaflops', 'Acumula 1Qi FLOPS'],
  bld_1: ['Inicio Automatizado', 'Compra 1 edificio'],
  bld_50: ['Pequeño CPD', 'Posee 50 edificios'],
  bld_200: ['Imperio Computacional', 'Posee 200 edificios'],
  bld_500: ['Corporación IT', 'Posee 500 edificios'],
  bld_1000: ['Arquitecto del Parque', 'Posee 1.000 edificios'],
  upg_5: ['Ingeniero', 'Investiga 5 tecnologías'],
  upg_25: ['Diseñador Jefe', 'Investiga 25 tecnologías'],
  upg_60: ['Genio de I+D', 'Investiga 60 tecnologías'],
  oc_1: ['Arranque Caliente', 'Activa el modo Overclock'],
  oc_15: ['Maestro de Frecuencias', 'Activa Overclock 15 veces'],
  pkt_1: ['Interceptor', 'Atrapa un paquete extra'],
  pkt_10: ['Cazador de Datos', 'Atrapa 10 paquetes extra'],
  pres_1: ['Renacimiento IA', 'Realiza 1 Prestigio']
};

ACH_I18N.fr = {
  tap_1: ['Première Impulsion', 'Cliquez 1 fois sur le Cœur'],
  tap_100: ['Échauffement', 'Faites 100 clics'],
  tap_1000: ['Cyber-doigt', 'Faites 1 000 clics'],
  tap_5000: ['Clic Supersonique', 'Faites 5 000 clics'],
  score_1k: ['Premier Millier', 'Atteignez 1 000 FLOPS'],
  score_1m: ['Mégaflops', 'Atteignez 1M FLOPS'],
  score_1b: ['Gigaflops', 'Atteignez 1B FLOPS'],
  score_1t: ['Téraflops', 'Atteignez 1T FLOPS'],
  score_1qa: ['Pétaflops', 'Atteignez 1Qa FLOPS'],
  score_1qi: ['Exaflops', 'Atteignez 1Qi FLOPS'],
  bld_1: ['Début Automatisation', 'Achetez 1 bâtiment'],
  bld_50: ['Petit Datacenter', 'Possédez 50 bâtiments'],
  bld_200: ['Empire Numérique', 'Possédez 200 bâtiments'],
  bld_500: ['Corporation IT', 'Possédez 500 bâtiments'],
  bld_1000: ['Architecte Technopôle', 'Possédez 1 000 bâtiments'],
  upg_5: ['Ingénieur', 'Recherchez 5 technologies'],
  upg_25: ['Concepteur en Chef', 'Recherchez 25 technologies'],
  upg_60: ['Génie R&D', 'Recherchez 60 technologies'],
  oc_1: ['Démarrage à Chaud', 'Activez le mode Overclock'],
  oc_15: ['Maître des Fréquences', 'Activez l’Overclock 15 fois'],
  pkt_1: ['Intercepteur', 'Attrapez un paquet bonus'],
  pkt_10: ['Chasseur de Données', 'Attrapez 10 paquets bonus'],
  pres_1: ['Renaissance IA', 'Effectuez 1 Prestige']
};

ACH_I18N.kk = {
  tap_1: ['Алғашқы импульс', 'Ядроны 1 рет басу'],
  tap_100: ['Саусақ жаттығуы', '100 рет басу'],
  tap_1000: ['Кибер-саусақ', '1 000 рет басу'],
  tap_5000: ['Дыбыстан жылдам', '5 000 рет басу'],
  score_1k: ['Алғашқы мыңдық', '1 000 FLOPS жинау'],
  score_1m: ['Мегафлопс', '1M FLOPS жинау'],
  score_1b: ['Гигафлопс', '1B FLOPS жинау'],
  score_1t: ['Терафлопс', '1T FLOPS жинау'],
  score_1qa: ['Петафлопс', '1Qa FLOPS жинау'],
  score_1qi: ['Экзафлопс', '1Qi FLOPS жинау'],
  bld_1: ['Автоматтандыру басы', '1 ғимарат сатып алу'],
  bld_50: ['Шағын деректер орталығы', '50 ғимаратқа ие болу'],
  bld_200: ['Есептеу империясы', '200 ғимаратқа ие болу'],
  bld_500: ['IT-Корпорация', '500 ғимаратқа ие болу'],
  bld_1000: ['Технопарк сәулетшісі', '1 000 ғимаратқа ие болу'],
  upg_5: ['Инженер', '5 технологияны зерттеу'],
  upg_25: ['Бас конструктор', '25 технологияны зерттеу'],
  upg_60: ['Әзірлеу данышпаны', '60 технологияны зерттеу'],
  oc_1: ['Қызу бастама', 'Үдету режимін қосу'],
  oc_15: ['Жиілік шебері', 'Үдетуді 15 рет қосу'],
  pkt_1: ['Ұстаушы', 'Бонустық пакетті ұстау'],
  pkt_10: ['Деректер аңшысы', '10 бонустық пакетті ұстау'],
  pres_1: ['ЖИ қайта туылуы', '1 рет Престиж жасау']
};
function getAchInfo(id) {
  const pack = ACH_I18N[currentLang] || ACH_I18N.ru;
  return pack[id] || ACH_I18N.ru[id] || new Array('', '');
}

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
  const info = getAchInfo(ach.id);
  document.getElementById('ach-toast-icon').textContent = ach.icon;
  document.getElementById('ach-toast-title').textContent = info[0];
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
  const rewardText = q.rewardType === 'flops' ? 'FLOPS' : (q.rewardType === 'boost' ? `x2 (${q.rewardSec}${t('sec')})` : `+${q.rewardVal} 🧬`);

  const unlockedCount = getUnlockedAchievementsCount();
  if (summary) {
    summary.innerHTML = `
      <div class="evo-title">${t('contract')} #${q.step + 1}</div>
      <div class="item-desc">${getQuestTitle(q)}: <b>${q.progress} / ${q.target}</b> • ${t('reward')} <b style="color:var(--gold)">${rewardText}</b></div>
      <button class="action-btn ${isReady ? 'ready' : ''}" onclick="claimQuestReward()" ${!isReady ? 'disabled' : ''}>
        ${isReady ? t('claimReward') : t('inProgress')}
      </button>
      <div style="margin-top:12px; padding-top:10px; border-top:1px solid rgba(255,255,255,0.08);">
        <div>${t('achievements')} <b>${unlockedCount} / ${ACHIEVEMENTS_CONFIG.length}</b> • ${t('bonus')} <b style="color:var(--gold)">+${unlockedCount * 2}%</b></div>
        <div class="item-desc" style="margin-top:4px;">${t('achRule')}</div>
      </div>
    `;
  }

  list.innerHTML = '';
  ACHIEVEMENTS_CONFIG.forEach(ach => {
    const isDone = !!state.unlockedAchievements?.[ach.id];
    const info = getAchInfo(ach.id);
    const card = document.createElement('div');
    card.className = `item-card ${isDone ? 'can-buy' : 'locked'}`;
    card.innerHTML = `
      <div class="item-left">
        <div class="item-icon">${isDone ? ach.icon : '🔒'}</div>
        <div class="item-info">
          <h4>${isDone ? info[0] : t('secretAch')}</h4>
          <div class="item-desc">${info[1]}</div>
        </div>
      </div>
      <div style="font-size:12px; font-weight:800; color:${isDone ? 'var(--gold)' : 'var(--text-muted)'}">
        ${isDone ? '+2%' : '—'}
      </div>
    `;
    list.appendChild(card);
  });
}
