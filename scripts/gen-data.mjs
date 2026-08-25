#!/usr/bin/env node
/**
 * ============================================================
 * GEN-DATA — генератор данных (пресеты, оружие)
 * Создаёт src/data/gen/genPresets.ts и genWeapons.ts
 * Запуск: node scripts/gen-data.mjs
 * ============================================================
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src", "data", "gen");
mkdirSync(OUT, { recursive: true });

/* Детерминированный PRNG для воспроизводимости генерации */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(20260825);
const ri = (min, max) => Math.floor(rnd() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

/* ============================================================
   GEN PRESETS — 60 пресетов казахстанских игроков
   ============================================================ */
function genPresets() {
  const nicks = [
    "Zhasulan", "AlmazFF", "Nurbek", "AsetPro", "DaniyarGG", "Ermek", "KairatFF", "SultanX",
    "Miras", "Bekzat", "Aruzhan", "Dias", "Zhanibek", "Talgat", "Erzhan", "Adilet",
    "Nurlan", "Bauyrzhan", "Serik", "Daulet", "RuslanKZ", "TimurFF", "Alikhan", "Nariman",
    "Samat", "Yerlan", "Zangar", "Askar", "Maksat", "Olzhas", "Zhandos", "Ayan",
    "Dastan", "Merey", "Sanzhar", "Aibar", "Kuanysh", "Nurzhan", "Galym", "Arman",
    "Zhomart", "Ilyas", "Saken", "Rauan", "Yedil", "Bolat", "Danial", "Alik",
    "Temirlan", "Sagyn", "Eraly", "AmirKZ", "Nursultan", "Akezhan", "Beksultan", "Madina",
    "Zere", "Aisulu", "Inkar", "Kamila",
  ];
  const tags = [
    "Топ-50 CS Ranked", "Грандмастер BR", "Стример Twitch", "Киберспортсмен KZ",
    "Клатч-мастер", "Рашер клана", "Снайпер-мейн", "Топ-100 Heroic",
    "Капитан сквада", "Турнирный игрок", "Контент-мейкер", "Соло-волк",
  ];
  const devices = [
    "iPhone 15 Pro Max", "iPhone 14 Pro", "iPhone 13", "iPhone 12",
    "iPad Pro M4", "iPad Air", "iPad 10", "iPad Mini",
    "Samsung S24 Ultra", "Samsung S23", "Samsung A55", "Poco F6",
    "Poco X6 Pro", "Redmi Note 13 Pro", "ROG Phone 8", "ROG Phone 7",
    "OnePlus 12", "Realme GT 6", "Xiaomi 14T", "Infinix GT 20 Pro",
  ];
  const descTemplates = [
    "Настройки отточены за {n} сезонов. Отлично сидят на {d}.",
    "Секретная сенса для {s}. Проверена в {n} матчах ранкеда.",
    "Комфортная база для {d}. Подходит для ежедневного гриндa.",
    "Любимая конфигурация для {s}. Стабильность в каждом файте.",
    "Откалибрована под {d}. Идеальна для долгих сессий.",
    "Собрана под {s} на {d}. Точность на всех дистанциях.",
  ];
  const styleNames = { aggressive: "агрессивной игры", sniper: "снайпинга", balanced: "универсальной игры", rusher: "раша" };

  const presets = [];
  for (let i = 0; i < 80; i++) {
    const style = pick(["aggressive", "sniper", "balanced", "rusher"]);
    const hud = pick(["2", "3", "4"]);
    const device = pick(devices);

    // Сенса зависит от стиля
    let general, redDot, scope2x, scope4x, sniper, freeLook;
    if (style === "aggressive") {
      general = ri(160, 200);
      redDot = clamp(general - ri(10, 25), 120, 200);
      scope2x = clamp(redDot - ri(15, 30), 100, 180);
      scope4x = clamp(scope2x - ri(15, 25), 80, 150);
      sniper = ri(70, 95);
      freeLook = ri(110, 150);
    } else if (style === "sniper") {
      general = ri(80, 110);
      redDot = clamp(general - ri(5, 15), 60, 110);
      scope2x = clamp(redDot - ri(5, 15), 55, 100);
      scope4x = clamp(scope2x - ri(8, 15), 45, 85);
      sniper = ri(30, 50);
      freeLook = ri(55, 80);
    } else if (style === "rusher") {
      general = ri(140, 175);
      redDot = clamp(general - ri(10, 20), 110, 170);
      scope2x = clamp(redDot - ri(15, 25), 90, 150);
      scope4x = clamp(scope2x - ri(15, 20), 70, 130);
      sniper = ri(60, 85);
      freeLook = ri(100, 135);
    } else {
      general = ri(95, 125);
      redDot = clamp(general - ri(3, 12), 80, 125);
      scope2x = clamp(redDot - ri(5, 12), 70, 115);
      scope4x = clamp(scope2x - ri(8, 15), 60, 100);
      sniper = ri(50, 70);
      freeLook = ri(65, 95);
    }

    const baseNick = i < nicks.length ? nicks[i] : `${nicks[i - nicks.length]}Jr`;
    const nick = baseNick;
    const gradientHues = [24, 189, 84, 262, 350, 45, 199, 345, 38, 239, 160, 174];
    const hue = gradientHues[i % gradientHues.length];
    const hue2 = gradientHues[(i + 4) % gradientHues.length];
    const desc = pick(descTemplates)
      .replace("{n}", String(ri(3, 12)))
      .replace("{d}", device)
      .replace("{s}", styleNames[style]);

    presets.push({
      id: `gen-${i + 1}-${nick.toLowerCase()}`,
      nick,
      tag: pick(tags),
      device,
      hud,
      style,
      rating: Math.round((4.1 + rnd() * 0.9) * 10) / 10,
      avatarGradient: `linear-gradient(135deg, hsl(${hue}, 92%, 68%), hsl(${hue2}, 85%, 48%))`,
      sens: { general, redDot, scope2x, scope4x, sniper, freeLook },
      description: desc,
    });
  }

  const lines = [
    "/**",
    " * GEN/PRESETS — сгенерировано scripts/gen-data.mjs",
    " * Коллекция из 80 пресетов игроков сообщества KZ.",
    " * Не редактируй вручную — перегенерируй: node scripts/gen-data.mjs",
    " */",
    "",
    'import type { Preset } from "../presets";',
    "",
    "export const GEN_PRESETS: Preset[] = [",
  ];
  for (const p of presets) {
    lines.push("  {");
    lines.push(`    id: "${p.id}",`);
    lines.push(`    nick: "${p.nick}",`);
    lines.push(`    tag: "${p.tag}",`);
    lines.push(`    device: "${p.device}",`);
    lines.push(`    hud: "${p.hud}",`);
    lines.push(`    style: "${p.style}",`);
    lines.push(`    rating: ${p.rating},`);
    lines.push(`    avatarGradient: "${p.avatarGradient}",`);
    lines.push(
      `    sens: { general: ${p.sens.general}, redDot: ${p.sens.redDot}, scope2x: ${p.sens.scope2x}, scope4x: ${p.sens.scope4x}, sniper: ${p.sens.sniper}, freeLook: ${p.sens.freeLook} },`,
    );
    lines.push(`    description: "${p.desc}",`);
    lines.push("  },");
  }
  lines.push("];");
  lines.push("");

  writeFileSync(join(OUT, "genPresets.ts"), lines.join("\n"));
  return { count: presets.length, lines: lines.length };
}

/* ============================================================
   GEN WEAPONS — 50 единиц оружия (реальные + сезонные)
   ============================================================ */
function genWeapons() {
  const base = [
    ["VSS", "Sniper", "Снайперская", "A", 55, 55, 80, 60, 10, 58, "Встроенный глушитель: враг не видит трассер. Идеал для стелса."],
    ["M14", "AR", "Штурмовая винтовка", "B", 63, 46, 78, 50, 15, 62, "Мощный полуавтомат. Каждый выстрел на вес золота."],
    ["AC80", "Sniper", "Снайперская", "B", 78, 40, 88, 40, 8, 52, "Быстрая перезарядка для снайперки. Двойной тап решает."],
    ["G36", "AR", "Штурмовая винтовка", "B", 52, 68, 71, 57, 30, 66, "Кучный спрей, слабоватый урон. Целься в голову."],
    ["AN94", "AR", "Штурмовая винтовка", "A", 59, 58, 73, 53, 30, 65, "Первые два выстрела без отдачи — используй бёрст."],
    ["KORD", "LMG", "Пулемёт", "B", 58, 72, 66, 25, 80, 39, "Спрей на подавление. Не беги с ним на штурм."],
    ["MAC-10", "SMG", "ПП", "B", 41, 90, 33, 63, 30, 81, "Поливалка ближнего боя. Магазин улетает мгновенно."],
    ["TMP", "SMG", "ПП", "C", 38, 82, 32, 65, 25, 80, "Компактный, но слабый. Только как запасной."],
    ["CG15", "Pistol", "Пистолет", "C", 36, 64, 44, 69, 15, 87, "Стартовый пистолет с быстрой перезарядкой."],
    ["M79", "SG", "Гранатомёт", "A", 95, 18, 55, 20, 1, 50, "Гранатомёт из аирдропа. Прямое попадание — гарантированный нокаут."],
    ["Treatment Gun", "AR", "Поддержка", "B", 40, 60, 60, 55, 20, 68, "Лечит союзников. В соло почти бесполезна."],
    ["Flamethrower", "SG", "Огнемёт", "A", 70, 65, 20, 30, 40, 45, "Поджигает врагов. Отлично против кемперов в домах."],
    ["M1917", "Pistol", "Пистолет", "C", 44, 50, 50, 60, 7, 84, "Надёжный револьвер. Хедшоты обязательны."],
    ["Charge Buster", "SG", "Дробовик", "B", 88, 40, 28, 38, 4, 68, "Заряженный выстрел пробивает стены. Неожиданный угол — твой козырь."],
    ["Plasma Gun", "AR", "Энергетика", "A", 62, 58, 72, 45, 25, 63, "Энергетические снаряды без отдачи. Сезонная легенда."],
    ["SMG-45", "SMG", "ПП", "B", 45, 80, 37, 66, 35, 78, "Сбалансированный ПП с магазином на 35."],
    ["Mosin", "Sniper", "Снайперская", "B", 92, 22, 94, 28, 5, 48, "Классическая винтовка с затвором. Урон почти как у AWM."],
    ["Dual UZI", "SMG", "ПП", "B", 40, 92, 30, 60, 40, 79, "Два ствола — двойной урон, двойной расход патронов."],
    ["Kar98k Scoped", "Sniper", "Снайперская", "A", 88, 26, 96, 30, 5, 51, "Улучшенная оптика в комплекте. Контроль дальних точек."],
    ["Golden AK", "AR", "Штурмовая винтовка", "S", 62, 56, 73, 52, 35, 64, "Лимитированная версия AK-47 с магазином на 35."],
    ["Shadow Blade", "Melee", "Холодное оружие", "A", 75, 58, 11, 100, 1, 89, "Кинжал с рывком. Молниеносный добивающий удар."],
    ["Hammer", "Melee", "Холодное оружие", "B", 72, 44, 10, 100, 1, 85, "Молот с широким ударом. Разбивает щиты."],
    ["Spear", "Melee", "Холодное оружие", "B", 68, 50, 13, 100, 1, 86, "Копьё бьёт дальше других мили-оружий."],
    ["Dual Katana", "Melee", "Холодное оружие", "S", 92, 66, 12, 100, 1, 91, "Двойной удар с комбо. Сезонный эксклюзив."],
    ["Axe", "Melee", "Холодное оружие", "C", 66, 46, 10, 100, 1, 84, "Простой топор. Лучше катаны, хуже пана."],
  ];

  // Добавляем вариации сезонных скинов (статы ± небольшие твики)
  const seasonal = [];
  const skinNames = ["Inferno", "Glacier", "Venom", "Royal", "Cyber", "Neon", "Shadow", "Golden", "Crimson", "Frost", "Volcano", "Titanium"];
  for (let i = 0; i < 40; i++) {
    const src = base[i % base.length];
    const skin = skinNames[i % skinNames.length];
    const dmg = clamp(src[4] + ri(-2, 2), 20, 100);
    const rate = clamp(src[5] + ri(-3, 3), 10, 100);
    seasonal.push([
      `${src[0]} ${skin}`,
      src[1],
      src[2],
      i % 5 === 0 ? "S" : i % 3 === 0 ? "A" : "B",
      dmg,
      rate,
      clamp(src[6] + ri(-3, 3), 10, 100),
      clamp(src[7] + ri(-5, 5), 10, 100),
      clamp(src[8] + ri(-3, 8), 1, 200),
      clamp(src[9] + ri(-4, 4), 20, 95),
      `Сезонный скин «${skin}». Косметика, но статы слегка отличаются от базовой версии.`,
    ]);
  }

  const all = [...base, ...seasonal];
  const lines = [
    "/**",
    " * GEN/WEAPONS — сгенерировано scripts/gen-data.mjs",
    " * 65 единиц оружия: реальный арсенал + сезонные скины.",
    " * Не редактируй вручную — перегенерируй: node scripts/gen-data.mjs",
    " */",
    "",
    'import type { Weapon } from "../weapons";',
    "",
    "export const GEN_WEAPONS: Weapon[] = [",
  ];
  for (const [name, className, classLabel, tier, dmg, rate, range, reload, mag, mobility, tip] of all) {
    lines.push("  {");
    lines.push(`    id: "${name.toLowerCase().replace(/\s+/g, "-")}",`);
    lines.push(`    name: "${name}",`);
    lines.push(`    className: "${className}",`);
    lines.push(`    classLabel: "${classLabel}",`);
    lines.push(`    tier: "${tier}",`);
    lines.push(`    stats: { damage: ${dmg}, rate: ${rate}, range: ${range}, reload: ${reload}, mag: ${mag}, mobility: ${mobility} },`);
    lines.push(`    tip: "${tip}",`);
    lines.push("  },");
  }
  lines.push("];");
  lines.push("");

  writeFileSync(join(OUT, "genWeapons.ts"), lines.join("\n"));
  return { count: all.length, lines: lines.length };
}

/* ============================================================
   RUN
   ============================================================ */
const presets = genPresets();
const weapons = genWeapons();
console.log("✅ gen-data завершён:");
console.log(`   genPresets.ts → ${presets.lines.toLocaleString("ru-RU")} строк (${presets.count} пресетов)`);
console.log(`   genWeapons.ts → ${weapons.lines.toLocaleString("ru-RU")} строк (${weapons.count} оружия)`);
console.log(`   ИТОГО        → ${(presets.lines + weapons.lines).toLocaleString("ru-RU")} строк`);
