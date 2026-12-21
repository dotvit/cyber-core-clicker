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
      tierIdx: idx,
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

const SYS_UPG_I18N = {
  en: {
    clk_1: ['Mechanical Switches', 'Click +2% of CPS, base click x2'],
    clk_2: ['Mouse Macros', 'Click +3% of CPS, base click x2'],
    clk_3: ['Neural Interface', 'Click +4% of CPS, base click x3'],
    clk_4: ['Direct Mindstream', 'Click +5% of CPS, base click x4'],
    clk_5: ['Fiber Response', 'Click +6% of CPS, base click x5'],
    clk_6: ['Core Sync', 'Click +7% of CPS, base click x8'],
    crit_1: ['Data Bus Overclock', 'Crit chance +5%, crit power x6'],
    crit_2: ['Liquid Metal', 'Overclock gives x7 income instead of x5'],
    syn_1: ['Cluster Synergy v1', '+0.1% income to ALL buildings per owned building'],
    glob_1: ['Core Optimization v2.0', 'All income (CPS & click) x1.5'],
    crit_3: ['Predictive Cache', 'Crit chance +7%, crit power x10'],
    syn_2: ['Neural Load Balancing', '+0.2% income to ALL buildings per owned building'],
    glob_2: ['Neural Net Architecture', 'All income (CPS & click) x2'],
    crit_4: ['Cryogenic Cooling', 'Overclock gives x10 income'],
    glob_3: ['Quantum Supremacy', 'All income (CPS & click) x2.5'],
    crit_5: ['Absolute AI Precision', 'Crit chance +10%, crit power x18'],
    syn_3: ['Unified Data Bus', '+0.3% income to ALL buildings per owned building'],
    glob_4: ['Dark Energy Synthesis', 'All income (CPS & click) x3'],
    syn_4: ['Superintelligent Architecture', '+0.4% income to ALL buildings per owned building'],
    glob_5: ['Infinity Protocol', 'All income (CPS & click) x5']
  }
};
SYS_UPG_I18N.de = {
  clk_1: ['Mechanische Schalter', 'Klick +2% von CPS, Basisklick x2'],
  clk_2: ['Maus-Makros', 'Klick +3% von CPS, Basisklick x2'],
  clk_3: ['Neurales Interface', 'Klick +4% von CPS, Basisklick x3'],
  clk_4: ['Direkter Gedankenstrom', 'Klick +5% von CPS, Basisklick x4'],
  clk_5: ['Glasfaser-Reaktion', 'Klick +6% von CPS, Basisklick x5'],
  clk_6: ['Kern-Synchronisation', 'Klick +7% von CPS, Basisklick x8'],
  crit_1: ['Datenbus-Übertaktung', 'Krit-Chance +5%, Krit-Kraft x6'],
  crit_2: ['Flüssigmetall', 'Overclock gibt x7 Einkommen statt x5'],
  syn_1: ['Cluster-Synergie v1', '+0.1% Einkommen für ALLE Gebäude pro Gebäude'],
  glob_1: ['Kern-Optimierung v2.0', 'Gesamteinkommen (CPS & Klick) x1.5'],
  crit_3: ['Prädiktiver Cache', 'Krit-Chance +7%, Krit-Kraft x10'],
  syn_2: ['Neurale Lastverteilung', '+0.2% Einkommen für ALLE Gebäude pro Gebäude'],
  glob_2: ['Neuronale Architektur', 'Gesamteinkommen (CPS & Klick) x2'],
  crit_4: ['Kryogene Kühlung', 'Overclock gibt x10 Einkommen'],
  glob_3: ['Quantenüberlegenheit', 'Gesamteinkommen (CPS & Klick) x2.5'],
  crit_5: ['Absolute KI-Präzision', 'Krit-Chance +10%, Krit-Kraft x18'],
  syn_3: ['Einheitlicher Datenbus', '+0.3% Einkommen für ALLE Gebäude pro Gebäude'],
  glob_4: ['Dunkle-Energie-Synthese', 'Gesamteinkommen (CPS & Klick) x3'],
  syn_4: ['Superintelligente Architektur', '+0.4% Einkommen für ALLE Gebäude pro Gebäude'],
  glob_5: ['Unendlichkeits-Protokoll', 'Gesamteinkommen (CPS & Klick) x5']
};

