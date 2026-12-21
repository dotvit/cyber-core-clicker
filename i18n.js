const SUPPORTED_LANGS = new Array('ru', 'en', 'de', 'es', 'fr', 'kk');

function detectInitialLang() {
  const saved = localStorage.getItem('cyber_core_lang');
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  const nav = (navigator.language || 'ru').toLowerCase().slice(0, 2);
  return SUPPORTED_LANGS.includes(nav) ? nav : 'ru';
}

let currentLang = detectInitialLang();

const DICT = {
  ru: {
    flops: 'ВЫЧИСЛЕНИЯ (FLOPS)', perSec: 'В сек:', click: 'Клик:', boostBtn: '🎬 x2 (2м)',
    tempCore: 'ТЕМПЕРАТУРА ЯДРА', overclockActive: '🔥 РЕЖИМ РАЗГОНА (OVERCLOCK)', income: 'ДОХОД',
    tabBuildings: 'Здания', tabUpgrades: 'Технологии', tabEvolution: 'Эволюция', tabAchievements: 'Ачивки',
    buy: 'Купить:', study: 'Изучить', buyAll: '⚡ Изучить все доступные',
    unknownTech: 'Неизвестная технология', needMoreFlops: 'Накопите больше FLOPS для анализа',
    noUpgrades: 'Покупайте больше зданий, чтобы открыть новые технологии!',
    lbTitle: '🏆 Таблица лидеров', close: 'Закрыть',
    offlineTitle: 'Серверы работали без вас!', offlineDesc: 'Пока вас не было, нейросеть накопила:',
    claimAd: '🎬 Забрать x2 за рекламу', claimNormal: 'Забрать обычно',
    achUnlocked: 'ДОСТИЖЕНИЕ ОТКРЫТО (+2%)',
    curEra: 'Текущая эпоха:', nextEra: 'Следующая эпоха', need: 'нужно', maxEra: 'Достигнута максимальная форма ИИ!',
    prestigeTitle: '🧬 Престиж (Перезагрузка Ядра)', freeChips: 'Свободные Нейро-чипы:',
    allIncome: 'ко всему доходу', onReset: 'При сбросе вы получите:', chipsWord: 'чипов', from10B: '(нужно от 10B FLOPS)',
    resetBtn: 'Сбросить прогресс и забрать', shopTitle: '🛒 Магазин Нейро-чипов (Улучшения навсегда)',
    lvl: 'Ур.', maxReached: 'Максимальный уровень достигнут ✅',
    contract: '📋 Контракт ИИ', reward: 'Награда:', claimReward: '🎁 Забрать награду!', inProgress: 'В процессе...',
    achievements: 'Достижения:', bonus: 'Бонус:', secretAch: 'Секретное достижение', pcs: 'шт', sec: 'сек',
    achRule: 'Каждое открытое достижение навсегда увеличивает весь ваш доход на +2%!',
    hardResetBtn: '🗑️ Сбросить весь прогресс',
    hardResetConfirm1: 'Вы уверены? Весь прогресс, здания и Нейро-чипы будут удалены навсегда!',
    hardResetConfirm2: 'Последнее предупреждение! Начать игру с самого начала?'
  },
  en: {
    flops: 'COMPUTATIONS (FLOPS)', perSec: 'Per sec:', click: 'Click:', boostBtn: '🎬 x2 (2m)',
    tempCore: 'CORE TEMPERATURE', overclockActive: '🔥 OVERCLOCK MODE', income: 'INCOME',
    tabBuildings: 'Buildings', tabUpgrades: 'Tech', tabEvolution: 'Evolution', tabAchievements: 'Awards',
    buy: 'Buy:', study: 'Research', buyAll: '⚡ Research All Affordable',
    unknownTech: 'Unknown technology', needMoreFlops: 'Collect more FLOPS to analyze',
    noUpgrades: 'Buy more buildings to unlock new technologies!',
    lbTitle: '🏆 Leaderboard', close: 'Close',
    offlineTitle: 'Servers worked while you were away!', offlineDesc: 'While you were offline, the AI generated:',
    claimAd: '🎬 Claim x2 with Ad', claimNormal: 'Claim Normal',
    achUnlocked: 'ACHIEVEMENT UNLOCKED (+2%)',
    curEra: 'Current Era:', nextEra: 'Next Era', need: 'requires', maxEra: 'Maximum AI form reached!',
    prestigeTitle: '🧬 Prestige (Core Reboot)', freeChips: 'Available Neuro-Chips:',
    allIncome: 'to all income', onReset: 'On reset you will get:', chipsWord: 'chips', from10B: '(requires 10B FLOPS)',
    resetBtn: 'Reset progress & claim', shopTitle: '🛒 Neuro-Chip Shop (Permanent Upgrades)',
    lvl: 'Lvl', maxReached: 'Maximum level reached ✅',
    contract: '📋 AI Contract', reward: 'Reward:', claimReward: '🎁 Claim Reward!', inProgress: 'In progress...',
    achievements: 'Achievements:', bonus: 'Bonus:', secretAch: 'Secret Achievement', pcs: 'pcs', sec: 's',
    achRule: 'Each unlocked achievement permanently boosts all your income by +2%!',
    hardResetBtn: '🗑️ Reset All Progress',
    hardResetConfirm1: 'Are you sure? All progress, buildings and Neuro-Chips will be lost forever!',
    hardResetConfirm2: 'Final warning! Start the game from scratch?'
  }
};
DICT.de = {
  flops: 'BERECHNUNGEN (FLOPS)', perSec: 'Pro Sek:', click: 'Klick:', boostBtn: '🎬 x2 (2m)',
  tempCore: 'KERNTEMPERATUR', overclockActive: '🔥 ÜBERTAKTUNG (OVERCLOCK)', income: 'EINKOMMEN',
  tabBuildings: 'Gebäude', tabUpgrades: 'Technik', tabEvolution: 'Evolution', tabAchievements: 'Erfolge',
  buy: 'Kaufen:', study: 'Forschen', buyAll: '⚡ Alle verfügbaren erforschen',
  unknownTech: 'Unbekannte Technologie', needMoreFlops: 'Sammle mehr FLOPS zur Analyse',
  noUpgrades: 'Kaufe mehr Gebäude, um neue Technologien freizuschalten!',
  lbTitle: '🏆 Bestenliste', close: 'Schließen',
  offlineTitle: 'Server liefen ohne dich weiter!', offlineDesc: 'Während deiner Abwesenheit erzeugte die KI:',
  claimAd: '🎬 x2 mit Werbung holen', claimNormal: 'Normal abholen',
  achUnlocked: 'ERFOLG FREIGESCHALTET (+2%)',
  curEra: 'Aktuelle Ära:', nextEra: 'Nächste Ära', need: 'benötigt', maxEra: 'Maximale KI-Form erreicht!',
  prestigeTitle: '🧬 Prestige (Kern-Neustart)', freeChips: 'Freie Neuro-Chips:',
  allIncome: 'auf alle Einnahmen', onReset: 'Beim Neustart erhältst du:', chipsWord: 'Chips', from10B: '(ab 10B FLOPS)',
  resetBtn: 'Fortschritt zurücksetzen & holen', shopTitle: '🛒 Neuro-Chip-Shop (Dauerhafte Upgrades)',
  lvl: 'St.', maxReached: 'Maximale Stufe erreicht ✅',
  contract: '📋 KI-Auftrag', reward: 'Belohnung:', claimReward: '🎁 Belohnung abholen!', inProgress: 'Läuft...',
  achievements: 'Erfolge:', bonus: 'Bonus:', secretAch: 'Geheimer Erfolg', pcs: 'Stk.', sec: 's',
  achRule: 'Jeder freigeschaltete Erfolg erhöht dein Gesamteinkommen dauerhaft um +2%!',
  hardResetBtn: '🗑️ Gesamten Fortschritt zurücksetzen',
  hardResetConfirm1: 'Bist du sicher? Aller Fortschritt, Gebäude und Neuro-Chips gehen verloren!',
  hardResetConfirm2: 'Letzte Warnung! Spiel komplett von vorne beginnen?'
};

