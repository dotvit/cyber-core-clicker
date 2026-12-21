const PRESTIGE_PERKS = new Array(
  { id: 'perk_start', baseCost: 2, costMult: 1.75, maxLevel: 15, valPerLvl: 10 },
  { id: 'perk_heat', baseCost: 3, costMult: 1.85, maxLevel: 10, valPerLvl: 15 },
  { id: 'perk_crit', baseCost: 4, costMult: 1.85, maxLevel: 12, valPerLvl: 2 },
  { id: 'perk_magnet', baseCost: 6, costMult: 2.0, maxLevel: 5, valPerLvl: 1 },
  { id: 'perk_offline', baseCost: 5, costMult: 1.8, maxLevel: 10, valPerLvl: 10 },
  { id: 'perk_synergy', baseCost: 8, costMult: 1.65, maxLevel: 25, valPerLvl: 25 }
);

const PERKS_I18N = {
  ru: {
    perk_start: ['Квантовая память', 'Старт после Престижа с +{v1} Авто-скриптами и +{v2} Кулерами'],
    perk_heat: ['Турбо-нагрев Ядра', 'Скорость заполнения шкалы Разгона +{v1}%'],
    perk_crit: ['Калибровка критов', 'Базовый шанс крита +{v1}%, множитель крита +{v2}x'],
    perk_magnet: ['Авто-перехват пакетов', 'Золотые пакеты собираются сами через {v1} сек'],
    perk_offline: ['Офлайн-реактор', 'Эффективность офлайн-дохода: {v1}% (база 50%)'],
    perk_synergy: ['Архитектурный резонанс', 'Дополнительный множитель ко всему доходу +{v1}%']
  },
  en: {
    perk_start: ['Quantum Memory', 'Start after Prestige with +{v1} Auto-Scripts & +{v2} Coolers'],
    perk_heat: ['Turbo Core Heating', 'Overclock charge speed +{v1}%'],
    perk_crit: ['Crit Calibration', 'Base crit chance +{v1}%, crit multiplier +{v2}x'],
    perk_magnet: ['Auto Packet Catcher', 'Golden packets auto-collect after {v1}s'],
    perk_offline: ['Offline Reactor', 'Offline income efficiency: {v1}% (base 50%)'],
    perk_synergy: ['Architectural Resonance', 'Additional global income multiplier +{v1}%']
  },
  de: {
    perk_start: ['Quantenspeicher', 'Start nach Prestige mit +{v1} Auto-Skripten & +{v2} Kühlern'],
    perk_heat: ['Turbo-Kernheizung', 'Übertaktungs-Ladegeschwindigkeit +{v1}%'],
    perk_crit: ['Krit-Kalibrierung', 'Basis-Krit-Chance +{v1}%, Krit-Multiplikator +{v2}x'],
    perk_magnet: ['Auto-Paketfänger', 'Goldene Pakete werden nach {v1}s automatisch gesammelt'],
    perk_offline: ['Offline-Reaktor', 'Offline-Einkommenseffizienz: {v1}% (Basis 50%)'],
    perk_synergy: ['Architektur-Resonanz', 'Zusätzlicher globaler Einkommensmultiplikator +{v1}%']
  },
  es: {
    perk_start: ['Memoria Cuántica', 'Inicia tras Prestigio con +{v1} Auto-Scripts y +{v2} Disipadores'],
    perk_heat: ['Calentamiento Turbo', 'Velocidad de carga de Overclock +{v1}%'],
    perk_crit: ['Calibración Crítica', 'Prob. crítica base +{v1}%, multiplicador crítico +{v2}x'],
    perk_magnet: ['Capturador Automático', 'Los paquetes dorados se recogen solos tras {v1}s'],
    perk_offline: ['Reactor Offline', 'Eficiencia de ingresos offline: {v1}% (base 50%)'],
    perk_synergy: ['Resonancia Arquitectónica', 'Multiplicador adicional a todos los ingresos +{v1}%']
  },
  fr: {
    perk_start: ['Mémoire Quantique', 'Démarrez après Prestige avec +{v1} Auto-Scripts et +{v2} Ventilateurs'],
    perk_heat: ['Chauffe Turbo du Cœur', 'Vitesse de charge Overclock +{v1}%'],
    perk_crit: ['Calibration Critique', 'Chance critique de base +{v1}%, multiplicateur critique +{v2}x'],
    perk_magnet: ['Capture Auto de Paquets', 'Les paquets dorés sont collectés après {v1}s'],
    perk_offline: ['Réacteur Hors-ligne', 'Efficacité des gains hors-ligne : {v1}% (base 50%)'],
    perk_synergy: ['Résonance Architecturale', 'Multiplicateur global supplémentaire +{v1}%']
  },
  kk: {
    perk_start: ['Кванттық жад', 'Престижден кейін +{v1} Авто-скрипт және +{v2} Кулермен бастау'],
    perk_heat: ['Ядроны турбо-қыздыру', 'Үдету (Overclock) шкаласының толу жылдамдығы +{v1}%'],
    perk_crit: ['Криттерді калибрлеу', 'Базалық крит мүмкіндігі +{v1}%, крит көбейткіші +{v2}x'],
    perk_magnet: ['Пакеттерді авто-ұстау', 'Алтын пакеттер {v1} сек кейін өздігінен жиналады'],
    perk_offline: ['Офлайн-реактор', 'Офлайн-табыс тиімділігі: {v1}% (база 50%)'],
    perk_synergy: ['Архитектуралық резонанс', 'Барлық табысқа қосымша көбейткіш +{v1}%']
  }
};

function getPerkLevel(id) {
  if (!state.prestigePerks) return 0;
  const val = state.prestigePerks[id];
  if (val === true) return 1;
  return Number(val) || 0;
}