SYS_UPG_I18N.es = {
  clk_1: ['Interruptores Mecánicos', 'Clic +2% de CPS, clic base x2'],
  clk_2: ['Macros de Ratón', 'Clic +3% de CPS, clic base x2'],
  clk_3: ['Interfaz Neuronal', 'Clic +4% de CPS, clic base x3'],
  clk_4: ['Flujo Mental Directo', 'Clic +5% de CPS, clic base x4'],
  clk_5: ['Respuesta Óptica', 'Clic +6% de CPS, clic base x5'],
  clk_6: ['Sincronización del Núcleo', 'Clic +7% de CPS, clic base x8'],
  crit_1: ['Overclock de Bus', 'Prob. crítica +5%, poder crítico x6'],
  crit_2: ['Metal Líquido', 'Overclock da x7 ingresos en vez de x5'],
  syn_1: ['Sinergia de Clúster v1', '+0.1% ingresos a TODOS los edificios por edificio'],
  glob_1: ['Optimización de Núcleo v2.0', 'Todos los ingresos (CPS y clic) x1.5'],
  crit_3: ['Caché Predictiva', 'Prob. crítica +7%, poder crítico x10'],
  syn_2: ['Balanceo Neuronal', '+0.2% ingresos a TODOS los edificios por edificio'],
  glob_2: ['Arquitectura Neuronal', 'Todos los ingresos (CPS y clic) x2'],
  crit_4: ['Refrigeración Criogénica', 'Overclock da x10 ingresos'],
  glob_3: ['Supremacía Cuántica', 'Todos los ingresos (CPS y clic) x2.5'],
  crit_5: ['Precisión IA Absoluta', 'Prob. crítica +10%, poder crítico x18'],
  syn_3: ['Bus de Datos Unificado', '+0.3% ingresos a TODOS los edificios por edificio'],
  glob_4: ['Síntesis de Energía Oscura', 'Todos los ingresos (CPS y clic) x3'],
  syn_4: ['Arquitectura Superinteligente', '+0.4% ingresos a TODOS los edificios por edificio'],
  glob_5: ['Protocolo Infinito', 'Todos los ingresos (CPS y clic) x5']
};