DICT.es = {
  flops: 'CÁLCULOS (FLOPS)', perSec: 'Por seg:', click: 'Clic:', boostBtn: '🎬 x2 (2m)',
  tempCore: 'TEMPERATURA DEL NÚCLEO', overclockActive: '🔥 MODO OVERCLOCK', income: 'INGRESOS',
  tabBuildings: 'Edificios', tabUpgrades: 'Tecnología', tabEvolution: 'Evolución', tabAchievements: 'Logros',
  buy: 'Comprar:', study: 'Investigar', buyAll: '⚡ Investigar todo lo disponible',
  unknownTech: 'Tecnología desconocida', needMoreFlops: 'Reúne más FLOPS para analizar',
  noUpgrades: '¡Compra más edificios para desbloquear tecnologías!',
  lbTitle: '🏆 Clasificación', close: 'Cerrar',
  offlineTitle: '¡Los servidores trabajaron sin ti!', offlineDesc: 'Mientras no estabas, la IA generó:',
  claimAd: '🎬 Reclamar x2 con anuncio', claimNormal: 'Reclamar normal',
  achUnlocked: 'LOGRO DESBLOQUEADO (+2%)',
  curEra: 'Era actual:', nextEra: 'Siguiente era', need: 'requiere', maxEra: '¡Forma máxima de IA alcanzada!',
  prestigeTitle: '🧬 Prestigio (Reinicio del Núcleo)', freeChips: 'Neuro-chips libres:',
  allIncome: 'a todos los ingresos', onReset: 'Al reiniciar obtendrás:', chipsWord: 'chips', from10B: '(desde 10B FLOPS)',
  resetBtn: 'Reiniciar progreso y obtener', shopTitle: '🛒 Tienda de Neuro-chips (Permanente)',
  lvl: 'Niv.', maxReached: 'Nivel máximo alcanzado ✅',
  contract: '📋 Contrato de IA', reward: 'Recompensa:', claimReward: '🎁 ¡Reclamar recompensa!', inProgress: 'En progreso...',
  achievements: 'Logros:', bonus: 'Bono:', secretAch: 'Logro secreto', pcs: 'uds', sec: 's',
  achRule: '¡Cada logro desbloqueado aumenta permanentemente todos tus ingresos en un +2%!',
  hardResetBtn: '🗑️ Borrar todo el progreso',
  hardResetConfirm1: '¿Estás seguro? ¡Todo el progreso, edificios y Neuro-chips se perderán!',
  hardResetConfirm2: '¡Última advertencia! ¿Empezar el juego desde cero?'
};

