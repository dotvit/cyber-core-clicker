const BUILDINGS_CONFIG = new Array(
  { id: 'cursor', name: 'Авто-скрипт', icon: '🖱️', baseCost: 25, baseCps: 0.3, baseClick: 0.2, growth: 1.15 },
  { id: 'cooler', name: 'Дополнительный кулер', icon: '❄️', baseCost: 180, baseCps: 2.5, baseClick: 1, growth: 1.15 },
  { id: 'gpu', name: 'Игровая видеокарта', icon: '📼', baseCost: 1600, baseCps: 22, baseClick: 0, growth: 1.15 },
  { id: 'rig', name: 'Домашний майнинг-риг', icon: '🖥️', baseCost: 16000, baseCps: 190, baseClick: 15, growth: 1.15 },
  { id: 'server', name: 'Серверная стойка', icon: '🗄️', baseCost: 130000, baseCps: 1400, baseClick: 0, growth: 1.15 },
  { id: 'datacenter', name: 'Аренда стойки в ЦОД', icon: '🏢', baseCost: 1.4e6, baseCps: 7800, baseClick: 120, growth: 1.15 },
  { id: 'ai_node', name: 'Команда разработчиков', icon: '👨‍💻', baseCost: 2e7, baseCps: 44000, baseClick: 0, growth: 1.15 },
  { id: 'quantum', name: 'Собственный мини-ЦОД', icon: '🏭', baseCost: 3.3e8, baseCps: 260000, baseClick: 1500, growth: 1.15 },
  { id: 'supercomp', name: 'Оптоволоконный узел', icon: '🌐', baseCost: 5.1e9, baseCps: 1.6e6, baseClick: 0, growth: 1.15 },
  { id: 'satellite', name: 'Облачная платформа', icon: '☁️', baseCost: 7.5e10, baseCps: 1e7, baseClick: 25000, growth: 1.15 },
  { id: 'moon_base', name: 'R&D Лаборатория ИИ', icon: '🔬', baseCost: 1e12, baseCps: 6.5e7, baseClick: 0, growth: 1.15 },
  { id: 'fusion', name: 'Завод микрочипов', icon: '🔌', baseCost: 1.4e13, baseCps: 4.3e8, baseClick: 450000, growth: 1.15 },
  { id: 'dyson', name: 'Крио-суперкомпьютер', icon: '🧊', baseCost: 1.7e14, baseCps: 2.9e9, baseClick: 0, growth: 1.15 },
  { id: 'blackhole', name: 'Подводный дата-центр', icon: '🌊', baseCost: 2.1e15, baseCps: 2.1e10, baseClick: 8e6, growth: 1.15 },
  { id: 'time_loop', name: 'Автономная нейросеть', icon: '🧠', baseCost: 2.6e16, baseCps: 1.5e11, baseClick: 0, growth: 1.15 },
  { id: 'dark_matter', name: 'Арктический мега-ЦОД', icon: '🏔️', baseCost: 3.1e17, baseCps: 1.1e12, baseClick: 1.5e8, growth: 1.15 },
  { id: 'akashic', name: 'Оптический процессор', icon: '💎', baseCost: 7.1e19, baseCps: 8.3e12, baseClick: 0, growth: 1.15 },
  { id: 'reality_sim', name: 'Квантовый кластер', icon: '⚛️', baseCost: 1.2e22, baseCps: 6.4e13, baseClick: 3e9, growth: 1.15 },
  { id: 'multiverse', name: 'IT-Технопарк (Силиконовый город)', icon: '🏙️', baseCost: 1.9e24, baseCps: 5.1e14, baseClick: 0, growth: 1.15 },
  { id: 'omega_ai', name: 'Глобальный Цифровой Холдинг', icon: '🏛️', baseCost: 5.4e26, baseCps: 4.3e15, baseClick: 8e10, growth: 1.15 }
);

const state = {
  score: 0,
  totalScore: 0,
  totalClicks: 0,
  overclockCount: 0,
  packetsCaught: 0,
  neuroChips: 0,
  totalEarnedChips: 0,
  baseClickPower: 1,
  critChance: 0.08,
  critMult: 4,
  overclockMult: 5,
  buyMult: 1,
  soundEnabled: true,
  vibroEnabled: localStorage.getItem('cyber_core_vibro') !== 'false',
  heat: 0,
  isOverclocked: false,
  buildings: {},
  purchasedUpgrades: {},
  unlockedAchievements: {},
  prestigePerks: {},
  quest: null
};

