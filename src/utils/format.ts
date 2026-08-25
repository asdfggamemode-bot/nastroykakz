/** Форматирование и хелперы для всего приложения */

/** Число с ведущими нулями: 5 -> "005" */
export function pad3(n: number): string {
  return String(Math.max(0, Math.min(999, Math.round(n)))).padStart(3, "0");
}

/** Ограничение числа в диапазоне */
export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

/** Случайное целое в диапазоне [min, max] */
export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Случайное число с плавающей точкой [min, max) */
export function randFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/** Выбор случайного элемента массива */
export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Перемешивание массива (Fisher–Yates) */
export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Склонение русских числительных: plural(3, "пресет", "пресета", "пресетов") */
export function plural(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

/** Форматирование больших чисел: 12_400 -> "12.4K" */
export function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(".0", "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(".0", "")}K`;
  return String(n);
}

/** Копирование в буфер обмена с fallback */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

/** HEX -> RGBA строка */
export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Процент прогресса слайдера для CSS-переменной */
export function sliderProgress(value: number, min: number, max: number): number {
  return ((value - min) / (max - min)) * 100;
}

/** Генерация кода настройки в формате FF-пресета */
export function buildSensCode<T extends Record<string, number>>(values: T): string {
  const parts = Object.values(values).map((v) => pad3(v));
  return `FF-KZ-${parts.join("-")}`;
}
