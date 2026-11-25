(() => {
  // Очки, необходимые для следующей формы. Первые формы открываются быстро,
  // после 12-й цель растёт постепенно, чтобы прохождение всей игры заняло около двух часов.
  const formGoals = [10, 25, 50, 100, 200, 400, 600, 1100, 1900, 3200, 5200,
    30000, 100000, 250000, 550000, 1000000, 1600000, 2300000, 3300000];
  const forms = [
    { name: "Обычный Верити", message: "Первая форма открыта", art: "forms/verity-01.png" },
    { name: "Светлый Верити", message: "Верити поймал солнечный блик", art: "forms/verity-02.png" },
    { name: "Золотой Верити", message: "Верити стал золотистым", art: "forms/verity-03.png" },
    { name: "Янтарный Верити", message: "Появился первый зуб", art: "forms/verity-04.png" },
    { name: "Медовый Верити", message: "Улыбка становится шире", art: "forms/verity-05.png" },
    { name: "Оранжевый Верити", message: "Верити уже не скрывает зубы", art: "forms/verity-06.png" },
    { name: "Коралловый Верити", message: "Открыта коралловая форма", art: "forms/verity-07.png" },
    { name: "Розовый Верити", message: "Верити нахмурился", art: "forms/verity-08.png" },
    { name: "Фуксия Верити", message: "Улыбка стала ярче", art: "forms/verity-09.png" },
    { name: "Малиновый Верити", message: "Малиновая ухмылка открыта", art: "forms/verity-10.png" },
    { name: "Пурпурный Верити", message: "Верити показал все зубы", art: "forms/verity-11.png" },
    { name: "Сиреневый Верити", message: "Фиолетовая форма открыта", art: "forms/verity-12.png" },
    { name: "Тёмно-фиолетовый Верити", message: "Взгляд стал хитрее", art: "forms/verity-13.png" },
    { name: "Индиго Верити", message: "Открылась зубастая форма", art: "forms/verity-14.png" },
    { name: "Радужный Верити", message: "Верити засиял всеми цветами", art: "forms/verity-15.png" },
    { name: "Алый Верити", message: "Верити раскалился", art: "forms/verity-16.png" },
    { name: "Лавовый Верити", message: "Лава пробудилась", art: "forms/verity-17.png" },
    { name: "Золотое ядро", message: "Внутри Верити вспыхнуло золото", art: "forms/verity-18.png" },
    { name: "Электрический Верити", message: "Верити зарядился энергией", art: "forms/verity-19.png" },
    { name: "Перламутровый Верити", message: "Открыта финальная форма!", art: "forms/verity-20.png" },
  ];
  const pinkVerityIndex = forms.findIndex(({ name }) => name === "Розовый Верити");
  const earlyClickPowerLimit = 10;
  const clickPowerGains = [1, 1, 1, 1, 1, 2, 2, 3, 3, 4, 4, 5, 6, 6, 10];
  const clickUpgradeBaseCosts = [25, 75, 120, 180, 300];
  const generalUpgradePriceMultiplier = 1.1;
  const upgradeDefs = {
    clickLevel: { base: 25, growth: 1.5, maxLevel: 15, levelId: "click-upgrade-level", costId: "click-upgrade-cost", buttonId: "buy-click" },
    passiveLevel: { base: 80, growth: 1.6, levelId: "passive-upgrade-level", costId: "passive-upgrade-cost", buttonId: "buy-passive" },
    critLevel: { base: 160, growth: 1.7, levelId: "crit-upgrade-level", costId: "crit-upgrade-cost", buttonId: "buy-crit" },
    comboLevel: { base: 120, growth: 1.6, levelId: "combo-upgrade-level", costId: "combo-upgrade-cost", buttonId: "buy-combo" },
    sparkLevel: { base: 220, growth: 1.7, levelId: "spark-upgrade-level", costId: "spark-upgrade-cost", buttonId: "buy-spark" },
    resonanceLevel: { base: 350, growth: 1.45, maxLevel: 7, levelId: "resonance-upgrade-level", costId: "resonance-upgrade-cost", buttonId: "buy-resonance" },
    formLevel: { base: 500, growth: 1.45, maxLevel: 5, levelId: "form-upgrade-level", costId: "form-upgrade-cost", buttonId: "buy-form" },
    offlineLevel: { base: 650, growth: 1.45, maxLevel: 5, levelId: "offline-upgrade-level", costId: "offline-upgrade-cost", buttonId: "buy-offline" },
    discountLevel: { base: 900, growth: 1.45, maxLevel: 10, levelId: "discount-upgrade-level", costId: "discount-upgrade-cost", buttonId: "buy-discount", effectId: "discount-upgrade-effect" },
    questBonusLevel: { base: 1200, growth: 1.45, maxLevel: 10, levelId: "quest-bonus-level", costId: "quest-bonus-cost", buttonId: "buy-quest-bonus", effectId: "quest-bonus-effect" },
    formSpringLevel: { base: 1600, growth: 1.45, maxLevel: 10, levelId: "form-spring-level", costId: "form-spring-cost", buttonId: "buy-form-spring", effectId: "form-spring-effect" },
    streakTimeLevel: { base: 2000, growth: 1.45, maxLevel: 10, levelId: "streak-time-level", costId: "streak-time-cost", buttonId: "buy-streak-time", effectId: "streak-time-effect" },
    critPowerLevel: { base: 2400, growth: 1.45, maxLevel: 10, levelId: "crit-power-level", costId: "crit-power-cost", buttonId: "buy-crit-power", effectId: "crit-power-effect" },
    evolutionBonusLevel: { base: 3000, growth: 1.45, maxLevel: 7, levelId: "evolution-bonus-level", costId: "evolution-bonus-cost", buttonId: "buy-evolution-bonus", effectId: "evolution-bonus-effect" },
    sparkVacuumLevel: { base: 3600, growth: 1.45, maxLevel: 5, levelId: "spark-vacuum-level", costId: "spark-vacuum-cost", buttonId: "buy-spark-vacuum", effectId: "spark-vacuum-effect" },
    beeTurboLevel: { base: 4500, growth: 1.45, maxLevel: 10, levelId: "bee-turbo-level", costId: "bee-turbo-cost", buttonId: "buy-bee-turbo", effectId: "bee-turbo-effect" },
    sunAlarmLevel: { base: 5500, growth: 1.45, maxLevel: 7, levelId: "sun-alarm-level", costId: "sun-alarm-cost", buttonId: "buy-sun-alarm", effectId: "sun-alarm-effect" },
    echoClickLevel: { base: 7000, growth: 1.45, maxLevel: 10, levelId: "echo-click-level", costId: "echo-click-cost", buttonId: "buy-echo-click", effectId: "echo-click-effect" },
    yawnBatteryLevel: { base: 8500, growth: 1.45, maxLevel: 5, levelId: "yawn-battery-level", costId: "yawn-battery-cost", buttonId: "buy-yawn-battery", effectId: "yawn-battery-effect" },
    fanfareLevel: { base: 11000, growth: 1.45, maxLevel: 5, levelId: "fanfare-level", costId: "fanfare-cost", buttonId: "buy-fanfare", effectId: "fanfare-effect" },
  };
  const maxUpgradeLevel = 10;
  const maxLevelFor = (kind) => upgradeDefs[kind].maxLevel ?? maxUpgradeLevel;
  const upgradeOrder = Object.keys(upgradeDefs);
  const storageKey = "verity-clicker-economy-v2";
  const initial = { clicks: 0, coins: 0, form: 0, formProgress: 0, formProgressVersion: 2, questIndex: 0, questProgress: 0, clickLevel: 0, passiveLevel: 0, critLevel: 0, comboLevel: 0, sparkLevel: 0, resonanceLevel: 0, formLevel: 0, offlineLevel: 0, discountLevel: 0, questBonusLevel: 0, formSpringLevel: 0, streakTimeLevel: 0, critPowerLevel: 0, evolutionBonusLevel: 0, sparkVacuumLevel: 0, beeTurboLevel: 0, sunAlarmLevel: 0, echoClickLevel: 0, yawnBatteryLevel: 0, yawnCharges: 0, fanfareLevel: 0, sound: false, lastSeen: Date.now() };
  let offlineAward = 0;
  let state = load();
  let toastTimer;
  let audioContext = null;
  let sparkClock = 0;
  let sunAlarmClock = 0;
  let yawnChargeClock = 0;
  let activeSpark = null;
  const baseStreakWindowMs = 1500;
  let streak = 0;
  let lastClickAt = 0;
  let streakTimer;
  const $ = (id) => document.getElementById(id);
  const verity = $("verity");

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (!saved || typeof saved !== "object") return { ...initial };
      const next = { ...initial };
      for (const key of Object.keys(initial)) {
        if (key === "sound") next[key] = Boolean(saved[key]);
        else if (key === "lastSeen") next[key] = Math.max(0, Number(saved[key]) || Date.now());
        else if (key === "formProgress") next[key] = Math.max(0, Number(saved[key]) || 0);
        else next[key] = Math.max(0, Math.floor(Number(saved[key]) || 0));
      }
      for (const key of Object.keys(upgradeDefs)) next[key] = Math.min(maxLevelFor(key), next[key]);
      next.yawnCharges = Math.min(next.yawnCharges, Math.ceil(next.yawnBatteryLevel / 2));
      if (!Number.isFinite(Number(saved.formProgress))) next.formProgress = next.clicks;
      if ((Number(saved.formProgressVersion) || 0) < 2) {
        // Earlier versions counted energy as form points, so upgraded clicks
        // could skip the intended number of taps on the first forms.
        if (next.form < 5) next.formProgress = 0;
        next.formProgressVersion = 2;
      }
      next.form = Math.min(forms.length - 1, next.form);
      if (next.offlineLevel > 0 && next.passiveLevel > 0) {
        const hoursCap = next.offlineLevel;
        const elapsed = Math.min(hoursCap * 3600, Math.max(0, (Date.now() - next.lastSeen) / 1000));
        offlineAward = Math.floor(elapsed * passiveRateFor(next.passiveLevel) * (1 + next.beeTurboLevel * 0.05));
        next.coins += offlineAward;
        next.formProgress += offlineAward;
      }
      next.lastSeen = Date.now();
      return next;
    } catch { return { ...initial }; }
  }
  function save() {
    state.lastSeen = Date.now();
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
  function advanceForms() {
    let evolved = false;
    while (currentTarget() !== null && state.formProgress >= currentTarget()) {
      state.formProgress = 0;
      state.form = Math.min(forms.length - 1, state.form + 1);
      evolved = true;
      if (state.evolutionBonusLevel > 0) {
        const bonus = state.evolutionBonusLevel * (20 + state.form * 10);
        state.coins += bonus;
      }
    }
    if (evolved) {
      showToast(forms[state.form].message);
      animateEvolution();
    }
    return evolved;
  }
  function passiveRateFor(level) {
    const pairs = Math.floor(level / 2);
    return level % 2 ? (pairs + 1) ** 2 : pairs * (pairs + 1);
  }
  function passiveRate() { return passiveRateFor(state.passiveLevel) * (1 + state.beeTurboLevel * 0.05); }
  function powerForClickLevel(clickLevel) {
    const clickBonus = clickPowerGains.slice(0, clickLevel).reduce((total, gain) => total + gain, 0);
    const basePower = 1 + clickBonus + state.form * state.formLevel + Math.floor(passiveRate() / 5) * state.resonanceLevel;
    return Math.floor(basePower * (1 + (state.form + 1) * state.fanfareLevel * 0.02));
  }
  function power() {
    const calculatedPower = powerForClickLevel(state.clickLevel);
    return state.form < pinkVerityIndex ? Math.min(earlyClickPowerLimit, calculatedPower) : calculatedPower;
  }
  function clickUpgradeBlocked() {
    return state.form < pinkVerityIndex && powerForClickLevel(state.clickLevel + 1) > earlyClickPowerLimit;
  }
  function clickUpgradeGain() { return clickPowerGains[state.clickLevel] ?? 0; }
  function streakWindowMs() { return baseStreakWindowMs + state.streakTimeLevel * 150; }
  function critMultiplier() { return 4 + state.critPowerLevel * 0.5; }
  function questReward(quest) { return Math.floor(quest.reward * (1 + state.questBonusLevel * 0.1)); }
  function price(kind) {
    const def = upgradeDefs[kind];
    const upgradeNumber = upgradeOrder.indexOf(kind) + 1;
    const lateGameMultiplier = upgradeNumber >= 15 ? 1.5 : upgradeNumber >= 10 ? 1.3 : 1;
    if (kind === "clickLevel") {
      const level = state.clickLevel;
      const baseCost = level < clickUpgradeBaseCosts.length
        ? clickUpgradeBaseCosts[level]
        : 300 * 1.5 ** (level - 4);
      return Math.max(1, Math.floor(baseCost * (1 - state.discountLevel * 0.02)));
    }
    const levelGrowth = kind === "resonanceLevel" ? 1.5 : def.growth;
    const raw = def.base * levelGrowth ** state[kind];
    return Math.max(1, Math.floor(raw * generalUpgradePriceMultiplier * lateGameMultiplier * (1 - state.discountLevel * 0.02)));
  }
  function isUpgradeUnlocked(kind) {
    const index = upgradeOrder.indexOf(kind);
    return index <= 0 || state[kind] > 0 || state[upgradeOrder[index - 1]] > 0;
  }
  function format(value) { return new Intl.NumberFormat("ru-RU").format(value); }
  function formatCompact(value) {
    return value < 1000 ? format(value) : new Intl.NumberFormat("ru-RU", { notation: "compact", maximumFractionDigits: 2 }).format(value);
  }
  function pointWord(value) {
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
    return { goal: Math.min(50, 30 + tier * 5), reward: 100 + tier * 20 };
  }
  function currentQuest() { return questFor(state.questIndex); }

  function render() {
    $("coins").textContent = format(Math.floor(state.coins));
    const soundButton = $("sound-toggle");
    soundButton.setAttribute("aria-pressed", String(state.sound));
    soundButton.setAttribute("aria-label", state.sound ? "Выключить звук" : "Включить звук");
    soundButton.title = state.sound ? "Выключить звук" : "Включить звук";
    $("click-power").textContent = format(power());
    $("passive-rate").textContent = format(passiveRate());
    $("click-upgrade-effect").textContent = state.clickLevel >= maxLevelFor("clickLevel")
      ? "Максимальный уровень"
      : clickUpgradeBlocked()
        ? `Предел +${earlyClickPowerLimit} до Розового Верити`
        : `+${clickUpgradeGain()} к силе клика`;
    $("passive-upgrade-effect").textContent = state.passiveLevel >= maxLevelFor("passiveLevel")
      ? "Максимальный уровень"
      : `+${Math.ceil((state.passiveLevel + 1) / 2)} энергия/сек`;
    const nextEffects = {
      discountLevel: `Скидка ${Math.min(20, (state.discountLevel + 1) * 2)}% на улучшения`,
      questBonusLevel: `Награда задания +${(state.questBonusLevel + 1) * 10}%`,
      formSpringLevel: `Прогресс формы +${(state.formSpringLevel + 1) * 5}% за клик`,
      streakTimeLevel: `Серия держится ещё ${(state.streakTimeLevel + 1) * 0.15} сек`,
      critPowerLevel: `Критический клик ×${(4 + (state.critPowerLevel + 1) * 0.5).toFixed(1)}`,
      evolutionBonusLevel: `+${format(20 * (state.form + 1) + 10 * state.form * (state.form + 1) / 2)} энергии за открытые формы`,
      sparkVacuumLevel: `Искра соберётся за ${Math.max(2, 7 - state.sparkVacuumLevel * 0.5).toFixed(1)} сек`,
      beeTurboLevel: `Пассивный доход +${(state.beeTurboLevel + 1) * 5}%`,
      sunAlarmLevel: `Солнечный бонус каждые ${Math.max(20, 60 - (state.sunAlarmLevel + 1) * 4)} сек`,
      echoClickLevel: `Шанс эхо-клика ${Math.min(20, (state.echoClickLevel + 1) * 2)}%`,
      yawnBatteryLevel: `Заряды ${state.yawnCharges}/${Math.ceil(state.yawnBatteryLevel / 2)} · каждый даёт +10% к клику`,
      fanfareLevel: `+${(state.form + 1) * 2}% к клику за открытые формы`,
    };
    for (const [key, effect] of Object.entries(nextEffects)) {
      const def = upgradeDefs[key];
      const el = document.getElementById(def.effectId);
      if (el) el.textContent = state[key] >= maxLevelFor(key) ? "Максимальный уровень" : effect;
    }
    $("form-name").textContent = forms[state.form].name;
    verity.className = `verity level-${state.form}`;
    $("game-shell").className = `game-shell theme-${state.form}`;
    $("play-zone").className = `play-zone theme-${state.form}`;
    $("character-hint").hidden = state.clicks >= 10;
    const art = `assets/verity/${forms[state.form].art}`;
    if ($("verity-art").getAttribute("src") !== art) $("verity-art").setAttribute("src", art);
    document.querySelectorAll("[data-bg-verity]").forEach((img) => {
      if (img.getAttribute("src") !== art) img.setAttribute("src", art);
    });
    const target = currentTarget();
    $("progress-text").textContent = target === null
      ? "Все формы открыты"
      : `${formatCompact(state.formProgress)} / ${formatCompact(target)} ${pointWord(target)}`;
    const quest = currentQuest();
    $("quest-goal").textContent = quest.goal;
    $("quest-total").textContent = quest.goal;
    $("quest-reward").textContent = format(questReward(quest));
    $("quest-count").textContent = state.questProgress;
    $("quest-fill").style.width = `${state.questProgress / quest.goal * 100}%`;
    $("streak-count").textContent = `×${streak}`;
    for (const [key, def] of Object.entries(upgradeDefs)) {
      const levelCap = maxLevelFor(key);
      $(def.levelId).textContent = `${state[key]} / ${levelCap}`;
      $(def.costId).textContent = format(price(key));
      const unlocked = isUpgradeUnlocked(key);
      const maxed = state[key] >= levelCap;
      const card = document.querySelector(`[data-upgrade-key="${key}"]`);
      card?.classList.toggle("upgrade-locked", !unlocked);
      card?.classList.toggle("upgrade-maxed", maxed);
      const button = $(def.buttonId);
      const blockedByEarlyClickCap = key === "clickLevel" && clickUpgradeBlocked();
      button.disabled = !unlocked || maxed || blockedByEarlyClickCap || state.coins < price(key);
      button.querySelector("span").textContent = !unlocked ? "Закрыто" : maxed ? "Макс. уровень" : blockedByEarlyClickCap ? "Доступно на Розовом Верити" : "Купить";
      button.querySelector("b").hidden = !unlocked || maxed;
    }
  }

  function clickVerity() {
    const now = Date.now();
    streak = now - lastClickAt <= streakWindowMs() ? streak + 1 : 1;
    lastClickAt = now;
    yawnChargeClock = 0;
    clearTimeout(streakTimer);
    streakTimer = window.setTimeout(() => { streak = 0; lastClickAt = 0; render(); }, streakWindowMs());
    state.clicks += 1;
    const amount = power();
    const activeQuest = currentQuest();
    state.questProgress += 1;
    const questCompleted = state.questProgress >= activeQuest.goal;
    let questBonus = 0;
    if (questCompleted) {
      questBonus = questReward(activeQuest);
      state.questIndex += 1;
      state.questProgress = 0;
    }
    const isCrit = state.critLevel > 0 && Math.random() < Math.min(.35, state.critLevel * .05);
    const yawnBonus = state.yawnCharges > 0 ? Math.ceil(amount * 0.1) : 0;
    if (yawnBonus > 0) state.yawnCharges -= 1;
    const echoBonus = state.echoClickLevel > 0 && Math.random() < Math.min(.2, state.echoClickLevel * .02) ? Math.ceil(amount * .5) : 0;
    const clickReward = amount * (isCrit ? critMultiplier() : 1) + yawnBonus + echoBonus;
    grantEnergy(clickReward, false, false);
    // The click reward (including click power and click bonuses) advances the
    // form meter on every form. Track it here once, separately from coin grants.
    if (currentTarget() !== null) {
      state.formProgress += clickReward;
      if (state.formSpringLevel > 0) {
        state.formProgress += clickReward * state.formSpringLevel * 0.05;
      }
    }
    if (questBonus > 0) grantEnergy(questBonus, false, false);
    if (isCrit) showToast("Критический клик!");
    if (echoBonus > 0) showToast(`Эхо-клик! +${format(echoBonus)} энергии`);
    if (yawnBonus > 0) showToast(`Зевок-батарейка! +${format(yawnBonus)} энергии`);
    if (state.comboLevel > 0 && streak % 10 === 0) {
      const bonus = state.comboLevel * 10;
      grantEnergy(bonus, false);
      showToast(`Серия ×${streak}! +${format(bonus)} энергии`);
    }
    advanceForms();
    const burst = $("tap-burst");
    burst.textContent = `+${format(clickReward)}`;
    burst.classList.remove("pop"); void burst.offsetWidth; burst.classList.add("pop");
    verity.classList.add("pressed"); window.setTimeout(() => verity.classList.remove("pressed"), 110);
    if (state.sound) playTone();
    render(); save();
    if (questCompleted) showToast(`Задание выполнено! +${format(questReward(activeQuest))} энергии`);
  }

  function buy(kind) {
    if (!isUpgradeUnlocked(kind) || state[kind] >= maxLevelFor(kind)) return;
    if (kind === "clickLevel" && clickUpgradeBlocked()) return;
    const nextKey = upgradeOrder[upgradeOrder.indexOf(kind) + 1];
    const opensNext = nextKey && !isUpgradeUnlocked(nextKey);
    const cost = price(kind);
    if (state.coins < cost) return;
    state.coins -= cost; state[kind] += 1;
    const messages = {
      clickLevel: "Сила клика увеличена", passiveLevel: "Пассивный доход увеличен", critLevel: "Критический шанс увеличен",
      comboLevel: "Бонус серии увеличен", sparkLevel: "Искры стали ценнее", resonanceLevel: "Резонанс усилен",
      formLevel: "Новые формы дают больше силы", offlineLevel: "Запас энергии увеличен",
      discountLevel: "Скидка на улучшения выросла", questBonusLevel: "Награда за задания выросла",
      formSpringLevel: "Прогресс формы ускорен", streakTimeLevel: "Серия держится дольше",
      critPowerLevel: "Критический удар стал сильнее", evolutionBonusLevel: "Хлопушка подарила энергию",
      sparkVacuumLevel: "Пылесос настроен на искры", beeTurboLevel: "Пчёлы ускорились",
      sunAlarmLevel: "Будильник зарядился", echoClickLevel: "Эхо-клик стал вероятнее",
      yawnBatteryLevel: "Батарейка копит больше зарядов", fanfareLevel: "Фанфары усилили Верити",
    };
    if (kind === "sparkLevel" && !activeSpark) sparkClock = 2;
    if (kind === "evolutionBonusLevel") {
      const opened = state.form + 1;
      grantEnergy(20 * opened + 10 * opened * (opened - 1) / 2, false);
      advanceForms();
    }
    const nextCard = nextKey && document.querySelector(`[data-upgrade-key="${nextKey}"]`);
    showToast(opensNext && nextCard ? `Открыто: ${nextCard.querySelector(".upgrade-info h2").textContent}` : messages[kind]); render(); save();
  }
  function spawnSpark() {
    if (activeSpark || state.sparkLevel <= 0) return;
    const field = document.querySelector(".playfield");
    const spark = document.createElement("div");
    spark.className = "bonus-spark"; spark.textContent = "✧"; spark.setAttribute("role", "button"); spark.setAttribute("aria-label", "Собрать бонусную искру"); spark.tabIndex = 0;
    spark.style.left = `${18 + Math.random() * 64}%`; spark.style.top = `${22 + Math.random() * 48}%`;
    const collect = (event, automatic = false) => {
      event?.stopPropagation();
      if (activeSpark !== spark) return;
      clearTimeout(spark.autoTimer);
      grantEnergy(20 + state.sparkLevel * 15, true, false); spark.remove(); activeSpark = null;
      showToast(automatic ? "Искра сама прилетела!" : "Искра собрана!"); render(); save();
    };
    spark.addEventListener("click", collect);
    spark.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); collect(event); } });
    field.append(spark); activeSpark = spark;
    if (state.sparkVacuumLevel > 0) {
      const autoCollectMs = Math.max(2000, 7000 - (state.sparkVacuumLevel - 1) * 500);
      spark.autoTimer = window.setTimeout(() => collect(null, true), autoCollectMs);
    }
    window.setTimeout(() => { if (activeSpark === spark) { spark.remove(); activeSpark = null; } }, 9000);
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
  function playTone() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext ??= new AudioContextClass();
      if (audioContext.state === "suspended") void audioContext.resume();
      const now = audioContext.currentTime;
      const pitch = 760 * [0.97, 1, 1.035, 0.99, 1.055][state.clicks % 5];
      const layer = (type, startHz, endHz, volume, length) => {
        const oscillator = audioContext.createOscillator();
        const envelope = audioContext.createGain();
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(startHz, now);
        oscillator.frequency.exponentialRampToValueAtTime(endHz, now + length);
        envelope.gain.setValueAtTime(.0001, now);
        envelope.gain.linearRampToValueAtTime(volume, now + .003);
        envelope.gain.exponentialRampToValueAtTime(.0001, now + length);
        oscillator.connect(envelope).connect(audioContext.destination);
        oscillator.start(now);
        oscillator.stop(now + length + .01);
      };
      layer("sine", pitch, pitch * .985, .03, .28);
      layer("sine", pitch * 1.5, pitch * 1.48, .009, .18);
      layer("sine", pitch * 2.01, pitch * 1.98, .005, .21);
      layer("sine", pitch * 2.7, pitch * 2.66, .0025, .13);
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
      const animation = particle.animate([
        { left: `${startX + offset}px`, top: `${startY + offset}px`, opacity: 0, transform: "translate(-50%, -50%) scale(.35)" },
        { left: `${startX + (endX - startX) * .25 + offset}px`, top: `${startY + (endY - startY) * .25 + offset}px`, opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
        { left: `${endX + offset}px`, top: `${endY + offset}px`, opacity: 0, transform: "translate(-50%, -50%) scale(.25) rotate(220deg)" },
      ], { duration: 720 + i * 70, delay: i * 55, easing: "cubic-bezier(.2,.72,.25,1)" });
      animation.onfinish = () => particle.remove();
    }
  }

  verity.addEventListener("click", clickVerity);
  verity.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); clickVerity(); } });
  for (const [key, def] of Object.entries(upgradeDefs)) $(def.buttonId).addEventListener("click", () => buy(key));
  const settingsDialog = $("settings-dialog");
  $("settings-button").addEventListener("click", () => settingsDialog.showModal());
  $("sound-toggle").addEventListener("click", () => {
    state.sound = !state.sound;
    render(); save();
    if (state.sound) playTone();
  });
  $("close-settings").addEventListener("click", () => settingsDialog.close());
  settingsDialog.addEventListener("click", (event) => { if (event.target === settingsDialog) settingsDialog.close(); });
  $("reset-progress").addEventListener("click", () => {
    if (!window.confirm("Сбросить весь прогресс и начать заново?")) return;
    state = { ...initial, lastSeen: Date.now() }; sunAlarmClock = 0; yawnChargeClock = 0;
    if (activeSpark) activeSpark.remove(); activeSpark = null;
    save(); render(); settingsDialog.close(); showToast("Прогресс сброшен");
  });
  window.setInterval(() => {
    const passiveGain = passiveRate();
    if (passiveGain > 0) {
      grantEnergy(passiveGain);
      animatePassiveIncome(); render(); save();
    }
    if (state.sunAlarmLevel > 0) {
      sunAlarmClock += 1;
      const alarmEvery = Math.max(20, 60 - state.sunAlarmLevel * 4);
      if (sunAlarmClock >= alarmEvery) {
        sunAlarmClock = 0;
        const alarmBonus = Math.max(10, Math.floor((passiveRate() * 10 + power()) * (1 + state.sunAlarmLevel * 0.05)));
        grantEnergy(alarmBonus);
        showToast(`Солнечный будильник! +${format(alarmBonus)} энергии`);
        render(); save();
      }
    }
    if (state.yawnBatteryLevel > 0 && streak === 0 && lastClickAt === 0) {
      yawnChargeClock += 1;
      const chargeEvery = Math.max(2, 10 - (state.yawnBatteryLevel - 1) * 0.8);
      const chargeCap = Math.ceil(state.yawnBatteryLevel / 2);
      if (yawnChargeClock >= chargeEvery) {
        yawnChargeClock = 0;
        if (state.yawnCharges < chargeCap) {
          state.yawnCharges += 1;
          showToast(`Батарейка заряжена: ${state.yawnCharges}/${chargeCap}`);
          render(); save();
        }
      }
    } else {
      yawnChargeClock = 0;
    }
    if (state.sparkLevel > 0 && !activeSpark) {
      sparkClock += 1;
      const waitSeconds = Math.max(12, 32 - state.sparkLevel * 2);
      if (sparkClock >= waitSeconds) { sparkClock = 0; spawnSpark(); }
    }
  }, 1000);
  // Apply any offline earnings (or saved overflow) before drawing the form meter.
  advanceForms();
  render();
  if (offlineAward > 0) showToast(`Пока тебя не было: +${format(offlineAward)} энергии`);
})();