BUILDINGS_CONFIG.forEach(b => { state.buildings[b.id] = 0; });

const SUFFIXES = new Array(
  '', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc',
  'Ud', 'Dd', 'Td', 'Qad', 'Qid', 'Sxd', 'Spd', 'Ocd', 'Nod', 'Vg',
  'Uvg', 'Dvg', 'Tvg', 'Qavg', 'Qivg', 'Sxvg', 'Spvg', 'Ocvg', 'Novg', 'Tg'
);

function formatNum(num) {
  if (!isFinite(num)) return '∞';
  if (num < 1000) return Math.floor(num).toString();
  const tier = Math.floor(Math.log10(num) / 3);
  if (tier >= SUFFIXES.length) return num.toExponential(2).replace('+', '');
  const scaled = num / Math.pow(10, tier * 3);
  return scaled.toFixed(scaled < 10 ? 2 : 1) + SUFFIXES[tier];
}

function getBuildingMult(buildingId) {
  const owned = state.buildings[buildingId] || 0;
  let mult = Math.pow(2, Math.floor(owned / 25));

  for (const u of UPGRADES_CONFIG) {
    if (state.purchasedUpgrades[u.id] && u.type === 'building' && u.targetId === buildingId) {
      mult *= u.mult;
    }
    if (state.purchasedUpgrades[u.id] && u.type === 'synergy_all') {
      const totalBld = typeof getTotalBuildings === 'function' ? getTotalBuildings() : 0;
      mult *= (1 + totalBld * u.val);
    }
  }
  return mult;
}

function getGlobalMult() {
  let mult = state.isOverclocked ? state.overclockMult : 1;
  if (typeof adBoostEndTime !== 'undefined' && Date.now() < adBoostEndTime) mult *= 2;

  const chipsBonus = 1 + ((state.neuroChips || 0) * 0.1);
  mult *= chipsBonus;

  const synLvl = typeof getPerkLevel === 'function' ? getPerkLevel('perk_synergy') : 0;
  if (synLvl > 0) mult *= (1 + synLvl * 0.25);

  const achCount = typeof getUnlockedAchievementsCount === 'function' ? getUnlockedAchievementsCount() : 0;
  mult *= (1 + achCount * 0.02);

  for (const u of UPGRADES_CONFIG) {
    if (state.purchasedUpgrades[u.id] && u.type === 'global') mult *= u.mult;
  }
  return mult;
}

function getCps() {
  let total = 0;
  for (const b of BUILDINGS_CONFIG) {
    const count = state.buildings[b.id];
    if (count > 0) total += b.baseCps * count * getBuildingMult(b.id);
  }
  return total * getGlobalMult();
}

function getClickPower() {
  let baseMult = 1;
  let cpsBonusPct = 0.03;
  for (const u of UPGRADES_CONFIG) {
    if (state.purchasedUpgrades[u.id] && u.type === 'click_cps') {
      baseMult *= u.mult;
      cpsBonusPct += u.val;
    }
  }
  let power = state.baseClickPower * baseMult;
  for (const b of BUILDINGS_CONFIG) {
    const count = state.buildings[b.id];
    if (count > 0 && b.baseClick > 0) power += b.baseClick * count * getBuildingMult(b.id);
  }
  let totalClick = (power * getGlobalMult()) + (getCps() * cpsBonusPct);

  if (typeof superClickEndTime !== 'undefined' && Date.now() < superClickEndTime) {
    totalClick *= 50;
  }
  return totalClick;
}

function getBulkCost(building, amount) {
  const firstPrice = building.baseCost * Math.pow(building.growth, state.buildings[building.id]);
  if (amount === 1) return firstPrice;
  return firstPrice * (Math.pow(building.growth, amount) - 1) / (building.growth - 1);
}

function getMaxAffordable(building) {
  const owned = state.buildings[building.id] || 0;
  const r = building.growth;
  const firstPrice = building.baseCost * Math.pow(r, owned);

  if (state.score < firstPrice) {
    return { count: 1, cost: firstPrice, singleCost: firstPrice };
  }

  let count = Math.floor(Math.log(1 + (state.score * (r - 1)) / firstPrice) / Math.log(r));
  count = Math.max(1, count);

  while (count > 1 && getBulkCost(building, count) > state.score) {
    count--;
  }
  while (getBulkCost(building, count + 1) <= state.score) {
    count++;
  }

  return { count, cost: getBulkCost(building, count), singleCost: firstPrice };
}
