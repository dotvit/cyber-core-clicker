let currentLang = (navigator.language || 'ru').toLowerCase().startsWith('ru') ? 'ru' : 'en';

const DICT = {
  ru: {
    flops: 'ВЫЧИСЛЕНИЯ (FLOPS)',
    perSec: 'В сек:',
    click: 'Клик:',
    boostBtn: '🎬 x2 (2м)',
    tempCore: 'ТЕМПЕРАТУРА ЯДРА',
    overclockActive: '🔥 РЕЖИМ РАЗГОНА (OVERCLOCK)',
    income: 'ДОХОД',
    tabBuildings: 'Здания',
    tabUpgrades: 'Технологии',
    tabEvolution: 'Эволюция',
    tabAchievements: 'Ачивки',
    buy: 'Купить:',
    study: 'Изучить',
    buyAll: '⚡ Изучить все доступные',
    unknownTech: 'Неизвестная технология',
    needMoreFlops: 'Накопите больше FLOPS для анализа',
    noUpgrades: 'Покупайте больше зданий, чтобы открыть новые технологии!',
    lbTitle: '🏆 Таблица лидеров',
    close: 'Закрыть',
    offlineTitle: 'Серверы работали без вас!',
    offlineDesc: 'Пока вас не было, нейросеть накопила:',
    claimAd: '🎬 Забрать x2 за рекламу',
    claimNormal: 'Забрать обычно',
    achUnlocked: 'ДОСТИЖЕНИЕ ОТКРЫТО (+2%)'
  },
  en: {
    flops: 'COMPUTATIONS (FLOPS)',
    perSec: 'Per sec:',
    click: 'Click:',
    boostBtn: '🎬 x2 (2m)',
    tempCore: 'CORE TEMPERATURE',
    overclockActive: '🔥 OVERCLOCK MODE',
    income: 'INCOME',
    tabBuildings: 'Buildings',
    tabUpgrades: 'Tech',
    tabEvolution: 'Evolution',
    tabAchievements: 'Awards',
    buy: 'Buy:',
    study: 'Research',
    buyAll: '⚡ Research All Affordable',
    unknownTech: 'Unknown technology',
    needMoreFlops: 'Collect more FLOPS to analyze',
    noUpgrades: 'Buy more buildings to unlock new technologies!',
    lbTitle: '🏆 Leaderboard',
    close: 'Close',
    offlineTitle: 'Servers worked while you were away!',
    offlineDesc: 'While you were offline, the AI generated:',
    claimAd: '🎬 Claim x2 with Ad',
    claimNormal: 'Claim Normal',
    achUnlocked: 'ACHIEVEMENT UNLOCKED (+2%)'
  }
};

const EN_NAMES = {
  cursor: 'Auto-Script', cooler: 'Extra Cooler', gpu: 'Gaming GPU', rig: 'Home Mining Rig',
  server: 'Server Rack', datacenter: 'Colocation Rack', ai_node: 'Dev Team', quantum: 'Private Mini-DC',
  supercomp: 'Fiber Optic Hub', satellite: 'Cloud Platform', moon_base: 'AI R&D Lab',
  fusion: 'Microchip Fab', dyson: 'Cryo-Supercomputer', blackhole: 'Subsea Data Center',
  time_loop: 'Autonomous Neural Net', dark_matter: 'Arctic Mega-DC', akashic: 'Optical Processor',
  reality_sim: 'Quantum Cluster', multiverse: 'Silicon Tech Park', omega_ai: 'Global Tech Holding'
};


function t(key) {
  return (DICT[currentLang] && DICT[currentLang][key]) || DICT.ru[key] || key;
}

function getBuildingName(b) {
  return currentLang === 'en' && EN_NAMES[b.id] ? EN_NAMES[b.id] : b.name;
}

function applyLanguage(langCode) {
  if (!langCode) return;
  currentLang = langCode.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  document.documentElement.lang = currentLang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  if (typeof renderBuildings === 'function') renderBuildings();
  if (typeof renderUpgrades === 'function') renderUpgrades();
  if (typeof updateUI === 'function') updateUI();
}
