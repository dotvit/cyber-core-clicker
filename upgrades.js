const UPGRADES_CONFIG = new Array();

const CLICK_UPGRADES = new Array(
  { id: 'clk_1', name: 'Механические свитчи', desc: 'Клик +2% от CPS, базовый клик x2', cost: 100, reqScore: 40, type: 'click_cps', val: 0.02, mult: 2 },
  { id: 'clk_2', name: 'Макросы на мышь', desc: 'Клик +3% от CPS, базовый клик x2', cost: 2500, reqScore: 800, type: 'click_cps', val: 0.03, mult: 2 },
  { id: 'clk_3', name: 'Нейро-интерфейс', desc: 'Клик +4% от CPS, базовый клик x3', cost: 85000, reqScore: 25000, type: 'click_cps', val: 0.04, mult: 3 },
  { id: 'clk_4', name: 'Прямой поток сознания', desc: 'Клик +5% от CPS, базовый клик x4', cost: 5e6, reqScore: 1.5e6, type: 'click_cps', val: 0.05, mult: 4 },
  { id: 'clk_5', name: 'Оптоволоконный отклик', desc: 'Клик +6% от CPS, базовый клик x5', cost: 4e8, reqScore: 1e8, type: 'click_cps', val: 0.06, mult: 5 },
  { id: 'clk_6', name: 'Синхронизация ядра', desc: 'Клик +7% от CPS, базовый клик x8', cost: 6e10, reqScore: 1.5e10, type: 'click_cps', val: 0.07, mult: 8 }
);

const SYSTEM_UPGRADES = new Array(
  { id: 'crit_1', name: 'Разгон шины данных', desc: 'Шанс крита +5%, сила крита x6', cost: 1500, reqScore: 500, type: 'crit', chance: 0.05, mult: 6 },
  { id: 'crit_2', name: 'Жидкий металл', desc: 'Разгон даёт x7 дохода вместо x5', cost: 35000, reqScore: 10000, type: 'overclock', val: 7 },
  { id: 'syn_1', name: 'Кластерная синергия v1', desc: '+0.1% к доходу ВСЕХ зданий за каждое купленное здание', cost: 50000, reqScore: 20000, type: 'synergy_all', val: 0.001 },
  { id: 'glob_1', name: 'Оптимизация ядра v2.0', desc: 'Весь доход (CPS и клик) x1.5', cost: 55000, reqScore: 15000, type: 'global', mult: 1.5 },
  { id: 'crit_3', name: 'Предиктивный кэш', desc: 'Шанс крита +7%, сила крита x10', cost: 1.2e6, reqScore: 400000, type: 'crit', chance: 0.07, mult: 10 },
  { id: 'syn_2', name: 'Нейро-балансировка нагрузки', desc: '+0.2% к доходу ВСЕХ зданий за каждое купленное здание', cost: 1.5e7, reqScore: 5e6, type: 'synergy_all', val: 0.002 },
  { id: 'glob_2', name: 'Архитектура Нейро-сети', desc: 'Весь доход (CPS и клик) x2', cost: 2.5e7, reqScore: 8e6, type: 'global', mult: 2 },
  { id: 'crit_4', name: 'Криогенное охлаждение', desc: 'Разгон даёт x10 дохода', cost: 9e7, reqScore: 3e7, type: 'overclock', val: 10 },
  { id: 'glob_3', name: 'Квантовое превосходство', desc: 'Весь доход (CPS и клик) x2.5', cost: 8e9, reqScore: 2e9, type: 'global', mult: 2.5 },
  { id: 'crit_5', name: 'Абсолютная точность ИИ', desc: 'Шанс крита +10%, сила крита x18', cost: 1.5e10, reqScore: 5e9, type: 'crit', chance: 0.10, mult: 18 },
  { id: 'syn_3', name: 'Единая шина данных', desc: '+0.3% к доходу ВСЕХ зданий за каждое купленное здание', cost: 5e10, reqScore: 1.5e10, type: 'synergy_all', val: 0.003 },
  { id: 'glob_4', name: 'Синтез Тёмной энергии', desc: 'Весь доход (CPS и клик) x3', cost: 4e12, reqScore: 1e12, type: 'global', mult: 3 },
  { id: 'syn_4', name: 'Сверхразумная архитектура', desc: '+0.4% к доходу ВСЕХ зданий за каждое купленное здание', cost: 1e15, reqScore: 3e14, type: 'synergy_all', val: 0.004 },
  { id: 'glob_5', name: 'Протокол Бесконечности', desc: 'Весь доход (CPS и клик) x5', cost: 9e15, reqScore: 2e15, type: 'global', mult: 5 }
);

UPGRADES_CONFIG.push(...CLICK_UPGRADES, ...SYSTEM_UPGRADES);

const TIER_NAMES = new Array('Прошивка', 'Турбо-модуль', 'Нейро-оптимизация', 'Квантовый буст', 'Абсолют');
const TIER_LEVELS = new Array(1, 5, 25, 50, 100);
const TIER_COST_MULTS = new Array(10, 50, 500, 10000, 250000);

BUILDINGS_CONFIG.forEach(b => {
  TIER_LEVELS.forEach((reqLevel, idx) => {
    UPGRADES_CONFIG.push({
      id: `bld_${b.id}_${idx}`,
      name: `${TIER_NAMES[idx]}: ${b.name}`,
      desc: `Эффективность «${b.name}» x2`,
      icon: b.icon,
      cost: b.baseCost * TIER_COST_MULTS[idx],
      reqBuilding: b.id,
      reqLevel: reqLevel,
      type: 'building',
      targetId: b.id,
      mult: 2
    });
  });
});

UPGRADES_CONFIG.sort((a, b) => a.cost - b.cost);