function hasPerk(id) {
  return getPerkLevel(id) > 0;
}

function getPerkCost(perk) {
  const lvl = getPerkLevel(perk.id);
  return Math.floor(perk.baseCost * Math.pow(perk.costMult, lvl));
}

function getPerkName(perk) {
  const pack = PERKS_I18N[currentLang] || PERKS_I18N.ru;
  return pack[perk.id] ? pack[perk.id][0] : perk.id;
}

function getPerkDesc(perk) {
  const pack = PERKS_I18N[currentLang] || PERKS_I18N.ru;
  const tpl = pack[perk.id] ? pack[perk.id][1] : '';
  const lvl = getPerkLevel(perk.id);
  const nextLvl = Math.min(perk.maxLevel, lvl + 1);

  if (perk.id === 'perk_start') return tpl.replace('{v1}', nextLvl * 10).replace('{v2}', nextLvl * 5);
  if (perk.id === 'perk_crit') return tpl.replace('{v1}', nextLvl * 2).replace('{v2}', nextLvl * 2);
  if (perk.id === 'perk_magnet') return tpl.replace('{v1}', Math.max(1.5, 6.5 - nextLvl * 0.9).toFixed(1));
  if (perk.id === 'perk_offline') return tpl.replace('{v1}', 50 + nextLvl * 10);
  return tpl.replace('{v1}', nextLvl * perk.valPerLvl);
}

function buyPrestigePerk(id) {
  const perk = PRESTIGE_PERKS.find(p => p.id === id);
  if (!perk) return;
  const lvl = getPerkLevel(id);
  const cost = getPerkCost(perk);
  if (lvl >= perk.maxLevel || (state.neuroChips || 0) < cost) return;

  state.neuroChips -= cost;
  if (!state.prestigePerks) state.prestigePerks = {};
  state.prestigePerks[id] = lvl + 1;

  if (id === 'perk_crit') {
    state.critChance = Math.min(0.85, state.critChance + 0.02);
    state.critMult += 2;
  }

  sfx.playBuy();
  saveGame();
  renderEvolutionTab();
  updateUI();
}

const QUEST_TEMPLATES = new Array(
  { type: 'clicks', base: 60, scale: 1.4, rewardType: 'flops', rewardMult: 120 },
  { type: 'buildings', base: 10, scale: 1.35, rewardType: 'boost', rewardSec: 60 },
  { type: 'overclock', base: 1, scale: 1.3, rewardType: 'chips', rewardVal: 1 }
);

const QUEST_I18N = {
  ru: { clicks: 'Сделать {t} кликов по Ядру', buildings: 'Купить {t} любых зданий', overclock: 'Активировать Разгон {t} раз(а)' },
  en: { clicks: 'Tap the Core {t} times', buildings: 'Buy {t} buildings', overclock: 'Trigger Overclock {t} time(s)' },
  de: { clicks: 'Klicke {t}-mal auf den Kern', buildings: 'Kaufe {t} Gebäude', overclock: 'Aktiviere Overclock {t}-mal' },
  es: { clicks: 'Toca el Núcleo {t} veces', buildings: 'Compra {t} edificios', overclock: 'Activa Overclock {t} vez/veces' },
  fr: { clicks: 'Cliquez {t} fois sur le Cœur', buildings: 'Achetez {t} bâtiments', overclock: 'Activez l’Overclock {t} fois' },
  kk: { clicks: 'Ядроны {t} рет басыңыз', buildings: 'Кез келген {t} ғимарат сатып алыңыз', overclock: 'Үдетуді (Overclock) {t} рет іске қосыңыз' }
};

function getQuestTitle(q) {
  const pack = QUEST_I18N[currentLang] || QUEST_I18N.ru;
  const tpl = pack[q.type] || QUEST_I18N.ru[q.type] || '';
  return tpl.replace('{t}', q.target);
}

function ensureActiveQuest() {
  if (!state.quest || typeof state.quest.target !== 'number') {
    generateNextQuest(0);
  }
}

function generateNextQuest(step) {
  const tpl = QUEST_TEMPLATES[step % QUEST_TEMPLATES.length];
  const cycle = Math.floor(step / QUEST_TEMPLATES.length);
  const target = Math.max(1, Math.round(tpl.base * Math.pow(tpl.scale, cycle)));

  state.quest = {
    step,
    type: tpl.type,
    target,
    progress: 0,
    rewardType: tpl.rewardType,
    rewardMult: tpl.rewardMult || 0,
    rewardSec: tpl.rewardSec || 0,
    rewardVal: tpl.rewardVal || 0
  };
}

function advanceQuest(type, amount = 1) {
  ensureActiveQuest();
  if (state.quest.type === type && state.quest.progress < state.quest.target) {
    state.quest.progress = Math.min(state.quest.target, state.quest.progress + amount);
    if (document.getElementById('tab-achievements')?.classList.contains('active')) {
      renderAchievementsTab();
    }
  }
}

function claimQuestReward() {
  ensureActiveQuest();
  const q = state.quest;
  if (q.progress < q.target) return;

  if (q.rewardType === 'flops') {
    const gain = Math.max(getClickPower() * 40, getCps() * q.rewardMult);
    state.score += gain;
    state.totalScore += gain;
  } else if (q.rewardType === 'boost') {
    adBoostEndTime = Math.max(Date.now(), adBoostEndTime) + q.rewardSec * 1000;
  } else if (q.rewardType === 'chips') {
    state.neuroChips = (state.neuroChips || 0) + q.rewardVal;
  }

  sfx.playBuy();
  generateNextQuest(q.step + 1);
  saveGame();
  renderAchievementsTab();
  updateUI();
}