DICT.fr = {
  flops: 'CALCULS (FLOPS)', perSec: 'Par sec :', click: 'Clic :', boostBtn: '🎬 x2 (2m)',
  tempCore: 'TEMPÉRATURE DU CŒUR', overclockActive: '🔥 MODE OVERCLOCK', income: 'REVENUS',
  tabBuildings: 'Bâtiments', tabUpgrades: 'Tech', tabEvolution: 'Évolution', tabAchievements: 'Succès',
  buy: 'Acheter :', study: 'Rechercher', buyAll: '⚡ Tout rechercher',
  unknownTech: 'Technologie inconnue', needMoreFlops: 'Accumulez plus de FLOPS pour analyser',
  noUpgrades: 'Achetez plus de bâtiments pour débloquer des technologies !',
  lbTitle: '🏆 Classement', close: 'Fermer',
  offlineTitle: 'Les serveurs ont tourné sans vous !', offlineDesc: 'Pendant votre absence, l’IA a généré :',
  claimAd: '🎬 Récupérer x2 (Pub)', claimNormal: 'Récupérer normal',
  achUnlocked: 'SUCCÈS DÉBLOQUÉ (+2%)',
  curEra: 'Ère actuelle :', nextEra: 'Prochaine ère', need: 'requis', maxEra: 'Forme maximale de l’IA atteinte !',
  prestigeTitle: '🧬 Prestige (Redémarrage du Cœur)', freeChips: 'Neuro-puces libres :',
  allIncome: 'sur tous les revenus', onReset: 'Au redémarrage vous aurez :', chipsWord: 'puces', from10B: '(dès 10B FLOPS)',
  resetBtn: 'Réinitialiser et récupérer', shopTitle: '🛒 Boutique Neuro-puces (Permanent)',
  lvl: 'Niv.', maxReached: 'Niveau maximum atteint ✅',
  contract: '📋 Contrat IA', reward: 'Récompense :', claimReward: '🎁 Récupérer !', inProgress: 'En cours...',
  achievements: 'Succès :', bonus: 'Bonus :', secretAch: 'Succès secret', pcs: 'pcs', sec: 's',
  achRule: 'Chaque succès débloqué augmente définitivement tous vos revenus de +2% !',
  hardResetBtn: '🗑️ Réinitialiser toute la progression',
  hardResetConfirm1: 'Êtes-vous sûr ? Toute progression, bâtiments et Neuro-puces seront perdus !',
  hardResetConfirm2: 'Dernier avertissement ! Recommencer le jeu à zéro ?'
};

