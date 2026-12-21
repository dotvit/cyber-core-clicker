// === МНОГОУРОВНЕВЫЙ МАГАЗИН НЕЙРО-ЧИПОВ ===
const PRESTIGE_PERKS = new Array(
  {
    id: 'perk_start',
    name: 'Квантовая память',
    desc: 'Старт после Престижа с +{val} Авто-скриптами и +{val2} Кулерами',
    baseCost: 2,
    costMult: 2.2,
    maxLevel: 15,
    valPerLvl: 10
  },
  {
    id: 'perk_heat',
    name: 'Турбо-нагрев Ядра',
    desc: 'Скорость заполнения шкалы Разгона +{val}%',
    baseCost: 3,
    costMult: 2.4,
    maxLevel: 10,
    valPerLvl: 15
  },
  {
    id: 'perk_crit',
    name: 'Калибровка критов',
    desc: 'Базовый шанс крита +{val}%, множитель крита +{val2}x',
    baseCost: 4,
    costMult: 2.5,
    maxLevel: 12,
    valPerLvl: 2
  },
  {
    id: 'perk_magnet',
    name: 'Авто-перехват пакетов',
    desc: 'Золотые пакеты собираются сами через {val} сек (если не нажаты)',
    baseCost: 6,
    costMult: 3.0,
    maxLevel: 5,
    valPerLvl: 1
  },
  {
    id: 'perk_offline',
    name: 'Офлайн-реактор',
    desc: 'Эффективность офлайн-дохода: {val}% (база 50%)',
    baseCost: 5,
    costMult: 2.6,
    maxLevel: 10,
    valPerLvl: 10
  },
  {
    id: 'perk_synergy',
    name: 'Архитектурный резонанс',
    desc: 'Дополнительный множитель ко всему доходу +{val}%',
    baseCost: 8,
    costMult: 2.8,
    maxLevel: 25,
    valPerLvl: 25
  }
);

function getPerkLevel(id) {
  if (!state.prestigePerks) return 0;
  const val = state.prestigePerks[id];
  if (val === true) return 1; // Совместимость со старыми сохранениями
  return Number(val) || 0;
}

function hasPerk(id) {
  return getPerkLevel(id) > 0;
}

function getPerkCost(perk) {
  const lvl = getPerkLevel(perk.id);
  return Math.floor(perk.baseCost * Math.pow(perk.costMult, lvl));
}

function getPerkDesc(perk) {
  const lvl = getPerkLevel(perk.id);
  const nextLvl = Math.min(perk.maxLevel, lvl + 1);
  if (perk.id === 'perk_start') {
    return perk.desc.replace('{val}', nextLvl * 10).replace('{val2}', nextLvl * 5);
  }
  if (perk.id === 'perk_crit') {
    return perk.desc.replace('{val}', nextLvl * 2).replace('{val2}', nextLvl * 2);
  }
  if (perk.id === 'perk_magnet') {
    const sec = Math.max(1.5, 6.5 - nextLvl * 0.9).toFixed(1);
    return perk.desc.replace('{val}', sec);
  }
  if (perk.id === 'perk_offline') {
    return perk.desc.replace('{val}', 50 + nextLvl * 10);
  }
  return perk.desc.replace('{val}', nextLvl * perk.valPerLvl);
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

// === КОНТРАКТЫ ИИ (БЕСКОНЕЧНЫЕ ЗАДАНИЯ) ===
const QUEST_TEMPLATES = new Array(
  { type: 'clicks', title: 'Сделать {t} кликов по Ядру', base: 60, scale: 1.4, rewardType: 'flops', rewardMult: 120 },
  { type: 'buildings', title: 'Купить {t} любых зданий', base: 10, scale: 1.35, rewardType: 'boost', rewardSec: 60 },
  { type: 'overclock', title: 'Активировать Разгон {t} раз(а)', base: 1, scale: 1.3, rewardType: 'chips', rewardVal: 1 }
);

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
    title: tpl.title.replace('{t}', target),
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