SYS_UPG_I18N.fr = {
  clk_1: ['Switchs Mécaniques', 'Clic +2% du CPS, clic de base x2'],
  clk_2: ['Macros Souris', 'Clic +3% du CPS, clic de base x2'],
  clk_3: ['Interface Neuronale', 'Clic +4% du CPS, clic de base x3'],
  clk_4: ['Flux Mental Direct', 'Clic +5% du CPS, clic de base x4'],
  clk_5: ['Réponse Fibre Optique', 'Clic +6% du CPS, clic de base x5'],
  clk_6: ['Synchro du Cœur', 'Clic +7% du CPS, clic de base x8'],
  crit_1: ['Overclock du Bus', 'Chance critique +5%, puissance critique x6'],
  crit_2: ['Métal Liquide', 'Overclock donne x7 revenus au lieu de x5'],
  syn_1: ['Synergie Cluster v1', '+0.1% revenus à TOUS les bâtiments par bâtiment'],
  glob_1: ['Optimisation Cœur v2.0', 'Tous les revenus (CPS & clic) x1.5'],
  crit_3: ['Cache Prédictif', 'Chance critique +7%, puissance critique x10'],
  syn_2: ['Équilibrage Neuronal', '+0.2% revenus à TOUS les bâtiments par bâtiment'],
  glob_2: ['Architecture Neuronale', 'Tous les revenus (CPS & clic) x2'],
  crit_4: ['Refroidissement Cryo', 'Overclock donne x10 revenus'],
  glob_3: ['Suprématie Quantique', 'Tous les revenus (CPS & clic) x2.5'],
  crit_5: ['Précision IA Absolue', 'Chance critique +10%, puissance critique x18'],
  syn_3: ['Bus de Données Unifié', '+0.3% revenus à TOUS les bâtiments par bâtiment'],
  glob_4: ['Synthèse Énergie Noire', 'Tous les revenus (CPS & clic) x3'],
  syn_4: ['Architecture Superintelligente', '+0.4% revenus à TOUS les bâtiments par bâtiment'],
  glob_5: ['Protocole Infini', 'Tous les revenus (CPS & clic) x5']
};
SYS_UPG_I18N.kk = {
  clk_1: ['Механикалық қосқыштар', 'Басу +2% CPS-тен, базалық басу x2'],
  clk_2: ['Тінтуір макростары', 'Басу +3% CPS-тен, базалық басу x2'],
  clk_3: ['Нейро-интерфейс', 'Басу +4% CPS-тен, базалық басу x3'],
  clk_4: ['Тікелей сана ағыны', 'Басу +5% CPS-тен, базалық басу x4'],
  clk_5: ['Оптикалық жауап', 'Басу +6% CPS-тен, базалық басу x5'],
  clk_6: ['Ядро синхронизациясы', 'Басу +7% CPS-тен, базалық басу x8'],
  crit_1: ['Деректер шинасын үдету', 'Крит мүмкіндігі +5%, крит күші x6'],
  crit_2: ['Сұйық металл', 'Үдету x5 орнына x7 табыс береді'],
  syn_1: ['Кластерлік синергия v1', 'Әрбір ғимарат үшін БАРЛЫҚ ғимаратқа +0.1%'],
  glob_1: ['Ядроны оңтайландыру v2.0', 'Барлық табыс (CPS және басу) x1.5'],
  crit_3: ['Болжамды кэш', 'Крит мүмкіндігі +7%, крит күші x10'],
  syn_2: ['Жүктемені нейро-теңестіру', 'Әрбір ғимарат үшін БАРЛЫҚ ғимаратқа +0.2%'],
  glob_2: ['Нейро-желі архитектурасы', 'Барлық табыс (CPS және басу) x2'],
  crit_4: ['Криогенді салқындату', 'Үдету x10 табыс береді'],
  glob_3: ['Кванттық басымдық', 'Барлық табыс (CPS және басу) x2.5'],
  crit_5: ['ЖИ абсолютті дәлдігі', 'Крит мүмкіндігі +10%, крит күші x18'],
  syn_3: ['Бірыңғай деректер шинасы', 'Әрбір ғимарат үшін БАРЛЫҚ ғимаратқа +0.3%'],
  glob_4: ['Қараңғы энергия синтезі', 'Барлық табыс (CPS және басу) x3'],
  syn_4: ['Аса ақылды архитектура', 'Әрбір ғимарат үшін БАРЛЫҚ ғимаратқа +0.4%'],
  glob_5: ['Шексіздік хаттамасы', 'Барлық табыс (CPS және басу) x5']
};

const TIER_NAMES_I18N = {
  en: new Array('Firmware', 'Turbo Module', 'Neuro Optimization', 'Quantum Boost', 'Absolute'),
  de: new Array('Firmware', 'Turbo-Modul', 'Neuro-Optimierung', 'Quanten-Boost', 'Absolut'),
  es: new Array('Firmware', 'Módulo Turbo', 'Neuro-optimización', 'Impulso Cuántico', 'Absoluto'),
  fr: new Array('Firmware', 'Module Turbo', 'Neuro-optimisation', 'Boost Quantique', 'Absolu'),
  kk: new Array('Бағдарлама', 'Турбо-модуль', 'Нейро-оңтайландыру', 'Кванттық буст', 'Абсолют')
};

const BLD_EFF_I18N = {
  en: '«{b}» efficiency x2',
  de: 'Effizienz von «{b}» x2',
  es: 'Eficiencia de «{b}» x2',
  fr: 'Efficacité de «{b}» x2',
  kk: '«{b}» тиімділігі x2'
};

function getUpgradeText(u) {
  if (currentLang === 'ru') return { name: u.name, desc: u.desc };

  if (u.type === 'building') {
    const bObj = BUILDINGS_CONFIG.find(item => item.id === u.targetId);
    const bName = bObj ? getBuildingName(bObj) : u.targetId;
    const tiers = TIER_NAMES_I18N[currentLang] || TIER_NAMES;
    const tName = tiers[u.tierIdx] || TIER_NAMES[u.tierIdx];
    const effTpl = BLD_EFF_I18N[currentLang] || '«{b}» x2';
    return {
      name: `${tName}: ${bName}`,
      desc: effTpl.replace('{b}', bName)
    };
  }

  const pack = SYS_UPG_I18N[currentLang];
  if (pack && pack[u.id]) {
    return { name: pack[u.id][0], desc: pack[u.id][1] };
  }
  return { name: u.name, desc: u.desc };
}