DICT.kk = {
  flops: 'ЕСЕПТЕУЛЕР (FLOPS)', perSec: 'Сек/саны:', click: 'Басу:', boostBtn: '🎬 x2 (2м)',
  tempCore: 'ЯДРО ТЕМПЕРАТУРАСЫ', overclockActive: '🔥 ҮДЕТУ РЕЖИМІ (OVERCLOCK)', income: 'ТАБЫС',
  tabBuildings: 'Ғимараттар', tabUpgrades: 'Технология', tabEvolution: 'Эволюция', tabAchievements: 'Жетістік',
  buy: 'Алу:', study: 'Зерттеу', buyAll: '⚡ Барлығын зерттеу',
  unknownTech: 'Белгісіз технология', needMoreFlops: 'Талдау үшін көбірек FLOPS жинаңыз',
  noUpgrades: 'Жаңа технологияларды ашу үшін көбірек ғимарат сатып алыңыз!',
  lbTitle: '🏆 Көшбасшылар тақтасы', close: 'Жабу',
  offlineTitle: 'Серверлер сізсіз жұмыс істеді!', offlineDesc: 'Сіз болмаған кезде нейрожелі жинады:',
  claimAd: '🎬 Жарнамамен x2 алу', claimNormal: 'Қалыпты алу',
  achUnlocked: 'ЖЕТІСТІК АШЫЛДЫ (+2%)',
  curEra: 'Қазіргі дәуір:', nextEra: 'Келесі дәуір', need: 'қажет', maxEra: 'ЖИ-дің ең жоғарғы деңгейіне жеттіңіз!',
  prestigeTitle: '🧬 Престиж (Ядроны қайта қосу)', freeChips: 'Бос Нейро-чиптер:',
  allIncome: 'барлық табысқа', onReset: 'Қайта қосқанда аласыз:', chipsWord: 'чип', from10B: '(10B FLOPS бастап)',
  resetBtn: 'Прогресті тастап, алу', shopTitle: '🛒 Нейро-чиптер дүкені (Мәңгілік)',
  lvl: 'Дең.', maxReached: 'Ең жоғарғы деңгейге жетті ✅',
  contract: '📋 ЖИ Келісімшарты', reward: 'Сыйақы:', claimReward: '🎁 Сыйақыны алу!', inProgress: 'Орындалуда...',
  achievements: 'Жетістіктер:', bonus: 'Бонус:', secretAch: 'Құпия жетістік', pcs: 'дана', sec: 'с',
  achRule: 'Әрбір ашылған жетістік барлық табысыңызды мәңгілікке +2% арттырады!',
  hardResetBtn: '🗑️ Барлық прогресті өшіру',
  hardResetConfirm1: 'Сенімдісіз бе? Барлық прогресс, ғимараттар мен Нейро-чиптер жойылады!',
  hardResetConfirm2: 'Соңғы ескерту! Ойынды басынан бастаймыз ба?'
};
const BUILDING_NAMES_I18N = {
  en: {
    cursor: 'Auto-Script', cooler: 'Extra Cooler', gpu: 'Gaming GPU', rig: 'Home Mining Rig',
    server: 'Server Rack', datacenter: 'Colocation Rack', ai_node: 'Dev Team', quantum: 'Private Mini-DC',
    supercomp: 'Fiber Optic Hub', satellite: 'Cloud Platform', moon_base: 'AI R&D Lab',
    fusion: 'Microchip Fab', dyson: 'Cryo-Supercomputer', blackhole: 'Subsea Data Center',
    time_loop: 'Autonomous Neural Net', dark_matter: 'Arctic Mega-DC', akashic: 'Optical Processor',
    reality_sim: 'Quantum Cluster', multiverse: 'Silicon Tech Park', omega_ai: 'Global Tech Holding'
  },
  de: {
    cursor: 'Auto-Skript', cooler: 'Zusatzkühler', gpu: 'Gaming-Grafikkarte', rig: 'Heim-Mining-Rig',
    server: 'Server-Rack', datacenter: 'Rechenzentrum-Rack', ai_node: 'Entwicklerteam', quantum: 'Eigenes Mini-RZ',
    supercomp: 'Glasfaserknoten', satellite: 'Cloud-Plattform', moon_base: 'KI-Forschungslabor',
    fusion: 'Mikrochip-Fabrik', dyson: 'Kryo-Supercomputer', blackhole: 'Unterwasser-RZ',
    time_loop: 'Autonomes Neuronales Netz', dark_matter: 'Arktisches Mega-RZ', akashic: 'Optischer Prozessor',
    reality_sim: 'Quanten-Cluster', multiverse: 'Silicon-Technologiepark', omega_ai: 'Globaler Tech-Konzern'
  },
  es: {
    cursor: 'Auto-Script', cooler: 'Disipador Extra', gpu: 'Tarjeta Gráfica', rig: 'Rig de Minería',
    server: 'Rack de Servidores', datacenter: 'Alquiler en CPD', ai_node: 'Equipo de Desarrollo', quantum: 'Mini-CPD Propio',
    supercomp: 'Nodo de Fibra Óptica', satellite: 'Plataforma Cloud', moon_base: 'Laboratorio I+D de IA',
    fusion: 'Fábrica de Microchips', dyson: 'Superordenador Criogénico', blackhole: 'Centro de Datos Submarino',
    time_loop: 'Red Neuronal Autónoma', dark_matter: 'Mega-CPD Ártico', akashic: 'Procesador Óptico',
    reality_sim: 'Clúster Cuántico', multiverse: 'Parque Tecnológico', omega_ai: 'Holding Digital Global'
  },
  fr: {
    cursor: 'Auto-Script', cooler: 'Ventilateur Extra', gpu: 'Carte Graphique', rig: 'Rig de Minage',
    server: 'Baie Serveur', datacenter: 'Rack en Datacenter', ai_node: 'Équipe de Développeurs', quantum: 'Mini-Datacenter Privé',
    supercomp: 'Nœud Fibre Optique', satellite: 'Plateforme Cloud', moon_base: 'Laboratoire R&D IA',
    fusion: 'Usine de Micropuces', dyson: 'Supercalculateur Cryo', blackhole: 'Datacenter Sous-marin',
    time_loop: 'Réseau Neuronal Autonome', dark_matter: 'Méga-Datacenter Arctique', akashic: 'Processeur Optique',
    reality_sim: 'Cluster Quantique', multiverse: 'Technopole Silicon', omega_ai: 'Holding Numérique Mondial'
  },
  kk: {
    cursor: 'Авто-скрипт', cooler: 'Қосымша кулер', gpu: 'Ойын видеокартасы', rig: 'Үй майнинг-ригі',
    server: 'Серверлік тірек', datacenter: 'Деректер орталығындағы орын', ai_node: 'Әзірлеушілер тобы', quantum: 'Жеке мини-ЦОД',
    supercomp: 'Оптикалық торап', satellite: 'Бұлтты платформа', moon_base: 'ЖИ зертханасы',
    fusion: 'Микрочип зауыты', dyson: 'Крио-суперкомпьютер', blackhole: 'Суасты деректер орталығы',
    time_loop: 'Автономды нейрожелі', dark_matter: 'Арктикалық мега-ЦОД', akashic: 'Оптикалық процессор',
    reality_sim: 'Кванттық кластер', multiverse: 'IT-Технопарк', omega_ai: 'Жаһандық Цифрлық Холдинг'
  }
};

