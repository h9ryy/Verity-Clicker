(() => {
  // Очки, необходимые для открытия следующей формы.
  const formGoals = [10, 50, 100, 200, 400, 600, 800, 1100, 2280, 3840, 6240,
    36000, 120000, 300000, 660000, 1200000, 1920000, 2760000, 4290000,
    4550000, 4875000, 5200000, 5525000, 5850000, 6175000, 6500000, 6825000, 7150000, 7800000,
    9100000, 10400000, 12600000, 14000000, 16800000, 19600000, 22400000, 25200000, 28000000, 35000000];
  const forms = [
    { name: "Солнечный Верити", message: "Солнечная улыбка засияла!", art: "forms/verity-01-v2.png" },
    { name: "Облачный Верити", message: "Верити подмигнул из облака!", art: "forms/verity-02-v2.png" },
    { name: "Мятный Верити", message: "На лбу распустились листочки!", art: "forms/verity-03-v3.png" },
    { name: "Ягодный Верити", message: "У ягодной улыбки появился первый зуб!", art: "forms/verity-04-v3.png" },
    { name: "Звёздный Верити", message: "В глазах зажглись звёзды!", art: "forms/verity-05-v4.png" },
    { name: "Лимонадный Верити", message: "Лимонные дольки заиграли на свету!", art: "forms/verity-06.png" },
    { name: "Ледяной Верити", message: "На макушке выросла корона изо льда!", art: "forms/verity-07.png" },
    { name: "Кварцевый Верити", message: "На лбу вспыхнул розовый кристалл!", art: "forms/verity-08.png" },
    { name: "Грозовой Верити", message: "На щеках сверкнули молнии!", art: "forms/verity-09.png" },
    { name: "Арбузный Верити", message: "На улыбке проступили арбузные косточки!", art: "forms/verity-10.png" },
    { name: "Лунный Верити", message: "На лбу появился серебряный месяц!", art: "forms/verity-11.png" },
    { name: "Космонавт Верити", message: "Верити приготовился к полёту!", art: "forms/verity-12.png" },
    { name: "Океанский Верити", message: "Через Верити прокатилась волна!", art: "forms/verity-13.png" },
    { name: "Вулканический Верити", message: "Под коркой загорелась лава!", art: "forms/verity-14.png" },
    { name: "Сверхновая Верити", message: "Верити вспыхнул, как сверхновая!", art: "forms/verity-30.svg" },
    { name: "Ядро маны", message: "В оправе зажглось ядро маны!", art: "forms/verity-16.png" },
    { name: "Искра пламени", message: "Над Верити взметнулось пламя!", art: "forms/verity-17.png" },
    { name: "Лесное ядро", message: "Серебряные листья раскрылись!", art: "forms/verity-18.png" },
    { name: "Морозный сапфир", message: "На макушке выросли ледяные кристаллы!", art: "forms/verity-19.png" },
    { name: "Жемчужное солнце", message: "Над Верити засиял золотой нимб!", art: "forms/verity-20.png" },
    { name: "Рыцарь кузни", message: "Первая броня вышла из кузни!", art: "forms/verity-21.png" },
    { name: "Хрустальный рыцарь", message: "Кристалл на шлеме поймал свет!", art: "forms/verity-22.png" },
    { name: "Лунный дозорный", message: "Серебряный месяц венчает шлем!", art: "forms/verity-23.png" },
    { name: "Рунный хранитель", message: "В тяжёлой броне загорелись руны!", art: "forms/verity-24.png" },
    { name: "Астральный рыцарь", message: "За бронёй протянулись звёздные следы!", art: "forms/verity-25.png" },
    { name: "Страж прилива", message: "Синие плавники поднялись над волнами!", art: "forms/verity-26.png" },
    { name: "Изумрудный авангард", message: "Изумрудная корона встала над бронёй!", art: "forms/verity-27.png" },
    { name: "Магический дозорный", message: "Осколки магии сложились в кольцо!", art: "forms/verity-28.png" },
    { name: "Рыцарь зенита", message: "Жемчужная броня поймала свет звезды!", art: "forms/verity-29.png" },
    { name: "Страж звёздных врат", message: "Хранитель открыл врата к титанам!", art: "forms/verity-30.png" },
    { name: "Верити-Левиафан", message: "Из глубин поднялся Левиафан!", art: "forms/verity-31-v2.png" },
    { name: "Солнечный лев", message: "Золотая грива вспыхнула, как солнце!", art: "forms/verity-32-v2.png" },
    { name: "Лавовый голем", message: "Каменная броня загорелась изнутри!", art: "forms/verity-33-v2.png" },
    { name: "Лунный олень", message: "Лунный свет зажёг ледяные рога!", art: "forms/verity-34-v2.png" },
    { name: "Орбитальный дракон", message: "Вокруг дракона закружились орбиты!", art: "forms/verity-35-v2.png" },
    { name: "Громовая птица", message: "Крылья вспыхнули молниями!", art: "forms/verity-36-v2.png" },
    { name: "Страж затмения", message: "Затмение поднялось над бронёй стража!", art: "forms/verity-37-v2.png" },
    { name: "Черепаха-мир", message: "На панцире проснулся целый мир!", art: "forms/verity-38-v2.png" },
    { name: "Змей-бесконечность", message: "Змей свернулся в знак бесконечности!", art: "forms/verity-39-v2.png" },
    { name: "Владыка галактик", message: "Галактики собрались в одну корону!", art: "forms/verity-40-v2.png" },
  ];
  const clickCapUnlockForm = 7;
  const earlyClickPowerLimit = 10;
  const clickPowerGains = [1, 1, 1, 1, 1, 2, 2, 3, 3, 7, 8, 10, 12, 14, 22, 26, 30, 34, 40, 48];
  const clickUpgradeBaseCosts = [25, 75, 120, 180, 300, 450, 675, 1012, 1518, 3000, 4700, 7300, 11300, 17500, 27000,
    42000, 65000, 100000, 155000, 240000];
  const generalUpgradePriceMultiplier = 1.1;
  const clickUpgradePriceMultiplier = 1.3;
  const upgradeDefs = {
    clickLevel: { boostsClicks: true, maxLevel: clickPowerGains.length, levelId: "click-upgrade-level", costId: "click-upgrade-cost", buttonId: "buy-click" },
    passiveLevel: { base: 80, growth: 1.6, levelId: "passive-upgrade-level", costId: "passive-upgrade-cost", buttonId: "buy-passive" },
    critLevel: { boostsClicks: true, base: 160, growth: 1.7, liveEffect: true, levelId: "crit-upgrade-level", costId: "crit-upgrade-cost", buttonId: "buy-crit", effectId: "crit-upgrade-effect" },
    comboLevel: { boostsClicks: true, base: 120, growth: 1.6, levelId: "combo-upgrade-level", costId: "combo-upgrade-cost", buttonId: "buy-combo" },
    sparkLevel: { base: 220, growth: 1.7, levelId: "spark-upgrade-level", costId: "spark-upgrade-cost", buttonId: "buy-spark" },
    resonanceLevel: { boostsClicks: true, base: 350, growth: 1.45, maxLevel: 7, levelId: "resonance-upgrade-level", costId: "resonance-upgrade-cost", buttonId: "buy-resonance" },
    formLevel: { boostsClicks: true, base: 500, growth: 1.45, maxLevel: 5, levelId: "form-upgrade-level", costId: "form-upgrade-cost", buttonId: "buy-form" },
    offlineLevel: { base: 650, growth: 1.45, maxLevel: 5, levelId: "offline-upgrade-level", costId: "offline-upgrade-cost", buttonId: "buy-offline" },
    discountLevel: { base: 900, growth: 1.45, maxLevel: 10, levelId: "discount-upgrade-level", costId: "discount-upgrade-cost", buttonId: "buy-discount", effectId: "discount-upgrade-effect" },
    questBonusLevel: { base: 1200, growth: 1.45, maxLevel: 10, levelId: "quest-bonus-level", costId: "quest-bonus-cost", buttonId: "buy-quest-bonus", effectId: "quest-bonus-effect" },
    formSpringLevel: { boostsClicks: true, base: 1600, growth: 1.45, maxLevel: 10, levelId: "form-spring-level", costId: "form-spring-cost", buttonId: "buy-form-spring", effectId: "form-spring-effect" },
    streakTimeLevel: { boostsClicks: true, base: 2000, growth: 1.45, maxLevel: 10, levelId: "streak-time-level", costId: "streak-time-cost", buttonId: "buy-streak-time", effectId: "streak-time-effect" },
    critPowerLevel: { boostsClicks: true, base: 3120, growth: 1.45, maxLevel: 10, levelId: "crit-power-level", costId: "crit-power-cost", buttonId: "buy-crit-power", effectId: "crit-power-effect" },
    evolutionBonusLevel: { base: 3000, growth: 1.45, maxLevel: 7, levelId: "evolution-bonus-level", costId: "evolution-bonus-cost", buttonId: "buy-evolution-bonus", effectId: "evolution-bonus-effect" },
    sparkVacuumLevel: { base: 3600, growth: 1.45, maxLevel: 5, levelId: "spark-vacuum-level", costId: "spark-vacuum-cost", buttonId: "buy-spark-vacuum", effectId: "spark-vacuum-effect" },
    beeTurboLevel: { base: 4500, growth: 1.45, maxLevel: 10, levelId: "bee-turbo-level", costId: "bee-turbo-cost", buttonId: "buy-bee-turbo", effectId: "bee-turbo-effect" },
    sunAlarmLevel: { base: 5500, growth: 1.45, maxLevel: 7, levelId: "sun-alarm-level", costId: "sun-alarm-cost", buttonId: "buy-sun-alarm", effectId: "sun-alarm-effect" },
    echoClickLevel: { boostsClicks: true, base: 9100, growth: 1.45, maxLevel: 10, levelId: "echo-click-level", costId: "echo-click-cost", buttonId: "buy-echo-click", effectId: "echo-click-effect" },
    yawnBatteryLevel: { boostsClicks: true, base: 11050, growth: 1.45, maxLevel: 5, levelId: "yawn-battery-level", costId: "yawn-battery-cost", buttonId: "buy-yawn-battery", effectId: "yawn-battery-effect" },
    fanfareLevel: { boostsClicks: true, base: 11000, growth: 1.45, maxLevel: 5, levelId: "fanfare-level", costId: "fanfare-cost", buttonId: "buy-fanfare", effectId: "fanfare-effect" },
    cometEngineLevel: { boostsClicks: true, base: 112500, growth: 1.65, standardMarkup: false, maxLevel: 5, levelId: "comet-engine-level", costId: "comet-engine-cost", buttonId: "buy-comet-engine", effectId: "comet-engine-effect" },
    orbitStationLevel: { base: 225000, growth: 1.65, standardMarkup: false, maxLevel: 5, liveEffect: true, levelId: "orbit-station-level", costId: "orbit-station-cost", buttonId: "buy-orbit-station", effectId: "orbit-station-effect" },
    prismLensLevel: { boostsClicks: true, base: 450000, growth: 1.65, standardMarkup: false, maxLevel: 5, levelId: "prism-lens-level", costId: "prism-lens-cost", buttonId: "buy-prism-lens", effectId: "prism-lens-effect" },
    novaNavigatorLevel: { base: 800000, growth: 1.65, standardMarkup: false, maxLevel: 5, liveEffect: true, levelId: "nova-navigator-level", costId: "nova-navigator-cost", buttonId: "buy-nova-navigator", effectId: "nova-navigator-effect" },
    sparkBankLevel: { base: 750, growth: 1.65, standardMarkup: false, maxLevel: 3, liveEffect: true, levelId: "spark-bank-level", costId: "spark-bank-cost", buttonId: "buy-spark-bank", effectId: "spark-bank-effect" },
    signalSparkLevel: { base: 40000, growth: 1.65, standardMarkup: false, maxLevel: 3, liveEffect: true, levelId: "signal-spark-level", costId: "signal-spark-cost", buttonId: "buy-signal-spark", effectId: "signal-spark-effect" },
    orbitReserveLevel: { base: 45000, growth: 1.65, standardMarkup: false, maxLevel: 3, liveEffect: true, levelId: "orbit-reserve-level", costId: "orbit-reserve-cost", buttonId: "buy-orbit-reserve", effectId: "orbit-reserve-effect" },
    overflowLevel: { boostsClicks: true, base: 462500, growth: 1.65, standardMarkup: false, maxLevel: 3, liveEffect: true, levelId: "overflow-level", costId: "overflow-cost", buttonId: "buy-overflow", effectId: "overflow-effect" },
    formBeaconLevel: { boostsClicks: true, base: 750000, growth: 1.65, standardMarkup: false, maxLevel: 5, liveEffect: true, levelId: "form-beacon-level", costId: "form-beacon-cost", buttonId: "buy-form-beacon", effectId: "form-beacon-effect" },
  };
  const maxUpgradeLevel = 10;
  const maxLevelFor = (kind) => upgradeDefs[kind].maxLevel ?? maxUpgradeLevel;
  const upgradeOrder = Object.keys(upgradeDefs);
  const storageKey = "verity-clicker-economy-v2";
  const clickBoostDurationMs = 60_000;
  const initial = { clicks: 0, coins: 0, form: 0, formProgress: 0, formProgressVersion: 2, formArtVersion: 2, questIndex: 0, questProgress: 0, clickLevel: 0, passiveLevel: 0, critLevel: 0, comboLevel: 0, sparkLevel: 0, resonanceLevel: 0, formLevel: 0, offlineLevel: 0, discountLevel: 0, questBonusLevel: 0, formSpringLevel: 0, streakTimeLevel: 0, critPowerLevel: 0, evolutionBonusLevel: 0, sparkVacuumLevel: 0, beeTurboLevel: 0, sunAlarmLevel: 0, echoClickLevel: 0, yawnBatteryLevel: 0, yawnCharges: 0, fanfareLevel: 0, sound: false, lastSeen: Date.now() };
  Object.assign(initial, { clickBoostRemainingMs: 0, boostSuppressedForm: 0, skin: 0, giftsClaimed: 0, giftRate: 0, giftSeconds: 0, giftQueue: [] });
  Object.assign(initial, { cometEngineLevel: 0, orbitStationLevel: 0, prismLensLevel: 0, novaNavigatorLevel: 0 });
  Object.assign(initial, { sparkBankLevel: 0, signalSparkLevel: 0, orbitReserveLevel: 0, overflowLevel: 0, formBeaconLevel: 0,
    bankedSparks: 0, signalClaimedForm: 0, reserveTicks: 0 });
  const cometPowerPerLevel = 120;
  const stationIncomePerLevel = 150;
  const prismPercentPerLevel = 20;
  const navigatorPercentPerLevel = 30;
  const signalPercent = [0, 0.3, 0.6, 1];
  const overflowPercent = [0, 0.5, 1, 2];
  const signalInterval = 90;
  const reserveChargeTime = 300;
  let offlineAward = 0;
  let state = load();
  let toastTimer;
  let audioContext = null;
  const activeNotes = new Set();
  let lastTapSoundAt = -Infinity;
  let sparkClock = 0;
  let signalSparkClock = 0;
  let reserveIdleTicks = 0;
  let sunAlarmClock = 0;
  let yawnChargeClock = 0;
  let activeSpark = null;
  let sparkTimer;
  let ysdk = null;
  let sdkStatus = "loading";
  let inputEnabled = false;
  let adPending = false;
  let formAdPending = false;
  let cancelFormAdPrompt = null;
  const formAdMilestones = new Set([6, 12, 18, 24, 30, 36, 40]);
  let sdkPaused = false;
  const baseStreakWindowMs = 1500;
  let streak = 0;
  let lastClickAt = null;
  let streakTimer;
  const $ = (id) => document.getElementById(id);
  const verity = $("verity");
  let pausedAt = gameplayPaused() ? performance.now() : null;
  let pausedMs = 0;
  let boostDeadline = gameplayNow() + state.clickBoostRemainingMs;
  let lastPassiveTick = gameplayNow();
  let passiveTimer;


  const english = {
    "Открыть улучшения": "Open upgrades",
    "Закрыть улучшения": "Close upgrades",
    "Ядро маны": "Mana Core",
    "В оправе зажглось ядро маны!": "A mana core lit up in its setting!",
    "Искра пламени": "Flame Crest",
    "Над Верити взметнулось пламя!": "A flame flickered above Verity!",
    "Лесное ядро": "Forest Core",
    "Серебряные листья раскрылись!": "Silver leaves unfurled!",
    "Морозный сапфир": "Frost Sapphire",
    "На макушке выросли ледяные кристаллы!": "Ice crystals grew into a crest!",
    "Жемчужное солнце": "Pearl Sun",
    "Над Верити засиял золотой нимб!": "A golden halo shone above Verity!",
    "Рыцарь кузни": "Forge Knight",
    "Первая броня вышла из кузни!": "The first armor came out of the forge!",
    "Хрустальный рыцарь": "Crystal Knight",
    "Кристалл на шлеме поймал свет!": "The helmet crystal caught the light!",
    "Лунный дозорный": "Moon Guard",
    "Серебряный месяц венчает шлем!": "A silver crescent crowns the helmet!",
    "Рунный хранитель": "Rune Guardian",
    "В тяжёлой броне загорелись руны!": "Runes lit up on the heavy armor!",
    "Астральный рыцарь": "Astral Knight",
    "За бронёй протянулись звёздные следы!": "Star trails swept around the armor!",
    "Страж прилива": "Tide Sentinel",
    "Синие плавники поднялись над волнами!": "Blue fins rose above the waves!",
    "Изумрудный авангард": "Emerald Vanguard",
    "Изумрудная корона встала над бронёй!": "An emerald crown rose above the armor!",
    "Магический дозорный": "Arcane Warden",
    "Осколки магии сложились в кольцо!": "Magic shards formed a ring!",
    "Рыцарь зенита": "Zenith Knight",
    "Жемчужная броня поймала свет звезды!": "Pearl armor caught the light of a star!",
    "Страж звёздных врат": "Star Gate Keeper",
    "Хранитель открыл врата к титанам!": "The keeper opened the gate to the titans!",
    "Шанс критического клика: {0}%": "Critical click chance: {0}%",
    "Доход пчёл +{0}%": "Bee income +{0}%",
    "Продолжить · возможна реклама": "Continue · an ad may play",
    "Продолжаем без рекламы": "Continuing without an ad",
    "Верити-Левиафан": "Leviathan Verity",
    "Из глубин поднялся Левиафан!": "Leviathan rose from the depths!",
    "Солнечный лев": "Sun Lion Verity",
    "Золотая грива вспыхнула, как солнце!": "A golden mane blazed like the sun!",
    "Лавовый голем": "Lava Golem Verity",
    "Каменная броня загорелась изнутри!": "Stone armor glowed from within!",
    "Лунный олень": "Moon Stag Verity",
    "Лунный свет зажёг ледяные рога!": "Moonlight lit up the icy antlers!",
    "Орбитальный дракон": "Orbital Dragon Verity",
    "Вокруг дракона закружились орбиты!": "Orbits spun around the dragon!",
    "Громовая птица": "Thunderbird Verity",
    "Крылья вспыхнули молниями!": "Lightning flashed across the wings!",
    "Страж затмения": "Eclipse Guardian Verity",
    "Затмение поднялось над бронёй стража!": "An eclipse rose over the guardian’s armor!",
    "Черепаха-мир": "World Turtle Verity",
    "На панцире проснулся целый мир!": "A whole world woke up on the shell!",
    "Змей-бесконечность": "Infinity Serpent Verity",
    "Змей свернулся в знак бесконечности!": "The serpent curled into an infinity sign!",
    "Владыка галактик": "Galactic Sovereign Verity",
    "Галактики собрались в одну корону!": "Galaxies gathered into a single crown!",
    "Банк искр": "Spark Bank",
    "Сигнальная искра": "Signal Spark",
    "Орбитальный резерв": "Orbital Reserve",
    "Перелив энергии": "Energy Overflow",
    "Маяк превращения": "Evolution Beacon",
    "Каждая 5-я ручная искра: +{0}% · {1}/5": "Every 5th hand-collected spark: +{0}% · {1}/5",
    "Редкая искра даёт +{0}% к форме. Один раз за форму": "Rare spark: +{0}% form progress, once per form",
    "Резерв: {0}/{1} энергии. Забери кликом": "Reserve: {0}/{1} energy. Click to collect",
    "До {0}% следующей формы из лишних очков клика": "Carry excess click points up to {0}% of the next form",
    "+{0}% очков за клики на последних 10% шкалы": "+{0}% click form points on the final 10% of the meter",
    "Поймать сигнальную искру": "Catch the signal spark",
    "Сигнальная искра: +{0} к форме!": "Signal spark: +{0} form pts!",
    "Банк искр: +{0} энергии!": "Spark Bank: +{0} energy!",
    "Орбитальный резерв: +{0} энергии!": "Orbital reserve: +{0} energy!",
    "Звук игры": "Game sound",
    "Включён": "On",
    "Выключен": "Off",
    "Кометный двигатель": "Comet Engine",
    "Орбитальная станция": "Orbital Station",
    "Призматическая линза": "Prism Lens",
    "Навигатор сверхновой": "Supernova Navigator",
    "+{0} к базовой силе клика": "+{0} base click power",
    "Станция сейчас: +{0} энергии/сек": "Station now: +{0} energy/sec",
    "Станция сейчас: +{0}, после покупки: +{1} энергии/сек": "Station now: +{0}, after purchase: +{1} energy/sec",
    "+{0}% очков формы от кликов": "+{0}% form points from clicks",
    "Пассивный доход быстрее заполняет шкалу формы: +{0}% очков": "Passive income fills the form meter faster: +{0}% points",
    "Пассивный доход быстрее заполняет шкалу формы: +{0}% очков сейчас, +{1}% после покупки": "Passive income fills the form meter faster: +{0}% points now, +{1}% after purchase",
    "Улучшение куплено!": "Upgrade purchased!",
    "Солнечная улыбка засияла!": "That sunny smile is glowing!",
    "Верити подмигнул из облака!": "Verity winked from a cloud!",
    "На лбу распустились листочки!": "Little leaves sprouted on Verity’s forehead!",
    "У ягодной улыбки появился первый зуб!": "The berry grin has its first tooth!",
    "В глазах зажглись звёзды!": "Stars lit up in Verity’s eyes!",
    "Язык игры": "Game language",
    "Прогресс игры": "Game progress",
    "Верити кликер": "Verity Clicker",
    "Игровая зона": "Play area",
    "энергия": "energy",
    "Показатели Верити": "Verity stats",
    "СИЛА КЛИКА": "CLICK POWER",
    "В СЕКУНДУ": "PER SECOND",
    " · {0} с": " · {0} s",
    "Пчёлы +{0} · станция +{1} · подарок +{2}": "Bees +{0} · station +{1} · gift +{2}",
    "Серия быстрых кликов": "Click streak",
    "СЕРИЯ": "STREAK",
    "Альбом": "Album",
    "Задание на сейчас": "Current quest",
    "ЗАДАНИЕ": "QUEST",
    "Сделай": "Make",
    "кликов": "clicks",
    "Настройки": "Settings",
    "Включить звук": "Turn sound on",
    "Солнечный Верити": "Sunny Verity",
    "Нажми на Верити": "Click Verity",
    "Верити": "Verity",
    "Прогресс до следующей формы": "Progress to the next form",
    "До следующей формы": "Next form",
    "Кликай": "Click",
    "Улучшения": "Upgrades",
    "Открыть подарок": "Open gift",
    "Рекламный буст кликов": "Ad reward: double clicks",
    "×2 клик": "×2 click power",
    "За рекламу · 60 сек": "Watch an ad · 60 sec",
    "Подключаем рекламу…": "Connecting to ads…",
    "Палец нажимает на кнопку": "Finger pressing a button",
    "Бумкликатор": "Boom Clicker",
    "+1 к силе клика": "+1 click power",
    "Уровень": "Level",
    "Купить": "Buy",
    "Пчела с генератором": "Bee with a generator",
    "Пчёло-генератор": "Bee Generator",
    "+1 энергия/сек": "+1 energy/sec",
    "Весёлый голубой Верити с искрами": "Happy blue Verity with sparks",
    "Апчхи-крит": "Sneeze Crit",
    "Шанс получить x4 энергии": "Chance to earn ×4 energy",
    "Тяжёлый ботинок для быстрых кликов": "Heavy boot for fast clicks",
    "Тап-Тап-Тарарам": "Tap Tap Boom",
    "Бонус за каждые 10 кликов в серии": "Bonus every 10 clicks in a streak",
    "Бегущая искра в кроссовках": "Running spark in sneakers",
    "Искра на ножках": "Speedy Spark",
    "Искра приносит больше энергии": "Sparks give more energy",
    "Верити под аркой эха": "Verity under an echo arch",
    "Эхо-бумеранг": "Echo Boomerang",
    "Пассивный доход усиливает клики": "Passive income powers up clicks",
    "Стопка цветных форм": "Stack of colorful forms",
    "Формо-жмых": "Form Stack",
    "Новые формы усиливают клик": "New forms boost clicks",
    "Сонная батарейка": "Sleepy battery",
    "Сонный аккумулятор": "Sleepy Battery",
    "Доход копится, пока тебя нет": "Earn energy while away",
    "Мегафон со скидкой": "Discount megaphone",
    "Скидкофон": "Deal Megaphone",
    "Снижает цены всех улучшений": "Lowers all upgrade prices",
    "Праздничная пиньята": "Party piñata",
    "Квестовая пиньята": "Quest Piñata",
    "Увеличивает награду за задания": "Increases quest rewards",
    "Верити на пружине": "Verity on a spring",
    "Формо-пружина": "Form Spring",
    "Больше очков формы за клик": "More form points per click",
    "Секундомер, удержанный лентой": "Stopwatch held by tape",
    "Комбо-липучка": "Combo Tape",
    "Серия не сбрасывается дольше": "Keeps your streak going longer",
    "Улыбающийся круассан": "Smiling croissant",
    "Крито-круассан": "Crit Croissant",
    "Усиливает критический клик": "Makes critical clicks stronger",
    "Праздничная хлопушка": "Party popper",
    "Эволюционная хлопушка": "Evolution Popper",
    "Энергия за открытые и новые формы": "Energy for unlocked and new forms",
    "Пылесос для искр": "Spark vacuum",
    "Искро-пылесос": "Spark Vacuum",
    "Сам собирает появившиеся искры": "Collects sparks automatically",
    "Пчела с пропеллером": "Bee with a propeller",
    "Пчело-турбина": "Bee Turbine",
    "Дополнительно ускоряет пассивный доход": "Speeds up passive income",
    "Солнечный будильник": "Sun Alarm",
    "Время от времени дарит энергию": "Gives energy from time to time",
    "Два Верити": "Two Veritys",
    "Верити-двойник": "Verity Twin",
    "Иногда повторяет часть энергии клика": "Sometimes echoes part of a click",
    "Улыбающаяся батарейка": "Smiling battery",
    "Зевок-батарейка": "Yawn Battery",
    "Пауза заряжает бонус к следующему клику": "Rest to charge a bonus for your next click",
    "Золотая труба с маленькими Верити": "Golden trumpet with tiny Veritys",
    "Формо-фанфары": "Form Fanfare",
    "Каждая открытая форма усиливает клик": "Every unlocked form boosts clicks",
    "Альбом Верити": "Verity Album",
    "Закрыть альбом": "Close album",
    "Показывать текущую форму": "Show current form",
    "Награда за превращение": "Evolution reward",
    "Энергия сразу": "Instant energy",
    "На баланс сразу": "Added to your balance now",
    "Доход на минуту": "One-minute boost",
    "Выбрать позже": "Choose later",
    "Выбери одну награду": "Choose one reward",
    "Новая форма!": "New form!",
    "ПАРАМЕТРЫ ИГРЫ": "GAME SETTINGS",
    "Закрыть": "Close",
    "Здесь можно начать игру заново.": "Start over here.",
    "Сбросить прогресс": "Reset progress",
    "Монеты, улучшения и открытые формы будут сброшены.": "Energy, upgrades, and unlocked forms will be reset.",
    "Облачный Верити": "Cloud Verity",
    "Мятный Верити": "Mint Verity",
    "Ягодный Верити": "Berry Verity",
    "Звёздный Верити": "Starry Verity",
    "Лимонадный Верити": "Lemonade Verity",
    "Лимонные дольки заиграли на свету!": "Lemon slices caught the light!",
    "Ледяной Верити": "Frost Verity",
    "На макушке выросла корона изо льда!": "An icy crown grew on top!",
    "Кварцевый Верити": "Rose Quartz Verity",
    "На лбу вспыхнул розовый кристалл!": "A pink crystal lit up!",
    "Грозовой Верити": "Thundercloud Verity",
    "На щеках сверкнули молнии!": "Lightning flashed on both cheeks!",
    "Арбузный Верити": "Watermelon Verity",
    "На улыбке проступили арбузные косточки!": "Watermelon seeds dotted the smile!",
    "Лунный Верити": "Moon Verity",
    "На лбу появился серебряный месяц!": "A silver crescent appeared!",
    "Космонавт Верити": "Astronaut Verity",
    "Верити приготовился к полёту!": "Verity is ready for liftoff!",
    "Океанский Верити": "Ocean Verity",
    "Через Верити прокатилась волна!": "A wave rolled through Verity!",
    "Вулканический Верити": "Volcano Verity",
    "Под коркой загорелась лава!": "Lava glowed under the crust!",
    "Сверхновая Верити": "Supernova Verity",
    "Верити вспыхнул, как сверхновая!": "Verity burst into light like a supernova!",
    "Открываем рекламу…": "Opening ad…",
    "Буст включится за просмотр рекламы": "Watch the ad to activate your boost",
    "Клики дают вдвое больше энергии и очков": "Clicks give double energy and points",
    "Реклама сейчас недоступна": "Ads are unavailable right now",
    "Почти новая форма! Ускорить x2?": "Almost at the next form! Use ×2?",
    "Удвой клики за просмотр рекламы": "Watch an ad to double your clicks",
    "×2 клик включён на 60 секунд!": "Double click power for 60 seconds!",
    "Реклама недоступна. Попробуй позже": "Ad unavailable. Try again later.",
    "Просмотр не завершён — буст не включён": "Finish the ad to earn the boost.",
    "Выключить звук": "Turn sound off",
    "Максимальный уровень": "Max level",
    "Все формы открыты": "All forms unlocked",
    "Закрыто": "Locked",
    "Макс. уровень": "Max level",
    "Доступно на Кварцевом Верити": "Unlocks at Rose Quartz Verity",
    "Критический клик!": "Critical click!",
    "Сила клика увеличена": "Click power increased",
    "Пассивный доход увеличен": "Passive income increased",
    "Критический шанс увеличен": "Critical chance increased",
    "Бонус серии увеличен": "Streak bonus increased",
    "Искры стали ценнее": "Sparks are worth more",
    "Резонанс усилен": "Echo power increased",
    "Новые формы дают больше силы": "New forms give more power",
    "Запас энергии увеличен": "Energy storage increased",
    "Скидка на улучшения выросла": "Upgrade discount increased",
    "Награда за задания выросла": "Quest rewards increased",
    "Прогресс формы ускорен": "Form progress increased",
    "Серия держится дольше": "Streaks last longer",
    "Критический удар стал сильнее": "Critical clicks got stronger",
    "Хлопушка подарила энергию": "The popper gave you energy",
    "Пылесос настроен на искры": "Spark Vacuum upgraded",
    "Пчёлы ускорились": "Bees are faster",
    "Будильник зарядился": "Sun Alarm charged",
    "Эхо-клик стал вероятнее": "Echo clicks are more likely",
    "Батарейка копит больше зарядов": "The battery holds more charges",
    "Фанфары усилили Верити": "The fanfare powered up Verity",
    "Собрать бонусную искру": "Collect bonus spark",
    "Искра сама прилетела!": "Spark collected automatically!",
    "Искра собрана!": "Spark collected!",
    "Пассивный доход усилен!": "Passive income boosted!",
    "Сбросить весь прогресс и начать заново?": "Reset all progress and start over?",
    "Прогресс сброшен": "Progress reset",
    "Осталось {0} сек": "{0} sec left",
    "Предел +{0} до Кварцевого Верити": "+{0} cap until Rose Quartz Verity",
    "+{0} к силе клика": "+{0} click power",
    "+{0} энергия/сек": "+{0} energy/sec",
    "Скидка {0}% на улучшения": "{0}% off upgrades",
    "Награда задания +{0}%": "Quest rewards +{0}%",
    "Прогресс формы +{0}% за клик": "Form progress +{0}% per click",
    "Серия держится ещё {0} сек": "Streak lasts {0} sec longer",
    "Критический клик ×{0}": "Critical click ×{0}",
    "+{0} энергии за открытые формы": "+{0} energy for unlocked forms",
    "Искра соберётся за {0} сек": "Spark collected in {0} sec",
    "Пассивный доход +{0}%": "Passive income +{0}%",
    "Солнечный бонус каждые {0} сек": "Sun bonus every {0} sec",
    "Шанс эхо-клика {0}%": "Echo click chance {0}%",
    "Заряды {0}/{1} · каждый даёт +10% к клику": "Charges {0}/{1} · each adds 10% click power",
    "+{0}% к клику за открытые формы": "+{0}% click power from unlocked forms",
    "Эхо-клик! +{0} энергии": "Echo click! +{0} energy",
    "Зевок-батарейка! +{0} энергии": "Yawn Battery! +{0} energy",
    "Серия ×{0}! +{1} энергии": "Streak ×{0}! +{1} energy",
    "Задание выполнено! +{0} энергии": "Quest complete! +{0} energy",
    "Задание выполнено! +{0} энергии и +{1} к форме": "Quest complete! +{0} energy and +{1} form pts",
    "+{0} к форме": "+{0} form pts",
    "Энергия за задания +{0}%": "Quest energy +{0}%",
    "Открыто: {0}": "Unlocked: {0}",
    "Открыто {0} из {1}. Выбери внешность Верити.": "{0} of {1} unlocked. Pick a look for Verity.",
    "+{0} энергии": "+{0} energy",
    "+{0} энергии/сек": "+{0} energy/sec",
    "За минуту: {0} энергии": "Total in one minute: {0} energy",
    "Начнётся после текущих бонусов": "Starts after your current boosts",
    "Подарок: +{0} энергии!": "Gift: +{0} energy!",
    "Солнечный будильник! +{0} энергии": "Sun Alarm! +{0} energy",
    "Батарейка заряжена: {0}/{1}": "Battery charged: {0}/{1}",
    "Пока тебя не было: +{0} энергии": "While you were away: +{0} energy"
  };
  let language = "ru";
  const numberFormats = new Map();
  let shopSignature;
  let shopEnergy;
  let shopRows = [];
  let drawnSkin;
  let drawnSkinLanguage;
  const preparedFormArt = new Map();
  let pendingFormReveal;
  let liveShopSignature;
  const languageKey = "verity-clicker-language";
  let preferredLanguage;
  try { preferredLanguage = localStorage.getItem(languageKey); } catch { /* Storage may be unavailable. */ }
  const languageButtons = document.querySelectorAll("[data-language]");
  const staticTranslations = [];
  const russianTitle = document.title;

  function t(text) {
    return language === "en" && Object.hasOwn(english, text) ? english[text] : text;
  }

  function translate(parts, ...values) {
    let key = parts[0];
    for (let i = 0; i < values.length; i++) key += "{" + i + "}" + parts[i + 1];
    return t(key).replace(/\{(\d+)\}/g, (_, index) => values[index]);
  }

  function captureStaticTranslations() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const original = node.data;
      if (Object.hasOwn(english, original.trim())) {
        staticTranslations.push(() => { node.data = original.replace(/\S(?:[\s\S]*\S)?/, t); });
      }
    }
    for (const element of document.querySelectorAll("[alt], [title], [aria-label]")) {
      for (const attribute of ["alt", "title", "aria-label"]) {
        const original = element.getAttribute(attribute);
        if (original && Object.hasOwn(english, original)) {
          staticTranslations.push(() => element.setAttribute(attribute, t(original)));
        }
      }
    }
  }

  function setLanguage(code) {
    language = code === "en" ? "en" : "ru";
    document.documentElement.lang = language;
    document.title = t(russianTitle);
    for (const update of staticTranslations) update();
    for (const button of languageButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    }
    activeSpark?.element.setAttribute("aria-label", t(activeSpark.signal ? "Поймать сигнальную искру" : "Собрать бонусную искру"));
    $("reveal").hidden = true;
    clearTimeout(toastTimer);
    $("toast").classList.remove("show");
    $("toast").textContent = "";
    render();
  }

  function gameplayPaused(allowShop = false) {
    const dialog = allowShop ? "dialog[open]:not(#mobile-shop)" : "dialog[open]";
    return !inputEnabled || adPending || formAdPending || sdkPaused || document.hidden || document.querySelector(dialog) !== null;
  }
  function gameplayNow() { return (pausedAt ?? performance.now()) - pausedMs; }
  function boostRemaining() { return Math.max(0, boostDeadline - gameplayNow()); }
  function clickBoostActive() { return boostRemaining() > 0; }
  function updateBoostUI() {
    const target = currentTarget();
    const active = clickBoostActive();
    const ratio = target === null ? 0 : state.formProgress / target;
    const suggested = target !== null && ratio >= .8 && ratio < 1
      && sdkStatus === "ready" && !active && !adPending && state.boostSuppressedForm !== state.form + 1;
    const button = $("activate-click-boost");
    $("click-boost").classList.toggle("boost-suggested", suggested);
    $("click-boost").classList.toggle("boost-active", active);
    button.disabled = !inputEnabled || sdkStatus !== "ready" || active || adPending || formAdPending;
    button.setAttribute("aria-busy", String(adPending));
    $("click-boost-label").textContent = adPending ? t("Открываем рекламу…")
      : active ? translate`Осталось ${Math.ceil(boostRemaining() / 1000)} сек`
        : sdkStatus === "unavailable" ? t("Реклама сейчас недоступна")
          : sdkStatus === "loading" ? t("Подключаем рекламу…") : t("За рекламу · 60 сек");
    const status = $("click-boost-status");
    const message = adPending ? t("Буст включится за просмотр рекламы")
      : active ? t("Клики дают вдвое больше энергии и очков")
        : sdkStatus === "unavailable" ? t("Реклама сейчас недоступна")
          : sdkStatus === "loading" ? t("Подключаем рекламу…")
            : suggested ? t("Почти новая форма! Ускорить x2?") : t("Удвой клики за просмотр рекламы");
    if (status.textContent !== message) status.textContent = message;
  }
  function syncGameplay() {
    const paused = gameplayPaused();
    if (paused && pausedAt === null) {
      pausedAt = performance.now();
      save();
    } else if (!paused && pausedAt !== null) {
      pausedMs += performance.now() - pausedAt;
      pausedAt = null;
    }
    schedulePassiveIncome();
    scheduleSpark();
    scheduleStreakReset();
    document.documentElement.classList.toggle("game-paused", paused);
    const gameplay = ysdk?.features?.GameplayAPI;
    if (paused) {
      gameplay?.stop();
      for (const note of activeNotes) note.stop();
      activeNotes.clear();
      if (audioContext?.state === "running") void audioContext.suspend().catch(() => {});
    } else {
      gameplay?.start();
      if (state.sound && audioContext?.state === "suspended") void audioContext.resume().catch(() => {});
    }
  }
  async function initYandexSDK() {
    try {
      if (!window.YaGames) {
        sdkStatus = "unavailable";
        return;
      }
      ysdk = await window.YaGames.init();
      const sdkLanguage = ysdk.environment?.i18n?.lang;
      const defaultLanguage = !sdkLanguage || ["ru", "be", "kk", "uk", "uz"].includes(sdkLanguage) ? "ru" : "en";
      setLanguage(preferredLanguage || defaultLanguage);
      sdkStatus = ysdk.adv?.showRewardedVideo ? "ready" : "unavailable";
      ysdk.on?.("game_api_pause", () => { sdkPaused = true; cancelFormAdPrompt?.(); syncGameplay(); });
      ysdk.on?.("game_api_resume", () => { sdkPaused = false; syncGameplay(); });
    } catch {
      sdkStatus = "unavailable";
    }
  }
  async function startGame() {
    const skin = state.skin > 0 && state.skin <= state.form + 1 ? state.skin - 1 : state.form;
    await Promise.all([initYandexSDK(), prepareFormArt(skin).loaded, document.fonts?.ready]);
    try {
      ysdk?.features?.LoadingAPI?.ready();
    } finally {
      inputEnabled = true;
      $("game-shell").inert = false;
      syncGameplay();
      render();
    }
    if (offlineAward > 0) showToast(translate`Пока тебя не было: +${format(offlineAward)} энергии`);
  }
  function showFormAd() {
    if (!ysdk?.adv?.showFullscreenAdv || gameplayPaused()) return;
    const notice = $("form-ad-dialog");
    const button = $("form-ad-continue");
    let finished = false;
    const finish = (skipped = false) => {
      if (finished) return;
      finished = true;
      cancelFormAdPrompt = null;
      button.onclick = null;
      if (notice.open) notice.close();
      formAdPending = false;
      syncGameplay();
      render();
      if (skipped) showToast(t("Продолжаем без рекламы"));
    };
    button.disabled = false;
    button.textContent = t("Продолжить · возможна реклама");
    button.onclick = () => {
      if (button.disabled || document.hidden || sdkPaused) return;
      button.disabled = true;
      cancelFormAdPrompt = null;
      button.textContent = t("Открываем рекламу…");
      try {
        ysdk.adv.showFullscreenAdv({
          callbacks: {
            onOpen: () => { if (!finished && notice.open) notice.close(); },
            onClose: (wasShown) => finish(!wasShown),
            onError: () => finish(true),
          },
        });
      } catch { finish(true); }
    };
    formAdPending = true;
    cancelFormAdPrompt = finish;
    $("form-ad-name").textContent = t(forms[state.form].name);
    notice.showModal();
    syncGameplay();
  }
  function requestClickBoost() {
    if (sdkStatus !== "ready" || clickBoostActive() || gameplayPaused()) return;
    adPending = true;
    let finished = false;
    let rewarded = false;
    const finish = (failed = false) => {
      if (finished) return;
      finished = true;
      adPending = false;
      syncGameplay(); render(); save();
      if (rewarded) showToast(t("×2 клик включён на 60 секунд!"));
      else showToast(failed ? t("Реклама недоступна. Попробуй позже") : t("Просмотр не завершён — буст не включён"));
    };
    syncGameplay(); updateBoostUI();
    try {
      ysdk.adv.showRewardedVideo({
        callbacks: {
          onOpen: () => { if (!finished) syncGameplay(); },
          onRewarded: () => {
            if (finished || rewarded) return;
            rewarded = true;
            boostDeadline = gameplayNow() + clickBoostDurationMs;
            state.boostSuppressedForm = state.form + 1;
            updateBoostUI(); save();
          },
          onClose: () => finish(),
          onError: () => finish(true),
        },
      });
    } catch { finish(true); }
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (!saved || typeof saved !== "object") return { ...initial };
      const next = { ...initial };
      for (const key of Object.keys(initial)) {
        if (key === "sound") next[key] = Boolean(saved[key]);
        else if (key === "giftQueue") next[key] = Array.isArray(saved[key])
          ? saved[key].filter(value => Number.isSafeInteger(value) && value > 0).slice(0, Math.floor(forms.length / 5)) : [];
        else if (key === "lastSeen") next[key] = Math.max(0, Number(saved[key]) || Date.now());
        else if (key === "formProgress") next[key] = Math.max(0, Number(saved[key]) || 0);
        else next[key] = Math.max(0, Math.floor(Number(saved[key]) || 0));
      }
      for (const key of Object.keys(upgradeDefs)) next[key] = Math.min(maxLevelFor(key), next[key]);
      next.clickBoostRemainingMs = Math.min(clickBoostDurationMs, "clickBoostRemainingMs" in saved
        ? next.clickBoostRemainingMs : Math.max(0, Number(saved.clickBoostUntil) - Date.now()) || 0);
      next.yawnCharges = Math.min(next.yawnCharges, Math.ceil(next.yawnBatteryLevel / 2));
      next.bankedSparks = Math.min(4, next.bankedSparks);
      next.reserveTicks = Math.min(reserveChargeTime, next.reserveTicks);
      if (!Number.isFinite(Number(saved.formProgress))) next.formProgress = next.clicks;
      if ((Number(saved.formProgressVersion) || 0) < 2) {
        // Earlier versions counted energy as form points, so upgraded clicks
        // could skip the intended number of taps on the first forms.
        if (next.form < 5) next.formProgress = 0;
        next.formProgressVersion = 2;
      }
      next.form = Math.min(forms.length - 1, next.form);
      if (next.formArtVersion < 2 && next.skin === 30) next.skin = 15;
      next.formArtVersion = 2;
      next.giftSeconds = Math.min(60, next.giftSeconds);
      if (next.giftSeconds === 0 && next.giftQueue.length > 0) {
        next.giftRate = next.giftQueue[0];
        next.giftQueue = next.giftQueue.slice(1);
        next.giftSeconds = 60;
      }
      if (next.offlineLevel > 0) {
        const hoursCap = next.offlineLevel;
        const elapsed = Math.min(hoursCap * 3600, Math.max(0, (Date.now() - next.lastSeen) / 1000));
        offlineAward = Math.floor(elapsed * passiveRate(next));
        next.coins += offlineAward;
        next.formProgress += passiveFormPoints(offlineAward, next);
      }
      next.lastSeen = Date.now();
      return next;
    } catch { return { ...initial }; }
  }
  function save() {
    state.lastSeen = Date.now();
    state.clickBoostRemainingMs = Math.ceil(boostRemaining());
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Storage may be unavailable. */ }
  }
  function currentTarget() { return formGoals[state.form] ?? null; }
  function grantEnergy(amount, advance = true, trackFormProgress = true) {
    const earned = Math.max(0, Number(amount) || 0);
    if (!earned) return 0;
    state.coins += earned;
    if (currentTarget() !== null && trackFormProgress) state.formProgress += earned;
    if (advance) advanceForms();
    return earned;
  }
  function advanceForms(clickOverflow = 0, carryOfflineProgress = false) {
    let evolved = false;
    while (currentTarget() !== null && state.formProgress >= currentTarget()) {
      const remaining = state.formProgress - currentTarget();
      state.form = Math.min(forms.length - 1, state.form + 1);
      const carryLimit = Math.floor((currentTarget() ?? 0) * overflowPercent[state.overflowLevel] / 100);
      state.formProgress = carryOfflineProgress && currentTarget() !== null
        ? remaining : Math.min(clickOverflow, carryLimit);
      clickOverflow = 0;
      evolved = true;
      if (state.evolutionBonusLevel > 0) {
        const bonus = state.evolutionBonusLevel * (20 + state.form * 10);
        state.coins += bonus;
      }
    }
    if (evolved) {
      if (activeSpark?.signal) removeSpark();
      state.skin = 0;
      pendingFormReveal = state.form;
      if (formAdMilestones.has(state.form + 1)) showFormAd();
    }
    return evolved;
  }
  function passiveRateFor(level) {
    const pairs = Math.floor(level / 2);
    return level % 2 ? (pairs + 1) ** 2 : pairs * (pairs + 1);
  }
  function beeRate(progress) { return passiveRateFor(progress.passiveLevel) * (1 + progress.beeTurboLevel * 0.05); }
  function passiveRate(progress = state) {
    return beeRate(progress) + progress.orbitStationLevel * stationIncomePerLevel;
  }
  function activeGiftRate() { return state.giftSeconds > 0 ? state.giftRate : 0; }
  function passiveFormPoints(energy, progress = state) {
    return energy * (1 + progress.novaNavigatorLevel * navigatorPercentPerLevel / 100);
  }
  function reserveCapacity(level = state.orbitReserveLevel) {
    return Math.floor(state.orbitStationLevel * stationIncomePerLevel * 20 * level / 3);
  }
  function reserveEnergy() {
    return Math.floor(reserveCapacity() * state.reserveTicks / reserveChargeTime);
  }
  function perkPreviewLevel(kind) {
    return Math.min(state[kind] + 1, maxLevelFor(kind));
  }
  function powerForClickLevel(clickLevel) {
    const clickBonus = clickPowerGains.slice(0, clickLevel).reduce((total, gain) => total + gain, 0);
    const basePower = 1 + clickBonus + state.form * state.formLevel
      + Math.floor(beeRate(state) / 5) * state.resonanceLevel + state.cometEngineLevel * cometPowerPerLevel;
    return Math.floor(basePower * (1 + (state.form + 1) * state.fanfareLevel * 0.02));
  }
  function unboostedPower() {
    const calculatedPower = powerForClickLevel(state.clickLevel);
    return state.form < clickCapUnlockForm ? Math.min(earlyClickPowerLimit, calculatedPower) : calculatedPower;
  }
  function power() { return unboostedPower() * (clickBoostActive() ? 2 : 1); }
  function clickUpgradeBlocked() {
    return state.form < clickCapUnlockForm && powerForClickLevel(state.clickLevel + 1) > earlyClickPowerLimit;
  }
  function clickUpgradeGain() { return clickPowerGains[state.clickLevel] ?? 0; }
  function streakWindowMs() { return baseStreakWindowMs + state.streakTimeLevel * 150; }
  function scheduleStreakReset() {
    clearTimeout(streakTimer);
    if (lastClickAt === null || gameplayPaused()) return;
    const remaining = Math.max(0, lastClickAt + streakWindowMs() - gameplayNow());
    streakTimer = window.setTimeout(() => {
      streak = 0;
      lastClickAt = null;
      render();
    }, remaining);
  }
  function critMultiplier() { return 4 + state.critPowerLevel * 0.5; }
  function critChancePercent(level) { return Math.min(7, level) * 5 + Math.max(0, level - 7); }
  function questReward(quest) {
    const rewardClicks = Math.min(quest.goal, 50);
    const scaledEnergy = state.form >= 5 ? Math.floor(rewardClicks * unboostedPower() / 2) : 0;
    return Math.floor(Math.max(quest.reward, scaledEnergy) * (100 + state.questBonusLevel * 10) / 100);
  }
  function questFormReward() {
    const target = currentTarget();
    return state.form >= 5 && target !== null ? Math.ceil(target * 0.02) : 0;
  }
  function price(kind) {
    const def = upgradeDefs[kind];
    const discount = 1 - state.discountLevel * 0.02;
    const clickMarkup = def.boostsClicks ? clickUpgradePriceMultiplier : 1;
    if (kind === "clickLevel") {
      const baseCost = clickUpgradeBaseCosts[Math.min(state.clickLevel, clickUpgradeBaseCosts.length - 1)];
      return Math.max(1, Math.floor(baseCost * clickMarkup * discount));
    }
    const raw = def.base * def.growth ** state[kind];
    if (def.standardMarkup === false) {
      return Math.floor(raw * clickMarkup * discount);
    }
    const upgradeNumber = upgradeOrder.indexOf(kind) + 1;
    const lateGameMultiplier = upgradeNumber >= 15 ? 1.5 : upgradeNumber >= 10 ? 1.3 : 1;
    const upgradePriceMultiplier = kind === "resonanceLevel" ? 1.5 : 1;
    return Math.max(1, Math.floor(raw * generalUpgradePriceMultiplier * upgradePriceMultiplier * lateGameMultiplier * clickMarkup * discount));
  }
  function isUpgradeUnlocked(kind) {
    const index = upgradeOrder.indexOf(kind);
    return index <= 0 || state[kind] > 0 || state[upgradeOrder[index - 1]] > 0;
  }
  function getNumberFormats() {
    if (!numberFormats.has(language)) {
      numberFormats.set(language, {
        regular: new Intl.NumberFormat(language),
        compact: new Intl.NumberFormat(language, { notation: "compact", maximumFractionDigits: 2 }),
      });
    }
    return numberFormats.get(language);
  }
  function format(value) { return getNumberFormats().regular.format(value); }
  function formatCompact(value) {
    return value < 1000 ? format(value) : getNumberFormats().compact.format(value);
  }
  function pointWord(value) {
    if (language === "en") return value === 1 ? "point" : "points";
    const lastTwo = value % 100; const last = value % 10;
    if (lastTwo >= 11 && lastTwo <= 14) return "очков";
    if (last === 1) return "очко";
    if (last >= 2 && last <= 4) return "очка";
    return "очков";
  }
  function questFor(index) {
    const earlyQuests = [
      { goal: 10, reward: 20 },
      { goal: 15, reward: 30 },
      { goal: 15, reward: 50 },
      { goal: 20, reward: 65 },
      { goal: 25, reward: 80 },
      { goal: 30, reward: 100 },
    ];
    if (index < earlyQuests.length) return earlyQuests[index];
    const tier = index - earlyQuests.length + 1;
    return { goal: Math.min(100, 30 + tier * 5), reward: 100 + tier * 20 };
  }
  function currentQuest() { return questFor(state.questIndex); }

  function render() {
    const skin = state.skin > 0 && state.skin <= state.form + 1 ? state.skin - 1 : state.form;
    writeText($("album-total"), `${state.form + 1}/${forms.length}`);
    $("gift-open").hidden = state.giftsClaimed >= Math.floor((state.form + 1) / 5);
    updateBoostUI();
    writeText($("coins"), format(Math.floor(state.coins)));
    const soundButton = $("sound-toggle");
    soundButton.setAttribute("aria-pressed", String(state.sound));
    writeText($("sound-state"), state.sound ? t("Включён") : t("Выключен"));
    writeText($("click-power"), format(power()));
    const giftRate = activeGiftRate();
    const passiveDisplay = $("passive-rate");
    writeText(passiveDisplay, format(passiveRate() + giftRate));
    writeText($("passive-gift-time"), giftRate > 0 ? translate` · ${state.giftSeconds} с` : "");
    const passiveBreakdown = translate`Пчёлы +${format(beeRate(state))} · станция +${format(state.orbitStationLevel * stationIncomePerLevel)} · подарок +${format(giftRate)}`;
    const passiveCard = passiveDisplay.closest(".side-stat");
    if (passiveCard.title !== passiveBreakdown) passiveCard.title = passiveBreakdown;
    renderShop();
    for (const index of preparedFormArt.keys()) {
      if (index !== skin && index !== state.form + 1) preparedFormArt.delete(index);
    }
    renderSkin(skin);
    if (state.form + 1 < forms.length) prepareFormArt(state.form + 1);
    $("character-hint").hidden = state.clicks >= 4;
    const target = currentTarget();
    $("progress-text").textContent = target === null
      ? t("Все формы открыты")
      : `${formatCompact(state.formProgress)} / ${formatCompact(target)} ${pointWord(target)}`;
    const quest = currentQuest();
    writeText($("quest-goal"), quest.goal);
    writeText($("quest-total"), quest.goal);
    const questEnergy = $("quest-reward");
    const energyReward = questReward(quest);
    questEnergy.textContent = formatCompact(energyReward);
    questEnergy.title = format(energyReward);
    const formReward = $("quest-form-reward");
    const formRewardPoints = questFormReward();
    formReward.hidden = formRewardPoints === 0;
    if (formRewardPoints) formReward.textContent = translate`+${formatCompact(formRewardPoints)} к форме`;
    writeText($("quest-count"), state.questProgress);
    $("quest-fill").style.width = `${state.questProgress / quest.goal * 100}%`;
    writeText($("streak-count"), `×${streak}`);
  }

  function prepareFormArt(index) {
    const cached = preparedFormArt.get(index);
    if (cached) return cached;

    const image = new Image();
    const entry = { image, ready: false };
    preparedFormArt.set(index, entry);
    image.src = `assets/verity/${forms[index].art}`;
    const complete = () => {
      entry.ready = true;
      if (preparedFormArt.get(index) === entry) render();
    };
    entry.loaded = image.decode().then(complete, complete);
    return entry;
  }

  function renderSkin(skin) {
    if (skin === drawnSkin && language === drawnSkinLanguage) return;
    if (!prepareFormArt(skin).ready) return;
    drawnSkin = skin;
    drawnSkinLanguage = language;
    $("form-name").textContent = t(forms[skin].name);
    verity.className = `verity level-${skin}`;
    verity.toggleAttribute("data-large-form", skin >= 14);
    $("game-shell").className = `game-shell theme-${skin}`;
    $("play-zone").className = `play-zone theme-${skin}`;
    const art = `assets/verity/${forms[skin].art}`;
    if ($("verity-art").getAttribute("src") !== art) $("verity-art").setAttribute("src", art);
    document.querySelectorAll("[data-bg-verity]").forEach((img) => {
      if (img.getAttribute("src") !== art) img.setAttribute("src", art);
    });
    if (pendingFormReveal === skin) {
      pendingFormReveal = undefined;
      revealForm();
      animateEvolution();
    }
  }

  function renderShop() {
    // The only price inputs are upgrade levels, including the discount.
    // The form and language affect labels and purchase restrictions.
    const signature = language + ":" + state.form + ":" + upgradeOrder.map(key => state[key]).join(",");
    if (signature !== shopSignature) {
      shopSignature = signature;
      renderShopDetails();
      shopEnergy = undefined;
      liveShopSignature = undefined;
    }
    const liveSignature = state.yawnCharges + ":" + state.bankedSparks + ":" + state.reserveTicks;
    if (liveSignature !== liveShopSignature) {
      liveShopSignature = liveSignature;
      renderLiveShopDetails();
    }
    if (state.coins === shopEnergy) return;
    shopEnergy = state.coins;
    for (const { button, cost, available } of shopRows) {
      const disabled = !available || state.coins < cost;
      if (button.disabled !== disabled) button.disabled = disabled;
    }
  }

  function renderShopDetails() {
    $("click-upgrade-effect").textContent = state.clickLevel >= maxLevelFor("clickLevel")
      ? t("Максимальный уровень")
      : clickUpgradeBlocked()
        ? translate`Предел +${earlyClickPowerLimit} до Кварцевого Верити`
        : translate`+${clickUpgradeGain()} к силе клика`;
    $("passive-upgrade-effect").textContent = state.passiveLevel >= maxLevelFor("passiveLevel")
      ? t("Максимальный уровень")
      : translate`+${format(Math.ceil((state.passiveLevel + 1) / 2) * (1 + state.beeTurboLevel * 0.05))} энергия/сек`;
    const stationIncome = format(state.orbitStationLevel * stationIncomePerLevel);
    const nextEffects = {
      critLevel: translate`Шанс критического клика: ${critChancePercent(perkPreviewLevel("critLevel"))}%`,
      discountLevel: translate`Скидка ${Math.min(20, (state.discountLevel + 1) * 2)}% на улучшения`,
      questBonusLevel: translate`Энергия за задания +${(state.questBonusLevel + 1) * 10}%`,
      formSpringLevel: translate`Прогресс формы +${(state.formSpringLevel + 1) * 5}% за клик`,
      streakTimeLevel: translate`Серия держится ещё ${format((state.streakTimeLevel + 1) * 15 / 100)} сек`,
      critPowerLevel: translate`Критический клик ×${(4 + (state.critPowerLevel + 1) * 0.5).toFixed(1)}`,
      evolutionBonusLevel: translate`+${format(20 * (state.form + 1) + 10 * state.form * (state.form + 1) / 2)} энергии за открытые формы`,
      sparkVacuumLevel: translate`Искра соберётся за ${Math.max(2, 7 - state.sparkVacuumLevel * 0.5).toFixed(1)} сек`,
      beeTurboLevel: translate`Доход пчёл +${(state.beeTurboLevel + 1) * 5}%`,
      sunAlarmLevel: translate`Солнечный бонус каждые ${Math.max(20, 60 - (state.sunAlarmLevel + 1) * 4)} сек`,
      echoClickLevel: translate`Шанс эхо-клика ${Math.min(20, (state.echoClickLevel + 1) * 2)}%`,
      fanfareLevel: translate`+${(state.form + 1) * 2}% к клику за открытые формы`,
      cometEngineLevel: translate`+${format((state.cometEngineLevel + 1) * cometPowerPerLevel)} к базовой силе клика`,
      orbitStationLevel: state.orbitStationLevel >= maxLevelFor("orbitStationLevel")
        ? translate`Станция сейчас: +${stationIncome} энергии/сек`
        : translate`Станция сейчас: +${stationIncome}, после покупки: +${format((state.orbitStationLevel + 1) * stationIncomePerLevel)} энергии/сек`,
      prismLensLevel: translate`+${(state.prismLensLevel + 1) * prismPercentPerLevel}% очков формы от кликов`,
      novaNavigatorLevel: state.novaNavigatorLevel >= maxLevelFor("novaNavigatorLevel")
        ? translate`Пассивный доход быстрее заполняет шкалу формы: +${state.novaNavigatorLevel * navigatorPercentPerLevel}% очков`
        : translate`Пассивный доход быстрее заполняет шкалу формы: +${state.novaNavigatorLevel * navigatorPercentPerLevel}% очков сейчас, +${(state.novaNavigatorLevel + 1) * navigatorPercentPerLevel}% после покупки`,
      signalSparkLevel: translate`Редкая искра даёт +${format(signalPercent[perkPreviewLevel("signalSparkLevel")])}% к форме. Один раз за форму`,
      overflowLevel: translate`До ${format(overflowPercent[perkPreviewLevel("overflowLevel")])}% следующей формы из лишних очков клика`,
      formBeaconLevel: translate`+${perkPreviewLevel("formBeaconLevel") * 5}% очков за клики на последних 10% шкалы`,
    };
    for (const [key, effect] of Object.entries(nextEffects)) {
      const def = upgradeDefs[key];
      const el = document.getElementById(def.effectId);
      if (el) {
        el.textContent = !def.liveEffect && state[key] >= maxLevelFor(key) ? t("Максимальный уровень") : effect;
      }
    }
    shopRows = upgradeOrder.map(key => {
      const def = upgradeDefs[key];
      const levelCap = maxLevelFor(key);
      const cost = price(key);
      $(def.levelId).textContent = state[key] + " / " + levelCap;
      $(def.costId).textContent = format(cost);
      const unlocked = isUpgradeUnlocked(key);
      const maxed = state[key] >= levelCap;
      const card = document.querySelector('[data-upgrade-key="' + key + '"]');
      card?.classList.toggle("upgrade-locked", !unlocked);
      card?.classList.toggle("upgrade-maxed", maxed);
      const button = $(def.buttonId);
      const blockedByEarlyClickCap = key === "clickLevel" && clickUpgradeBlocked();
      button.querySelector("span").textContent = !unlocked ? t("Закрыто") : maxed ? t("Макс. уровень") : blockedByEarlyClickCap ? t("Доступно на Кварцевом Верити") : t("Купить");
      button.querySelector("b").hidden = !unlocked || maxed;
      return { button, cost, available: unlocked && !maxed && !blockedByEarlyClickCap };
    });
  }

  function renderLiveShopDetails() {
    const battery = state.yawnBatteryLevel >= maxLevelFor("yawnBatteryLevel")
      ? t("Максимальный уровень") : translate`Заряды ${state.yawnCharges}/${Math.ceil(state.yawnBatteryLevel / 2)} · каждый даёт +10% к клику`;
    writeText($("yawn-battery-effect"), battery);
    writeText($("spark-bank-effect"), translate`Каждая 5-я ручная искра: +${Math.floor(perkPreviewLevel("sparkBankLevel") * 100 / 3)}% · ${state.bankedSparks}/5`);
    writeText($("orbit-reserve-effect"), translate`Резерв: ${formatCompact(reserveEnergy())}/${formatCompact(reserveCapacity(state.orbitReserveLevel || 1))} энергии. Забери кликом`);
  }

  function writeText(element, value) {
    const text = String(value);
    if (element.textContent !== text) element.textContent = text;
  }

  function clickVerity() {
    if (gameplayPaused()) return;
    reserveIdleTicks = 0;
    const reserve = reserveEnergy();
    if (reserve > 0) {
      state.reserveTicks = 0;
      grantEnergy(reserve, false, false);
      showToast(translate`Орбитальный резерв: +${format(reserve)} энергии!`);
    }
    const now = gameplayNow();
    streak = lastClickAt !== null && now - lastClickAt <= streakWindowMs() ? streak + 1 : 1;
    lastClickAt = now;
    yawnChargeClock = 0;
    scheduleStreakReset();
    state.clicks += 1;
    const amount = power();
    const formBeforeClick = state.form;
    const activeQuest = currentQuest();
    state.questProgress += 1;
    const questCompleted = state.questProgress >= activeQuest.goal;
    const questBonus = questCompleted ? questReward(activeQuest) : 0;
    let questPoints = questCompleted ? questFormReward() : 0;
    if (questCompleted) {
      state.questIndex += 1;
      state.questProgress = 0;
    }
    const isCrit = state.critLevel > 0 && Math.random() < critChancePercent(state.critLevel) / 100;
    const yawnBonus = state.yawnCharges > 0 ? Math.ceil(amount * 0.1) : 0;
    if (yawnBonus > 0) state.yawnCharges -= 1;
    const echoBonus = state.echoClickLevel > 0 && Math.random() < Math.min(.2, state.echoClickLevel * .02) ? Math.ceil(amount * .5) : 0;
    const clickReward = amount * (isCrit ? critMultiplier() : 1) + yawnBonus + echoBonus;
    grantEnergy(clickReward, false, false);
    // The click reward (including click power and click bonuses) advances the
    // form meter on every form. Track it here once, separately from coin grants.
    const target = currentTarget();
    let clickOverflow = 0;
    if (target !== null) {
      const progressBonus = state.formSpringLevel * 0.05 + state.prismLensLevel * prismPercentPerLevel / 100;
      const beaconMultiplier = state.formProgress >= target * 0.9 ? 1 + state.formBeaconLevel * 0.05 : 1;
      state.formProgress += clickReward * (1 + progressBonus) * beaconMultiplier;
      clickOverflow = Math.max(0, state.formProgress - target);
    }
    if (questBonus > 0) grantEnergy(questBonus, false, false);
    if (isCrit) showToast(t("Критический клик!"));
    if (echoBonus > 0) showToast(translate`Эхо-клик! +${format(echoBonus)} энергии`);
    if (yawnBonus > 0) showToast(translate`Зевок-батарейка! +${format(yawnBonus)} энергии`);
    if (state.comboLevel > 0 && streak % 10 === 0) {
      const bonus = state.comboLevel * 10;
      grantEnergy(bonus, false);
      showToast(translate`Серия ×${streak}! +${format(bonus)} энергии`);
    }
    advanceForms(clickOverflow);
    if (questPoints && currentTarget() !== null) {
      state.formProgress += questPoints;
      advanceForms();
    } else {
      questPoints = 0;
    }
    const burst = $("tap-burst");
    burst.textContent = `+${format(clickReward)}`;
    burst.classList.add("pop");
    burst.classList.toggle("pop-alt");
    verity.classList.add("pressed"); window.setTimeout(() => verity.classList.remove("pressed"), 110);
    if (state.form === formBeforeClick) playSound(questCompleted ? "quest" : isCrit ? "crit" : "tap");
    render(); save();
    if (questCompleted) {
      const energy = formatCompact(questBonus);
      showToast(questPoints
        ? translate`Задание выполнено! +${energy} энергии и +${formatCompact(questPoints)} к форме`
        : translate`Задание выполнено! +${energy} энергии`);
    }
  }

  function buy(kind) {
    if (gameplayPaused(true)) return;
    if (!isUpgradeUnlocked(kind) || state[kind] >= maxLevelFor(kind)) return;
    if (kind === "clickLevel" && clickUpgradeBlocked()) return;
    if (kind === "passiveLevel" || kind === "beeTurboLevel" || kind === "orbitStationLevel" || kind === "novaNavigatorLevel") {
      settlePassiveIncome();
      if (gameplayPaused(true)) return;
    }
    const nextKey = upgradeOrder[upgradeOrder.indexOf(kind) + 1];
    const opensNext = nextKey && !isUpgradeUnlocked(nextKey);
    const cost = price(kind);
    if (state.coins < cost) return;
    state.coins -= cost; state[kind] += 1;
    const messages = {
      clickLevel: t("Сила клика увеличена"), passiveLevel: t("Пассивный доход увеличен"), critLevel: t("Критический шанс увеличен"),
      comboLevel: t("Бонус серии увеличен"), sparkLevel: t("Искры стали ценнее"), resonanceLevel: t("Резонанс усилен"),
      formLevel: t("Новые формы дают больше силы"), offlineLevel: t("Запас энергии увеличен"),
      discountLevel: t("Скидка на улучшения выросла"), questBonusLevel: t("Награда за задания выросла"),
      formSpringLevel: t("Прогресс формы ускорен"), streakTimeLevel: t("Серия держится дольше"),
      critPowerLevel: t("Критический удар стал сильнее"), evolutionBonusLevel: t("Хлопушка подарила энергию"),
      sparkVacuumLevel: t("Пылесос настроен на искры"), beeTurboLevel: t("Пчёлы ускорились"),
      sunAlarmLevel: t("Будильник зарядился"), echoClickLevel: t("Эхо-клик стал вероятнее"),
      yawnBatteryLevel: t("Батарейка копит больше зарядов"), fanfareLevel: t("Фанфары усилили Верити"),
    };
    if (kind === "sparkLevel" && !activeSpark) sparkClock = 2;
    if (kind === "evolutionBonusLevel") {
      const opened = state.form + 1;
      grantEnergy(20 * opened + 10 * opened * (opened - 1) / 2, false, false);
    }
    const nextCard = nextKey && document.querySelector(`[data-upgrade-key="${nextKey}"]`);
    const unlockedNext = opensNext && nextCard && isUpgradeUnlocked(nextKey);
    playSound("purchase");
    showToast(unlockedNext ? translate`Открыто: ${nextCard.querySelector(".upgrade-info h2").textContent}` : messages[kind] ?? t("Улучшение куплено!")); render(); save();
  }
  function removeSpark() {
    clearTimeout(sparkTimer);
    activeSpark?.element.remove();
    activeSpark = null;
  }
  function scheduleSpark() {
    clearTimeout(sparkTimer);
    if (!activeSpark || gameplayPaused()) return;
    const { deadline, collect, automatic } = activeSpark;
    sparkTimer = window.setTimeout(() => {
      if (gameplayPaused()) return;
      if (automatic) collect(null, true);
      else removeSpark();
    }, Math.max(0, deadline - gameplayNow()));
  }
  function canSpawnSignalSpark() {
    return state.signalSparkLevel > 0 && currentTarget() !== null && state.signalClaimedForm !== state.form + 1;
  }
  function spawnSpark(signal = false) {
    if (activeSpark || (signal ? !canSpawnSignalSpark() : state.sparkLevel <= 0)) return;
    const field = document.querySelector(".playfield");
    const spark = document.createElement("div");
    spark.className = signal ? "bonus-spark signal-spark" : "bonus-spark";
    spark.textContent = signal ? "✦" : "✧";
    spark.setAttribute("role", "button");
    spark.setAttribute("aria-label", t(signal ? "Поймать сигнальную искру" : "Собрать бонусную искру"));
    spark.tabIndex = 0;
    spark.style.left = `${18 + Math.random() * 64}%`; spark.style.top = `${22 + Math.random() * 48}%`;
    const collect = (event, automatic = false) => {
      if (gameplayPaused()) return;
      event?.stopPropagation();
      if (activeSpark?.element !== spark) return;
      removeSpark();
      if (signal) {
        const points = Math.floor(currentTarget() * signalPercent[state.signalSparkLevel] / 100);
        state.signalClaimedForm = state.form + 1;
        state.formProgress += points;
        advanceForms();
        showToast(translate`Сигнальная искра: +${formatCompact(points)} к форме!`);
      } else {
        const energy = 20 + state.sparkLevel * 15;
        let bankBonus = 0;
        if (!automatic && state.sparkBankLevel > 0) {
          state.bankedSparks = (state.bankedSparks + 1) % 5;
          if (state.bankedSparks === 0) bankBonus = Math.floor(energy * state.sparkBankLevel / 3);
        }
        grantEnergy(energy + bankBonus, true, false);
        showToast(bankBonus ? translate`Банк искр: +${format(bankBonus)} энергии!`
          : automatic ? t("Искра сама прилетела!") : t("Искра собрана!"));
      }
      playSound("spark");
      render(); save();
    };
    spark.addEventListener("click", collect);
    spark.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); collect(event); } });
    field.append(spark);
    const automatic = !signal && state.sparkVacuumLevel > 0;
    const lifetime = automatic ? Math.max(2000, 7000 - (state.sparkVacuumLevel - 1) * 500) : 9000;
    activeSpark = { element: spark, deadline: gameplayNow() + lifetime, collect, automatic, signal };
    scheduleSpark();
  }
  function showToast(message) {
    const toast = $("toast"); toast.textContent = message; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1800);
  }
  function animateEvolution() {
    for (let i = 0; i < 9; i += 1) {
      const spark = document.createElement("span"); spark.textContent = i % 2 ? "✦" : "•";
      spark.style.cssText = `position:absolute;left:${30 + Math.random() * 40}%;top:${35 + Math.random() * 28}%;z-index:4;color:#f3d67e;font-size:${12 + Math.random() * 14}px;animation:rise 1s ease-out forwards;pointer-events:none`;
      verity.append(spark); window.setTimeout(() => spark.remove(), 1050);
    }
  }
  function playSound(kind) {
    if (!state.sound || gameplayPaused()) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext ??= new AudioContextClass();
      const now = audioContext.currentTime;
      if (audioContext.state === "suspended") void audioContext.resume().catch(() => {});
      const note = (hz, delay, length, volume, endHz = hz, type = "sine") => {
        const start = now + delay;
        const oscillator = audioContext.createOscillator();
        const envelope = audioContext.createGain();
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(hz, start);
        oscillator.frequency.exponentialRampToValueAtTime(endHz, start + length);
        envelope.gain.setValueAtTime(.0001, start);
        envelope.gain.linearRampToValueAtTime(volume, start + .009);
        envelope.gain.exponentialRampToValueAtTime(.0001, start + length);
        oscillator.connect(envelope).connect(audioContext.destination);
        activeNotes.add(oscillator);
        oscillator.onended = () => {
          activeNotes.delete(oscillator);
          oscillator.disconnect();
          envelope.disconnect();
        };
        oscillator.start(start);
        oscillator.stop(start + length + .01);
      };
      if (kind === "tap") {
        if (now - lastTapSoundAt < .045) return;
        lastTapSoundAt = now;
        const pitch = [345, 354, 348][state.clicks % 3];
        note(pitch, 0, .09, .045, pitch * .83, "triangle");
        note(pitch / 2, 0, .07, .016, pitch * .42);
        return;
      }
      const chimes = {
        crit: [440, 660],
        spark: [523.25, 783.99],
        purchase: [392, 523.25],
        quest: [392, 493.88, 587.33],
        gift: [349.23, 440, 523.25, 698.46],
        evolution: [392, 493.88, 587.33, 783.99],
      };
      chimes[kind].forEach((hz, index) => note(hz, index * .065, .18, .031 - index * .003));
    } catch { /* Sound is optional. */ }
  }

  function animatePassiveIncome() {
    if (document.visibilityState !== "visible" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const source = $("passive-rate").closest(".side-stat");
    const target = verity;
    if (!source || !target) return;
    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const startX = from.left + from.width / 2;
    const startY = from.top + from.height / 2;
    const endX = to.left + to.width / 2;
    const endY = to.top + to.height / 2;

    for (let i = 0; i < 3; i += 1) {
      const particle = document.createElement("span");
      particle.className = `passive-particle${i ? " passive-particle-dot" : ""}`;
      particle.textContent = i ? "•" : "✦";
      particle.setAttribute("aria-hidden", "true");
      document.body.append(particle);
      const offset = (i - 1) * 8;
      const transform = (fraction, scale, rotation) =>
        "translate(" + (startX + (endX - startX) * fraction + offset) + "px, " +
        (startY + (endY - startY) * fraction + offset) + "px) translate(-50%, -50%) scale(" + scale + ") rotate(" + rotation + "deg)";
      const animation = particle.animate([
        { opacity: 0, transform: transform(0, .35, 0) },
        { opacity: 1, transform: transform(.25, 1, 0) },
        { opacity: 0, transform: transform(1, .25, 220) },
      ], { duration: 720 + i * 70, delay: i * 55, easing: "cubic-bezier(.2,.72,.25,1)" });
      animation.onfinish = () => particle.remove();
    }
  }

  verity.addEventListener("click", clickVerity);
  $("activate-click-boost").addEventListener("click", requestClickBoost);
  document.addEventListener("contextmenu", (event) => event.preventDefault());
  document.addEventListener("dragstart", (event) => {
    if (event.target instanceof HTMLImageElement) event.preventDefault();
  });
  $("form-ad-dialog").addEventListener("cancel", (event) => event.preventDefault());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelFormAdPrompt?.();
    syncGameplay();
  });
  window.addEventListener("pagehide", save);
  verity.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); clickVerity(); } });
  for (const [key, def] of Object.entries(upgradeDefs)) $(def.buttonId).addEventListener("click", () => buy(key));
  const settingsDialog = $("settings-dialog");
  let revealTimer;
  function revealForm() {
    const banner = $("reveal");
    const form = forms[state.form];
    banner.dataset.form = state.form;
    banner.querySelector("img").src = "assets/verity/" + form.art;
    banner.querySelector("strong").textContent = t(form.name);
    banner.querySelector("span").textContent = t(form.message);
    banner.hidden = false;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      banner.animate([{opacity:0,scale:".85"},{opacity:1,scale:"1.05"},{opacity:1,scale:"1"}],{duration:440});
      $("verity-art").animate([{filter:"brightness(1.45)",scale:"1.12"},{scale:"1"}],{duration:470});
    }
    playSound("evolution");
    clearTimeout(revealTimer);
    revealTimer = window.setTimeout(() => { banner.hidden = true; }, 2200);
  }
  function openDialog(id) { $(id).showModal(); syncGameplay(); }
  const portraitLayout = window.matchMedia("(max-width: 760px) and (orientation: portrait)");
  const mobileShop = $("mobile-shop");
  const shopPanel = $("shop-panel");
  const shopToast = $("toast");
  function syncShopLayout() {
    if (portraitLayout.matches) {
      mobileShop.append(shopPanel);
      $("shop-open").parentElement.prepend($("gift-open"));
      $("play-zone").append(shopToast);
    } else {
      if (mobileShop.open) mobileShop.close();
      $("game-shell").append(shopPanel);
      $("shop-title").parentElement.after($("gift-open"));
      shopPanel.append(shopToast);
    }
  }
  $("shop-open").addEventListener("click", () => {
    if (portraitLayout.matches && !gameplayPaused()) {
      shopPanel.append(shopToast);
      openDialog("mobile-shop");
    }
  });
  $("shop-close").addEventListener("click", () => mobileShop.close());
  mobileShop.addEventListener("close", () => {
    if (portraitLayout.matches) $("play-zone").append(shopToast);
    syncGameplay();
  });
  mobileShop.addEventListener("click", event => { if (event.target === mobileShop) mobileShop.close(); });
  portraitLayout.addEventListener("change", syncShopLayout);
  syncShopLayout();
  for (const id of ["album", "gift"]) {
    $(id).addEventListener("close", syncGameplay);
    document.querySelector(`[data-close="${id}"]`).onclick = () => $(id).close();
  }
  function selectSkin(value) { state.skin = value; save(); render(); $("album").close(); }
  $("auto-skin").onclick = () => selectSkin(0);
  $("album-open").onclick = () => {
    $("album-count").textContent = translate`Открыто ${state.form + 1} из ${forms.length}. Выбери внешность Верити.`;
    const grid = $("album-grid");
    grid.replaceChildren();
    forms.forEach((form, index) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.disabled = index > state.form;
      const pic = document.createElement("img");
      pic.alt = "";
      pic.loading = "lazy";
      pic.src = "assets/verity/" + form.art;
      tile.setAttribute("aria-pressed", String(!tile.disabled && index === (state.skin ? state.skin - 1 : state.form)));
      tile.append(pic, tile.disabled ? "???" : t(form.name));
      tile.onclick = () => selectSkin(index + 1);
      grid.append(tile);
    });
    openDialog("album");
  };
  function giftValue() { return 100 * 5 ** state.giftsClaimed; }
  $("gift-open").onclick = () => {
    settlePassiveIncome();
    if (gameplayPaused()) return;
    const form = forms[(state.giftsClaimed + 1) * 5 - 1];
    if (!form || state.giftsClaimed >= Math.floor((state.form + 1) / 5)) return;
    const energy = giftValue();
    const rate = Math.ceil(energy / 40);
    $("gift-form-name").textContent = t(form.name);
    $("gift-form-art").src = "assets/verity/" + form.art;
    $("gift-energy-value").textContent = translate`+${format(energy)} энергии`;
    $("gift-income-value").textContent = translate`+${format(rate)} энергии/сек`;
    $("gift-income-detail").textContent = state.giftSeconds > 0
      ? t("Начнётся после текущих бонусов")
      : translate`За минуту: ${format(rate * 60)} энергии`;
    openDialog("gift");
  };
  function claimGift(income) {
    if (!$("gift").open || state.giftsClaimed >= Math.floor((state.form + 1) / 5)) return;
    const value = giftValue();
    state.giftsClaimed++;
    if (income) {
      const rate = Math.ceil(value / 40);
      if (state.giftSeconds > 0) state.giftQueue = [...state.giftQueue, rate];
      else {
        state.giftRate = rate;
        state.giftSeconds = 60;
      }
    } else grantEnergy(value, false, false);
    save(); render(); $("gift").close();
    playSound("gift");
    showToast(income ? t("Пассивный доход усилен!") : translate`Подарок: +${format(value)} энергии!`);
  }
  $("gift-energy").onclick = () => claimGift(false);
  $("gift-income").onclick = () => claimGift(true);
  $("settings-button").addEventListener("click", () => { settingsDialog.showModal(); syncGameplay(); });
  settingsDialog.addEventListener("close", syncGameplay);
  $("sound-toggle").addEventListener("click", () => {
    state.sound = !state.sound;
    render(); save();
  });
  $("close-settings").addEventListener("click", () => settingsDialog.close());
  for (const button of languageButtons) {
    button.addEventListener("click", () => {
      preferredLanguage = button.dataset.language;
      try { localStorage.setItem(languageKey, preferredLanguage); } catch { /* Storage may be unavailable. */ }
      setLanguage(preferredLanguage);
    });
  }
  settingsDialog.addEventListener("click", (event) => { if (event.target === settingsDialog) settingsDialog.close(); });
  $("reset-progress").addEventListener("click", () => {
    if (!window.confirm(t("Сбросить весь прогресс и начать заново?"))) return;
    state = { ...initial, lastSeen: Date.now() }; sunAlarmClock = 0; yawnChargeClock = 0;
    clearTimeout(streakTimer);
    streak = 0;
    lastClickAt = null;
    boostDeadline = 0;
    lastPassiveTick = gameplayNow();
    schedulePassiveIncome();
    sparkClock = 0;
    signalSparkClock = 0;
    reserveIdleTicks = 0;
    removeSpark();
    save(); render(); settingsDialog.close(); showToast(t("Прогресс сброшен"));
  });
  function schedulePassiveIncome() {
    clearTimeout(passiveTimer);
    if (gameplayPaused()) return;
    const remaining = 1000 - (gameplayNow() - lastPassiveTick);
    passiveTimer = window.setTimeout(() => {
      settlePassiveIncome();
      render();
      schedulePassiveIncome();
    }, Math.max(1, Math.ceil(remaining)));
  }
  function settlePassiveIncome() {
    const passiveTime = gameplayNow();
    let earnedPassiveEnergy = false;
    while (passiveTime - lastPassiveTick >= 1000 && !gameplayPaused()) {
      lastPassiveTick += 1000;
      const passiveGain = passiveRate() + activeGiftRate();
      if (state.giftSeconds > 0 && --state.giftSeconds === 0) {
        state.giftRate = state.giftQueue[0] ?? 0;
        if (state.giftRate > 0) {
          state.giftQueue = state.giftQueue.slice(1);
          state.giftSeconds = 60;
        }
      }
      if (passiveGain > 0) {
        grantEnergy(passiveGain, false, false);
        if (currentTarget() !== null) state.formProgress += passiveFormPoints(passiveGain);
        advanceForms();
        earnedPassiveEnergy = true;
      }
    }
    if (earnedPassiveEnergy) {
      animatePassiveIncome();
      save();
    }
  }
  window.setInterval(() => {
    if (gameplayPaused()) return;
    if (state.orbitReserveLevel > 0 && state.orbitStationLevel > 0) {
      reserveIdleTicks = Math.min(3, reserveIdleTicks + 1);
      if (reserveIdleTicks === 3) state.reserveTicks = Math.min(reserveChargeTime, state.reserveTicks + 1);
    }
    render();
    if (gameplayPaused()) return;
    if (state.sunAlarmLevel > 0) {
      sunAlarmClock += 1;
      const alarmEvery = Math.max(20, 60 - state.sunAlarmLevel * 4);
      if (sunAlarmClock >= alarmEvery) {
        sunAlarmClock = 0;
        const alarmBonus = Math.max(10, Math.floor((passiveRate() * 10 + unboostedPower()) * (1 + state.sunAlarmLevel * 0.05)));
        grantEnergy(alarmBonus);
        showToast(translate`Солнечный будильник! +${format(alarmBonus)} энергии`);
        render(); save();
      }
    }
    if (state.yawnBatteryLevel > 0 && streak === 0 && lastClickAt === null) {
      yawnChargeClock += 1;
      const chargeEvery = Math.max(2, 10 - (state.yawnBatteryLevel - 1) * 0.8);
      const chargeCap = Math.ceil(state.yawnBatteryLevel / 2);
      if (yawnChargeClock >= chargeEvery) {
        yawnChargeClock = 0;
        if (state.yawnCharges < chargeCap) {
          state.yawnCharges += 1;
          showToast(translate`Батарейка заряжена: ${state.yawnCharges}/${chargeCap}`);
          render(); save();
        }
      }
    } else {
      yawnChargeClock = 0;
    }
    if (state.signalSparkLevel > 0 && currentTarget() !== null) {
      signalSparkClock = Math.min(signalInterval, signalSparkClock + 1);
      if (signalSparkClock >= signalInterval && !activeSpark && canSpawnSignalSpark()) {
        signalSparkClock = 0;
        spawnSpark(true);
      }
    }
    if (state.sparkLevel > 0 && !activeSpark) {
      sparkClock += 1;
      const waitSeconds = Math.max(12, 32 - state.sparkLevel * 2);
      if (sparkClock >= waitSeconds) { sparkClock = 0; spawnSpark(); }
    }
  }, 1000);
  // Apply any offline earnings (or saved overflow) before drawing the form meter.
  captureStaticTranslations();
  advanceForms(0, offlineAward > 0);
  save();
  setLanguage(preferredLanguage);
  void startGame();
})();
