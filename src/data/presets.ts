/** Пресеты настроек чувствительности (сенсы) */

export type SensConfig = {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniper: number;
  freeLook: number;
};

export const DEFAULT_SENS: SensConfig = {
  general: 100,
  redDot: 98,
  scope2x: 95,
  scope4x: 88,
  sniper: 58,
  freeLook: 75,
};

export const SENS_FIELDS: { key: keyof SensConfig; label: string; hint: string; min: number; max: number; recommended: [number, number] }[] = [
  { key: "general", label: "Общий", hint: "Базовая скорость поворота камеры", min: 0, max: 200, recommended: [90, 110] },
  { key: "redDot", label: "Красная точка", hint: "Скорость с коллиматорным прицелом", min: 0, max: 200, recommended: [85, 105] },
  { key: "scope2x", label: "Прицел 2x", hint: "Скорость с оптикой 2x", min: 0, max: 200, recommended: [80, 100] },
  { key: "scope4x", label: "Прицел 4x", hint: "Скорость с оптикой 4x", min: 0, max: 200, recommended: [70, 90] },
  { key: "sniper", label: "Снайпер", hint: "Скорость с AWM/Kar98k", min: 0, max: 200, recommended: [45, 65] },
  { key: "freeLook", label: "Свободный обзор", hint: "Обзор без прицела", min: 0, max: 200, recommended: [70, 90] },
];

export interface Preset {
  id: string;
  nick: string;
  tag: string;
  device: string;
  hud: "2" | "3" | "4";
  style: "aggressive" | "sniper" | "balanced" | "rusher";
  rating: number;
  avatarGradient: string;
  sens: SensConfig;
  description: string;
}

export const STYLE_LABELS: Record<Preset["style"], string> = {
  aggressive: "Агрессив",
  sniper: "Снайпер",
  balanced: "Баланс",
  rusher: "Рашер",
};

export const PRESETS: Preset[] = [
  {
    id: "temirqz",
    nick: "TemirQZ",
    tag: "2x чемпион KZ CUP",
    device: "iPhone 15 Pro",
    hud: "3",
    style: "aggressive",
    rating: 4.9,
    avatarGradient: "linear-gradient(135deg, #ffb340, #ff4d2e)",
    sens: { general: 200, redDot: 185, scope2x: 160, scope4x: 135, sniper: 90, freeLook: 140 },
    description: "Максимальная сенса для молниеносных разворотов. Только для 4 пальцев.",
  },
  {
    id: "icequeen",
    nick: "IceQueen",
    tag: "Топ-1 снайпер KZ",
    device: "iPad Pro M4",
    hud: "4",
    style: "sniper",
    rating: 4.8,
    avatarGradient: "linear-gradient(135deg, #67e8f9, #3b82f6)",
    sens: { general: 90, redDot: 82, scope2x: 74, scope4x: 62, sniper: 38, freeLook: 65 },
    description: "Низкая сенса под квикскоупы. Точность важнее скорости.",
  },
  {
    id: "arystan",
    nick: "Arystan",
    tag: "Стример, 1.2M подписчиков",
    device: "ROG Phone 8",
    hud: "4",
    style: "balanced",
    rating: 4.7,
    avatarGradient: "linear-gradient(135deg, #a78bfa, #4f46e5)",
    sens: { general: 115, redDot: 108, scope2x: 100, scope4x: 90, sniper: 62, freeLook: 88 },
    description: "Универсальные настройки — подходят под любой стиль игры.",
  },
  {
    id: "batyr",
    nick: "Batyr_BTR",
    tag: "Рашер клана BTR",
    device: "iPhone 14 Pro Max",
    hud: "3",
    style: "rusher",
    rating: 4.6,
    avatarGradient: "linear-gradient(135deg, #bef264, #059669)",
    sens: { general: 165, redDot: 150, scope2x: 130, scope4x: 105, sniper: 75, freeLook: 120 },
    description: "Быстрая сенса под близкий бой с дробовиками и ПП.",
  },
  {
    id: "sunkar",
    nick: "SunKar",
    tag: "Про-геймер, Team Astana",
    device: "Samsung S24 Ultra",
    hud: "4",
    style: "sniper",
    rating: 4.7,
    avatarGradient: "linear-gradient(135deg, #fda4af, #e11d48)",
    sens: { general: 100, redDot: 90, scope2x: 80, scope4x: 66, sniper: 44, freeLook: 70 },
    description: "Плавный контроль на всех прицелах. Стабильность в каждом файте.",
  },
  {
    id: "zholdas",
    nick: "Zholdas",
    tag: "Грандмастер BR",
    device: "iPad 10",
    hud: "2",
    style: "balanced",
    rating: 4.5,
    avatarGradient: "linear-gradient(135deg, #fbbf24, #b45309)",
    sens: { general: 105, redDot: 100, scope2x: 95, scope4x: 85, sniper: 60, freeLook: 78 },
    description: "Классика для 2 пальцев. Комфорт и предсказуемость.",
  },
  {
    id: "madi",
    nick: "MadiFF",
    tag: "Топ-5 CS Ranked",
    device: "Poco F6",
    hud: "3",
    style: "aggressive",
    rating: 4.6,
    avatarGradient: "linear-gradient(135deg, #f472b6, #db2777)",
    sens: { general: 180, redDot: 168, scope2x: 145, scope4x: 120, sniper: 85, freeLook: 130 },
    description: "Агрессивная сенса под постоянное движение и развороты.",
  },
  {
    id: "amir",
    nick: "AmirX",
    tag: "Клатч-игрок KZ",
    device: "iPhone 13",
    hud: "2",
    style: "balanced",
    rating: 4.4,
    avatarGradient: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
    sens: { general: 95, redDot: 92, scope2x: 88, scope4x: 80, sniper: 55, freeLook: 72 },
    description: "Низкая база для контроля. Лучший выбор для новичков с амбициями.",
  },
];