const ERA_NAMES_I18N = {
  en: new Array('Vintage Calculator', '2000s Home PC', 'Custom Gaming PC', 'Garage Mining Farm', 'Enterprise Server', 'GPU Accelerator Array', 'Modular Data Center', 'Neural Mainframe', 'Cryogenic Supercomputer', 'Optical Photonic Chip', 'Quantum Cryostat', 'Tech Park Main Core'),
  de: new Array('Alter Taschenrechner', 'Heim-PC der 2000er', 'Custom Gaming-PC', 'Garagen-Mining-Farm', 'Enterprise-Server', 'GPU-Beschleuniger-Array', 'Modulares Rechenzentrum', 'Neuronaler Mainframe', 'Kryogener Supercomputer', 'Optischer Photonen-Chip', 'Quanten-Kryostat', 'Hauptkern des Technologieparks'),
  es: new Array('Calculadora Antigua', 'PC Casero de los 2000', 'PC Gaming Personalizado', 'Granja de Minería', 'Servidor Empresarial', 'Matriz de Aceleradores GPU', 'Centro de Datos Modular', 'Mainframe Neuronal', 'Superordenador Criogénico', 'Chip Fotónico Óptico', 'Criostato Cuántico', 'Núcleo Central del Parque'),
  fr: new Array('Vieille Calculatrice', 'PC Familial des années 2000', 'PC Gaming Sur Mesure', 'Ferme de Minage', 'Serveur Professionnel', 'Matrice de GPU', 'Datacenter Modulaire', 'Mainframe Neuronal', 'Supercalculateur Cryogénique', 'Puce Photonique Optique', 'Cryostat Quantique', 'Cœur Principal du Technopôle'),
  kk: new Array('Ескі калькулятор', '2000-жылдардағы үй ДК', 'Ойын компьютері', 'Гараждағы майнинг-ферма', 'Кәсіби сервер', 'Графикалық үдеткіштер массиві', 'Модульдік деректер орталығы', 'Нейрожелілік мейнфрейм', 'Криогенді суперкомпьютер', 'Оптикалық фотонды чип', 'Кванттық криостат', 'Технопарктің Бас Ядросы')
};

