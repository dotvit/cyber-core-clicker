// === МАГАЗИН НЕЙРО-ЧИПОВ (ПЕРКИ ПРЕСТИЖА) ===
const PRESTIGE_PERKS = [
  { id: 'perk_start', name: 'Квантовая память', desc: 'Старт после Престижа сразу с 15 Авто-скриптами и 5 Кулерами', cost: 2 },
  { id: 'perk_heat', name: 'Турбо-нагрев', desc: 'Шкала Разгона заполняется на 35% быстрее', cost: 4 },
  { id: 'perk_magnet', name: 'Авто-сборщик пакетов', desc: 'Золотые пакеты собираются сами, если не нажаты за 4 сек', cost: 7 },
  { id: 'perk_offline', name: 'Офлайн-реактор 100%', desc: 'Офлайн-доход увеличивается с 50% до 100%', cost: 12 },
  { id: 'perk_crit', name: 'Абсолютный крит', desc: 'Базовый шанс крита +10%, множитель крита +4', cost: 20 }
];

function hasPerk(id) {
  return !!(state.prestigePerks && state.prestigePerks[id]);
}

function buyPrestigePerk(id) {
  const perk = PRESTIGE_PERKS.find(p => p.id === id);
  if (!perk || hasPerk(id) || (state.neuroChips || 0) < perk.cost) return;

  state.neuroChips -= perk.cost;
  if (!state.prestigePerks) state.prestigePerks = {};
  state.prestigePerks[id] = true;

  if (id === 'perk_crit') {
    state.critChance = Math.min(0.85, state.critChance + 0.10);
    state.critMult += 4;
  }

  sfx.playBuy();
  saveGame();
  renderEvolutionTab();
  updateUI();
}

// === КОНТРАКТЫ ИИ (БЕСКОНЕЧНЫЕ ЗАДАНИЯ) ===
const QUEST_TEMPLATES = [
  { type: 'clicks', title: 'Сделать {t} кликов по Ядру', base: 60, scale: 1.4, rewardType: 'flops', rewardMult: 120 },
  { type: 'buildings', title: 'Купить {t} любых зданий', base: 10, scale: 1.35, rewardType: 'boost', rewardSec: 60 },
  { type: 'overclock', title: 'Активировать Разгон {t} раз(а)', base: 1, scale: 1.3, rewardType: 'chips', rewardVal: 1 }
];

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