function t(key) {
  return (DICT[currentLang] && DICT[currentLang][key]) || DICT.ru[key] || key;
}

function getBuildingName(b) {
  if (currentLang === 'ru') return b.name;
  return (BUILDING_NAMES_I18N[currentLang] && BUILDING_NAMES_I18N[currentLang][b.id]) || b.name;
}

function getEraName(idx) {
  const era = ERAS_CONFIG[idx];
  if (!era) return '';
  if (currentLang === 'ru') return era.name;
  return (ERA_NAMES_I18N[currentLang] && ERA_NAMES_I18N[currentLang][idx]) || era.name;
}

function applyLanguage(langCode) {
  if (!langCode) return;
  const short = langCode.toLowerCase().slice(0, 2);
  currentLang = SUPPORTED_LANGS.includes(short) ? short : 'en';
  localStorage.setItem('cyber_core_lang', currentLang);
  document.documentElement.lang = currentLang;

  const langBtn = document.getElementById('lang-btn');
  if (langBtn) langBtn.textContent = currentLang.toUpperCase();

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  if (typeof renderBuildings === 'function') renderBuildings();
  if (typeof renderUpgrades === 'function') renderUpgrades();
  if (typeof renderEvolutionTab === 'function' && document.getElementById('tab-evolution')?.classList.contains('active')) {
    renderEvolutionTab();
  }
  if (typeof renderAchievementsTab === 'function' && document.getElementById('tab-achievements')?.classList.contains('active')) {
    renderAchievementsTab();
  }
  if (typeof updateUI === 'function') updateUI();
}

document.getElementById('lang-btn')?.addEventListener('click', () => {
  const idx = SUPPORTED_LANGS.indexOf(currentLang);
  const nextLang = SUPPORTED_LANGS[(idx + 1) % SUPPORTED_LANGS.length];
  applyLanguage(nextLang);
});
