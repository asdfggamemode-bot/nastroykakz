#!/usr/bin/env node
/**
 * ============================================================
 * GEN-CSS — генератор дизайн-системы
 * Создаёт полные CSS-библиотеки утилит, палитры, анимаций
 * и сниппетов. Запуск: node scripts/gen-css.mjs
 * ============================================================
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src", "styles", "gen");
mkdirSync(OUT, { recursive: true });

/** Простая мультистрока-билдер с подсчётом строк */
function build() {
  const parts = [];
  return {
    line(...s) {
      parts.push(s.join(""));
      return this;
    },
    get text() {
      return parts.join("\n") + "\n";
    },
    get lines() {
      return parts.length;
    },
  };
}

/* ============================================================
   1. UTILITIES — утилитарные классы
   ============================================================ */
function genUtilities() {
  const b = build();
  b.line("/* ============================================================");
  b.line("   GEN/UTILITIES — сгенерировано scripts/gen-css.mjs");
  b.line("   Полный набор утилитарных классов (spacing, размеры, позиции)");
  b.line("   ============================================================ */");

  // Spacing scale 0..128px — margin/padding во всех направлениях
  b.line("");
  b.line("/* ---- Spacing: margin / padding 0..128 ---- */");
  for (let s = 0; s <= 128; s++) {
    b.line(`.m-${s} { margin: ${s}px; }`);
    b.line(`.mx-${s} { margin-left: ${s}px; margin-right: ${s}px; }`);
    b.line(`.my-${s} { margin-top: ${s}px; margin-bottom: ${s}px; }`);
    b.line(`.mt-${s} { margin-top: ${s}px; }`);
    b.line(`.mr-${s} { margin-right: ${s}px; }`);
    b.line(`.mb-${s} { margin-bottom: ${s}px; }`);
    b.line(`.ml-${s} { margin-left: ${s}px; }`);
    b.line(`.p-${s} { padding: ${s}px; }`);
    b.line(`.px-${s} { padding-left: ${s}px; padding-right: ${s}px; }`);
    b.line(`.py-${s} { padding-top: ${s}px; padding-bottom: ${s}px; }`);
    b.line(`.pt-${s} { padding-top: ${s}px; }`);
    b.line(`.pr-${s} { padding-right: ${s}px; }`);
    b.line(`.pb-${s} { padding-bottom: ${s}px; }`);
    b.line(`.pl-${s} { padding-left: ${s}px; }`);
  }

  // Отрицательные margin
  b.line("");
  b.line("/* ---- Negative margins ---- */");
  for (let s = 1; s <= 24; s++) {
    b.line(`.-m-${s} { margin: -${s}px; }`);
    b.line(`.-mt-${s} { margin-top: -${s}px; }`);
    b.line(`.-mb-${s} { margin-bottom: -${s}px; }`);
  }

  // Gap
  b.line("");
  b.line("/* ---- Gap ---- */");
  for (let s = 0; s <= 64; s++) {
    b.line(`.gap-${s} { gap: ${s}px; }`);
    b.line(`.gap-x-${s} { column-gap: ${s}px; }`);
    b.line(`.gap-y-${s} { row-gap: ${s}px; }`);
  }

  // Адаптивные отступы
  b.line("");
  b.line("/* ---- Responsive spacing (md / lg) ---- */");
  for (const bp of ["md", "lg"]) {
    for (let s = 0; s <= 64; s += 8) {
      b.line(`@media (min-width: ${bp === "md" ? 768 : 1024}px) {`);
      b.line(`  .${bp}:mt-${s} { margin-top: ${s}px; }`);
      b.line(`  .${bp}:mb-${s} { margin-bottom: ${s}px; }`);
      b.line(`  .${bp}:pt-${s} { padding-top: ${s}px; }`);
      b.line(`  .${bp}:pb-${s} { padding-bottom: ${s}px; }`);
      b.line(`  .${bp}:px-${s} { padding-left: ${s}px; padding-right: ${s}px; }`);
      b.line(`  .${bp}:py-${s} { padding-top: ${s}px; padding-bottom: ${s}px; }`);
      b.line(`  .${bp}:gap-${s} { gap: ${s}px; }`);
      b.line(`  .${bp}:p-${s} { padding: ${s}px; }`);
      b.line(`  .${bp}:m-${s} { margin: ${s}px; }`);
      b.line(`}`);
    }
  }

  // Ширина/высота в %
  b.line("");
  b.line("/* ---- Width / height % ---- */");
  for (let s = 0; s <= 100; s++) {
    b.line(`.w-${s} { width: ${s}%; }`);
    b.line(`.h-${s} { height: ${s}%; }`);
  }
  b.line(".w-auto { width: auto; }");
  b.line(".h-auto { height: auto; }");

  // max-width / min-width / min-height
  b.line("");
  b.line("/* ---- Max / min sizes ---- */");
  for (const s of [280, 320, 360, 400, 420, 480, 560, 640, 720, 768, 860, 960, 1024, 1100, 1200, 1280, 1440, 1536, 1600, 1920]) {
    b.line(`.max-w-${s} { max-width: ${s}px; }`);
  }
  for (const s of [280, 320, 360, 400, 480, 560, 640, 720, 860, 960]) {
    b.line(`.min-w-${s} { min-width: ${s}px; }`);
  }
  for (let s = 0; s <= 100; s += 10) {
    b.line(`.min-h-${s} { min-height: ${s}vh; }`);
  }
  for (let s = 0; s <= 100; s += 10) {
    b.line(`.max-h-${s} { max-height: ${s}vh; }`);
  }

  // Размеры шрифта
  b.line("");
  b.line("/* ---- Font sizes ---- */");
  for (let s = 8; s <= 80; s++) {
    b.line(`.fs-${s} { font-size: ${s}px; }`);
  }

  // z-index
  b.line("");
  b.line("/* ---- Z-index ---- */");
  for (let s = 0; s <= 100; s++) {
    b.line(`.z-${s} { z-index: ${s}; }`);
  }

  // Радиусы
  b.line("");
  b.line("/* ---- Border radius ---- */");
  for (let s = 0; s <= 64; s++) {
    b.line(`.r-${s} { border-radius: ${s}px; }`);
  }
  b.line(".r-full { border-radius: 9999px; }");

  // Толщина рамки
  b.line("");
  b.line("/* ---- Border width ---- */");
  for (let s = 0; s <= 8; s++) {
    b.line(`.bw-${s} { border-width: ${s}px; }`);
  }

  // Прозрачность
  b.line("");
  b.line("/* ---- Opacity ---- */");
  for (let s = 0; s <= 100; s += 5) {
    b.line(`.o-${s} { opacity: ${(s / 100).toFixed(2)}; }`);
  }

  // Позиционирование
  b.line("");
  b.line("/* ---- Inset ---- */");
  for (let s = 0; s <= 100; s++) {
    b.line(`.inset-${s} { inset: ${s}%; }`);
    b.line(`.top-${s} { top: ${s}%; }`);
    b.line(`.right-${s} { right: ${s}%; }`);
    b.line(`.bottom-${s} { bottom: ${s}%; }`);
    b.line(`.left-${s} { left: ${s}%; }`);
  }

  // Повороты
  b.line("");
  b.line("/* ---- Rotate ---- */");
  for (let s = 0; s < 360; s += 5) {
    b.line(`.rot-${s} { transform: rotate(${s}deg); }`);
  }

  // Масштаб
  b.line("");
  b.line("/* ---- Scale ---- */");
  for (let s = 50; s <= 200; s += 5) {
    b.line(`.sc-${s} { transform: scale(${(s / 100).toFixed(2)}); }`);
  }

  // Сдвиг
  b.line("");
  b.line("/* ---- Translate ---- */");
  for (let s = -200; s <= 200; s += 10) {
    b.line(`.tx-${Math.abs(s)}${s < 0 ? "n" : ""} { transform: translateX(${s}px); }`);
    b.line(`.ty-${Math.abs(s)}${s < 0 ? "n" : ""} { transform: translateY(${s}px); }`);
  }

  // Блюр
  b.line("");
  b.line("/* ---- Blur ---- */");
  for (let s = 0; s <= 40; s++) {
    b.line(`.blur-${s} { filter: blur(${s}px); }`);
  }

  // line-height / letter-spacing
  b.line("");
  b.line("/* ---- Line height ---- */");
  for (let s = 10; s <= 20; s++) {
    b.line(`.lh-${s} { line-height: ${(s / 10).toFixed(2)}; }`);
  }
  b.line("");
  b.line("/* ---- Letter spacing ---- */");
  for (let s = 0; s <= 10; s++) {
    b.line(`.ls-${s} { letter-spacing: ${(s / 2).toFixed(1)}px; }`);
  }

  // Aspect ratio
  b.line("");
  b.line("/* ---- Aspect ratio ---- */");
  for (const [w, h] of [[1, 1], [4, 3], [3, 4], [16, 9], [9, 16], [21, 9], [9, 21], [3, 2], [2, 3], [1, 2], [2, 1], [19, 9]]) {
    b.line(`.ar-${w}-${h} { aspect-ratio: ${w} / ${h}; }`);
  }

  // Прочие помощники
  b.line("");
  b.line("/* ---- Display ---- */");
  for (const v of ["block", "inline-block", "inline", "flex", "inline-flex", "grid", "inline-grid", "contents", "none", "table", "table-cell"]) {
    b.line(`.d-${v.replace("inline-", "i").replace("block", "b").replace("contents", "c").replace("table-cell", "tc")} { display: ${v}; }`);
  }

  b.line("");
  b.line("/* ---- Flex helpers ---- */");
  for (const [cls, val] of [
    ["f-row", "flex-direction: row"],
    ["f-col", "flex-direction: column"],
    ["f-wrap", "flex-wrap: wrap"],
    ["f-nowrap", "flex-wrap: nowrap"],
    ["f-center", "align-items: center; justify-content: center"],
    ["f-start", "align-items: flex-start; justify-content: flex-start"],
    ["f-end", "align-items: flex-end; justify-content: flex-end"],
    ["f-between", "align-items: center; justify-content: space-between"],
    ["f-around", "align-items: center; justify-content: space-around"],
    ["f-evenly", "align-items: center; justify-content: space-evenly"],
    ["f-stretch", "align-items: stretch"],
    ["f-baseline", "align-items: baseline"],
  ]) {
    b.line(`.${cls} { ${val}; }`);
  }
  for (let s = 0; s <= 12; s++) {
    b.line(`.f-grow-${s} { flex-grow: ${s}; }`);
    b.line(`.f-shrink-${s} { flex-shrink: ${s}; }`);
    b.line(`.f-basis-${s} { flex-basis: ${s * 8.333}%; }`);
  }

  b.line("");
  b.line("/* ---- Grid helpers ---- */");
  for (let s = 1; s <= 12; s++) {
    b.line(`.g-cols-${s} { grid-template-columns: repeat(${s}, minmax(0, 1fr)); }`);
    b.line(`.g-rows-${s} { grid-template-rows: repeat(${s}, minmax(0, 1fr)); }`);
    b.line(`.g-span-${s} { grid-column: span ${s} / span ${s}; }`);
    b.line(`.g-span-r-${s} { grid-row: span ${s} / span ${s}; }`);
  }

  b.line("");
  b.line("/* ---- Text helpers ---- */");
  for (const v of ["left", "center", "right", "justify"]) {
    b.line(`.t-${v} { text-align: ${v}; }`);
  }
  for (const [cls, val] of [
    ["uppercase", "uppercase"],
    ["lowercase", "lowercase"],
    ["capitalize", "capitalize"],
  ]) {
    b.line(`.t-${cls} { text-transform: ${val}; }`);
  }
  for (const w of [300, 400, 500, 600, 700, 800, 900]) {
    b.line(`.fw-${w} { font-weight: ${w}; }`);
  }

  b.line("");
  b.line("/* ---- Overflow ---- */");
  for (const v of ["hidden", "auto", "scroll", "visible", "clip"]) {
    b.line(`.overflow-${v} { overflow: ${v}; }`);
    b.line(`.overflow-x-${v} { overflow-x: ${v}; }`);
    b.line(`.overflow-y-${v} { overflow-y: ${v}; }`);
  }

  b.line("");
  b.line("/* ---- Position ---- */");
  for (const v of ["static", "relative", "absolute", "fixed", "sticky"]) {
    b.line(`.pos-${v} { position: ${v}; }`);
  }

  b.line("");
  b.line("/* ---- Object fit ---- */");
  for (const v of ["cover", "contain", "fill", "none", "scale-down"]) {
    b.line(`.obj-${v} { object-fit: ${v}; }`);
  }

  b.line("");
  b.line("/* ---- Filters ---- */");
  for (let s = 50; s <= 150; s += 5) {
    b.line(`.brightness-${s} { filter: brightness(${(s / 100).toFixed(2)}); }`);
    b.line(`.contrast-${s} { filter: contrast(${(s / 100).toFixed(2)}); }`);
    b.line(`.saturate-${s} { filter: saturate(${(s / 100).toFixed(2)}); }`);
  }
  for (let s = 0; s <= 100; s += 5) {
    b.line(`.sepia-${s} { filter: sepia(${(s / 100).toFixed(2)}); }`);
    b.line(`.grayscale-${s} { filter: grayscale(${(s / 100).toFixed(2)}); }`);
    b.line(`.invert-${s} { filter: invert(${(s / 100).toFixed(2)}); }`);
  }

  b.line("");
  b.line("/* ---- Background size / position ---- */");
  for (let s = 10; s <= 200; s += 10) {
    b.line(`.bg-size-${s} { background-size: ${s}% ${s}%; }`);
  }
  for (const [cls, val] of [
    ["center", "center"],
    ["top", "top"],
    ["bottom", "bottom"],
    ["left", "left"],
    ["right", "right"],
    ["top-left", "top left"],
    ["top-right", "top right"],
    ["bottom-left", "bottom left"],
    ["bottom-right", "bottom right"],
  ]) {
    b.line(`.bg-pos-${cls} { background-position: ${val}; }`);
  }

  b.line("");
  b.line("/* ---- Inset (px) ---- */");
  for (let s = 0; s <= 64; s++) {
    b.line(`.inset-px-${s} { inset: ${s}px; }`);
  }

  b.line("");
  b.line("/* ---- Order / alignment ---- */");
  for (let s = 0; s <= 12; s++) {
    b.line(`.order-${s} { order: ${s}; }`);
  }
  for (const [cls, val] of [
    ["self-auto", "auto"],
    ["self-start", "flex-start"],
    ["self-center", "center"],
    ["self-end", "flex-end"],
    ["self-stretch", "stretch"],
  ]) {
    b.line(`.self-${cls} { align-self: ${val}; justify-self: ${val}; }`);
  }

  b.line("");
  b.line("/* ---- Text misc ---- */");
  for (const [cls, val] of [
    ["underline", "underline"],
    ["line-through", "line-through"],
    ["no-underline", "none"],
    ["overline", "overline"],
  ]) {
    b.line(`.td-${cls} { text-decoration: ${val}; }`);
  }
  for (const v of ["normal", "nowrap", "pre", "pre-wrap", "break-spaces"]) {
    b.line(`.white-${v.replace("-", "")} { white-space: ${v}; }`);
  }
  b.line(".break-word { overflow-wrap: break-word; }");
  b.line(".break-all { word-break: break-all; }");
  b.line(".truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }");
  b.line(".select-none { user-select: none; }");
  b.line(".select-all { user-select: all; }");
  b.line(".select-text { user-select: text; }");
  b.line(".will-transform { will-change: transform; }");
  b.line(".will-opacity { will-change: opacity; }");
  b.line(".will-scroll { will-change: scroll-position; }");
  for (const v of ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]) {
    b.line(`.blend-${v} { mix-blend-mode: ${v}; }`);
  }

  b.line("");
  b.line("/* ---- Cursor ---- */");
  for (const v of ["pointer", "grab", "grabbing", "default", "crosshair", "move", "not-allowed", "zoom-in"]) {
    b.line(`.cursor-${v} { cursor: ${v}; }`);
  }

  b.line("");
  b.line("/* ---- Pointer events / visibility ---- */");
  b.line(".pe-none { pointer-events: none; }");
  b.line(".pe-auto { pointer-events: auto; }");
  b.line(".v-hidden { visibility: hidden; }");
  b.line(".v-visible { visibility: visible; }");

  writeFileSync(join(OUT, "utilities.css"), b.text);
  return b.lines;
}

/* ============================================================
   2. PALETTE — цвета, градиенты, свечения
   ============================================================ */
function genPalette() {
  const b = build();
  b.line("/* ============================================================");
  b.line("   GEN/PALETTE — сгенерировано scripts/gen-css.mjs");
  b.line("   Цветовые семейства, градиенты, свечения, тени");
  b.line("   ============================================================ */");

  // Цветовые семейства: hue, saturation
  const families = {
    fire: [24, 94],
    ice: [189, 94],
    venom: [84, 81],
    royal: [262, 83],
    crimson: [350, 89],
    gold: [45, 93],
    sky: [199, 89],
    rose: [345, 85],
    amber: [38, 92],
    indigo: [239, 84],
    emerald: [160, 84],
    teal: [174, 72],
  };

  // Светлость по шкале 50..950
  const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const lightness = { 50: 97, 100: 96, 200: 93, 300: 88, 400: 75, 500: 62, 600: 50, 700: 40, 800: 30, 900: 22, 950: 12 };

  b.line("");
  b.line("/* ---- Text / background / border colors ---- */");
  for (const [fam, [hue, sat]] of Object.entries(families)) {
    for (const shade of shades) {
      const l = lightness[shade];
      b.line(`.text-${fam}-${shade} { color: hsl(${hue}, ${sat}%, ${l}%); }`);
      b.line(`.bg-${fam}-${shade} { background-color: hsl(${hue}, ${sat}%, ${l}%); }`);
      b.line(`.border-${fam}-${shade} { border-color: hsl(${hue}, ${sat}%, ${l}%); }`);
    }
  }

  b.line("");
  b.line("/* ---- Прозрачные заливки ---- */");
  for (let s = 0; s <= 100; s += 5) {
    b.line(`.bg-white-${s} { background-color: rgba(255, 255, 255, ${(s / 100).toFixed(2)}); }`);
    b.line(`.bg-black-${s} { background-color: rgba(0, 0, 0, ${(s / 100).toFixed(2)}); }`);
  }

  b.line("");
  b.line("/* ---- Градиенты ---- */");
  for (const [fam, [hue, sat]] of Object.entries(families)) {
    for (let n = 1; n <= 50; n++) {
      const angle = n * 7.2;
      b.line(`.grad-${fam}-${n} { background: linear-gradient(${angle}deg, hsl(${hue}, ${sat}%, 92%), hsl(${hue}, ${sat}%, 60%) 50%, hsl(${hue}, ${sat}%, 32%)); }`);
    }
    for (let n = 1; n <= 20; n++) {
      const angle = n * 18;
      b.line(`.grad-${fam}-soft-${n} { background: linear-gradient(${angle}deg, hsl(${hue}, ${sat}%, 85% / 0.18), hsl(${hue}, ${sat}%, 55% / 0.05)); }`);
    }
    for (let n = 1; n <= 12; n++) {
      b.line(`.grad-${fam}-text-${n} { background: linear-gradient(${n * 15}deg, hsl(${hue}, ${sat}%, 90%), hsl(${hue}, ${sat}%, 55%) ${n * 3}%, hsl(${hue + 30}, ${sat}%, 60%)); -webkit-background-clip: text; background-clip: text; color: transparent; }`);
    }
  }

  b.line("");
  b.line("/* ---- Свечения ---- */");
  for (const [fam, [hue, sat]] of Object.entries(families)) {
    for (let n = 1; n <= 50; n++) {
      b.line(`.glow-${fam}-${n} { box-shadow: 0 0 ${n * 2}px hsl(${hue}, ${sat}%, 60% / 0.55), 0 0 ${n * 6}px hsl(${hue}, ${sat}%, 60% / 0.18); }`);
    }
  }

  b.line("");
  b.line("/* ---- Свечение текста ---- */");
  for (const [fam, [hue, sat]] of Object.entries(families)) {
    for (let n = 1; n <= 30; n++) {
      b.line(`.tshadow-${fam}-${n} { text-shadow: 0 0 ${n * 2}px hsl(${hue}, ${sat}%, 65% / 0.9); }`);
    }
  }

  b.line("");
  b.line("/* ---- Тени глубины ---- */");
  for (let n = 1; n <= 60; n++) {
    b.line(`.shadow-${n} { box-shadow: 0 ${Math.round(n * 1.4)}px ${n * 3}px -${n}px rgba(0, 0, 0, ${(0.35 + n * 0.008).toFixed(2)}); }`);
  }

  writeFileSync(join(OUT, "palette.css"), b.text);
  return b.lines;
}

/* ============================================================
   3. ANIMATION LIBRARY — анимационные утилиты и keyframes
   ============================================================ */
function genAnimations() {
  const b = build();
  b.line("/* ============================================================");
  b.line("   GEN/ANIMATION-LIBRARY — сгенерировано scripts/gen-css.mjs");
  b.line("   Библиотека анимаций: утилиты + варианты keyframes");
  b.line("   ============================================================ */");

  // Утилитарные классы анимаций
  const animDefs = [
    ["anim-float", "float-8", "4s"],
    ["anim-float-slow", "float-3", "7s"],
    ["anim-float-fast", "float-18", "2.6s"],
    ["anim-pulse", "pulse-6", "2s"],
    ["anim-pulse-soft", "pulse-2", "2.8s"],
    ["anim-spin", "spin-3", "1.2s"],
    ["anim-spin-slow", "spin-1", "6s"],
    ["anim-spin-rev", "spin-rev", "3s"],
    ["anim-shake", "shake-4", "0.5s"],
    ["anim-shake-hard", "shake-8", "0.4s"],
    ["anim-bounce", "bounce-6", "1.4s"],
    ["anim-bounce-sm", "bounce-2", "1.8s"],
    ["anim-wobble", "wobble-2", "1s"],
    ["anim-flip", "flip-2", "0.8s"],
    ["anim-flip-x", "flip-x-2", "0.8s"],
    ["anim-zoom-in", "zoom-in-4", "0.4s"],
    ["anim-zoom-out", "zoom-out-4", "0.4s"],
    ["anim-fade-in", "fade-in-5", "0.5s"],
    ["anim-fade-in-up", "fade-up-5", "0.6s"],
    ["anim-fade-in-down", "fade-down-5", "0.6s"],
    ["anim-fade-in-left", "fade-left-5", "0.6s"],
    ["anim-fade-in-right", "fade-right-5", "0.6s"],
    ["anim-slide-up", "slide-up-4", "0.5s"],
    ["anim-slide-down", "slide-down-4", "0.5s"],
    ["anim-slide-left", "slide-left-4", "0.5s"],
    ["anim-slide-right", "slide-right-4", "0.5s"],
    ["anim-heartbeat", "heartbeat-1", "1.4s"],
    ["anim-swing", "swing-2", "1s"],
    ["anim-tada", "tada-1", "1s"],
    ["anim-jello", "jello-1", "1s"],
    ["anim-rubber", "rubber-2", "1s"],
    ["anim-flash", "flash-2", "1s"],
    ["anim-blink", "blink-2", "1.1s"],
    ["anim-flicker", "flicker-2", "3s"],
    ["anim-ripple", "ripple-2", "1.6s"],
    ["anim-orbit", "orbit-2", "3s"],
    ["anim-radar", "radar-2", "3.4s"],
    ["anim-breathe", "breathe-2", "4s"],
    ["anim-steam", "steam-2", "1.8s"],
    ["anim-wave", "wave-2", "10s"],
    ["anim-glitch", "glitch-3", "1.2s"],
    ["anim-hue", "hue-1", "8s"],
    ["anim-marquee", "marquee-2", "28s"],
  ];
  b.line("");
  b.line("/* ---- Animation utilities ---- */");
  for (const [cls, kf, dur] of animDefs) {
    b.line(`.${cls} { animation: ${kf} ${dur} ease-in-out infinite; }`);
  }

  // Длительности
  b.line("");
  b.line("/* ---- Duration ---- */");
  for (let ms = 50; ms <= 3000; ms += 50) {
    b.line(`.dur-${ms} { animation-duration: ${ms}ms; transition-duration: ${ms}ms; }`);
  }

  // Задержки
  b.line("");
  b.line("/* ---- Delay ---- */");
  for (let ms = 0; ms <= 3000; ms += 50) {
    b.line(`.delay-${ms} { animation-delay: ${ms}ms; transition-delay: ${ms}ms; }`);
  }
  b.line("");
  b.line("/* ---- Negative delay ---- */");
  for (let ms = 50; ms <= 1000; ms += 50) {
    b.line(`.delay-n${ms} { animation-delay: -${ms}ms; }`);
  }

  // Easing
  b.line("");
  b.line("/* ---- Easing ---- */");
  const easings = [
    ["linear", "linear"],
    ["ease", "ease"],
    ["ease-in", "ease-in"],
    ["ease-out", "ease-out"],
    ["ease-in-out", "ease-in-out"],
    ["expo-out", "cubic-bezier(0.16, 1, 0.3, 1)"],
    ["spring", "cubic-bezier(0.34, 1.56, 0.64, 1)"],
    ["smooth", "cubic-bezier(0.45, 0, 0.15, 1)"],
    ["back-in", "cubic-bezier(0.36, 0, 0.66, -0.56)"],
    ["back-out", "cubic-bezier(0.34, 1.56, 0.64, 1)"],
  ];
  for (const [cls, val] of easings) {
    b.line(`.ease-${cls} { animation-timing-function: ${val}; transition-timing-function: ${val}; }`);
  }

  // Fill mode / iteration / direction
  b.line("");
  b.line("/* ---- Fill mode ---- */");
  for (const v of ["none", "forwards", "backwards", "both"]) {
    b.line(`.fill-${v} { animation-fill-mode: ${v}; }`);
  }
  b.line("");
  b.line("/* ---- Iteration ---- */");
  for (let n = 1; n <= 10; n++) {
    b.line(`.iter-${n} { animation-iteration-count: ${n}; }`);
  }
  b.line(".iter-infinite { animation-iteration-count: infinite; }");
  b.line("");
  b.line("/* ---- Direction ---- */");
  for (const v of ["normal", "reverse", "alternate", "alternate-reverse"]) {
    b.line(`.dir-${v} { animation-direction: ${v}; }`);
  }
  b.line(".anim-paused { animation-play-state: paused; }");
  b.line(".anim-running { animation-play-state: running; }");

  // Комбинированные пресеты
  b.line("");
  b.line("/* ---- Animation presets ---- */");
  const presetNames = ["float", "pulse", "shake", "bounce", "fade-up", "fade-down", "zoom-in", "slide-left"];
  for (let n = 1; n <= 80; n++) {
    const name = presetNames[n % presetNames.length];
    const dur = 400 + ((n * 137) % 2200);
    const delay = (n * 61) % 800;
    const kf =
      name === "float" ? "float-8" :
      name === "pulse" ? "pulse-6" :
      name === "shake" ? "shake-4" :
      name === "bounce" ? "bounce-6" :
      name === "fade-up" ? "fade-up-5" :
      name === "fade-down" ? "fade-down-5" :
      name === "zoom-in" ? "zoom-in-4" : "slide-left-4";
    b.line(`.anim-preset-${n} { animation: ${kf} ${dur}ms var(--ease-spring) both ${delay}ms; }`);
  }

  // ================= KEYFRAMES =================
  b.line("");
  b.line("/* ---- Keyframes: float ---- */");
  for (let i = 1; i <= 40; i++) {
    const dist = i * 2;
    const rot = (i % 5) * 2 - 4;
    b.line(`@keyframes float-${i} {`);
    b.line("  0%, 100% { transform: translateY(0) rotate(0deg); }");
    b.line(`  50% { transform: translateY(-${dist}px) rotate(${rot}deg); }`);
    b.line("}");
  }

  b.line("");
  b.line("/* ---- Keyframes: pulse ---- */");
  for (let i = 1; i <= 30; i++) {
    b.line(`@keyframes pulse-${i} {`);
    b.line(`  0%, 100% { transform: scale(1); opacity: 1; }`);
    b.line(`  50% { transform: scale(${(1 + i * 0.015).toFixed(3)}); opacity: ${(0.85 - i * 0.012).toFixed(2)}; }`);
    b.line("}");
  }

  b.line("");
  b.line("/* ---- Keyframes: shake ---- */");
  for (let i = 1; i <= 16; i++) {
    const amp = i * 2;
    b.line(`@keyframes shake-${i} {`);
    b.line("  0%, 100% { transform: translateX(0); }");
    b.line(`  20% { transform: translateX(-${amp}px); }`);
    b.line(`  40% { transform: translateX(${amp}px); }`);
    b.line(`  60% { transform: translateX(-${Math.round(amp * 0.6)}px); }`);
    b.line(`  80% { transform: translateX(${Math.round(amp * 0.6)}px); }`);
    b.line("}");
  }

  b.line("");
  b.line("/* ---- Keyframes: bounce ---- */");
  for (let i = 1; i <= 20; i++) {
    b.line(`@keyframes bounce-${i} {`);
    b.line("  0%, 100% { transform: translateY(0); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }");
    b.line(`  50% { transform: translateY(-${i * 3}px); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }`);
    b.line("}");
  }

  b.line("");
  b.line("/* ---- Keyframes: fade ---- */");
  for (let i = 1; i <= 20; i++) {
    const from = (i / 20).toFixed(2);
    b.line(`@keyframes fade-${i} {`);
    b.line(`  from { opacity: ${from}; }`);
    b.line("  to { opacity: 1; }");
    b.line("}");
  }
  b.line("@keyframes fade-in-5 { from { opacity: 0; } to { opacity: 1; } }");
  b.line("@keyframes fade-out-5 { from { opacity: 1; } to { opacity: 0; } }");

  b.line("");
  b.line("/* ---- Keyframes: directional fades ---- */");
  for (let i = 1; i <= 16; i++) {
    const dist = i * 14;
    b.line(`@keyframes fade-up-${i} { from { opacity: 0; transform: translateY(${dist}px); } to { opacity: 1; transform: translateY(0); } }`);
    b.line(`@keyframes fade-down-${i} { from { opacity: 0; transform: translateY(-${dist}px); } to { opacity: 1; transform: translateY(0); } }`);
    b.line(`@keyframes fade-left-${i} { from { opacity: 0; transform: translateX(${dist}px); } to { opacity: 1; transform: translateX(0); } }`);
    b.line(`@keyframes fade-right-${i} { from { opacity: 0; transform: translateX(-${dist}px); } to { opacity: 1; transform: translateX(0); } }`);
  }

  b.line("");
  b.line("/* ---- Keyframes: slide ---- */");
  for (let i = 1; i <= 16; i++) {
    const dist = i * 20;
    b.line(`@keyframes slide-up-${i} { from { transform: translateY(${dist}%); } to { transform: translateY(0); } }`);
    b.line(`@keyframes slide-down-${i} { from { transform: translateY(-${dist}%); } to { transform: translateY(0); } }`);
    b.line(`@keyframes slide-left-${i} { from { transform: translateX(${dist}%); } to { transform: translateX(0); } }`);
    b.line(`@keyframes slide-right-${i} { from { transform: translateX(-${dist}%); } to { transform: translateX(0); } }`);
  }

  b.line("");
  b.line("/* ---- Keyframes: zoom / flip ---- */");
  for (let i = 1; i <= 16; i++) {
    const s = (1 - i * 0.05).toFixed(2);
    b.line(`@keyframes zoom-in-${i} { from { opacity: 0; transform: scale(${s}); } to { opacity: 1; transform: scale(1); } }`);
    b.line(`@keyframes zoom-out-${i} { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(${s}); } }`);
  }
  for (let i = 1; i <= 4; i++) {
    b.line(`@keyframes flip-${i} { from { transform: perspective(800px) rotateY(0); } to { transform: perspective(800px) rotateY(${90 * i}deg); } }`);
    b.line(`@keyframes flip-x-${i} { from { transform: perspective(800px) rotateX(0); } to { transform: perspective(800px) rotateX(${90 * i}deg); } }`);
  }

  b.line("");
  b.line("/* ---- Keyframes: spin ---- */");
  for (let i = 1; i <= 5; i++) {
    b.line(`@keyframes spin-${i} { to { transform: rotate(${360 * i}deg); } }`);
  }
  b.line("@keyframes spin-rev { to { transform: rotate(-360deg); } }");

  b.line("");
  b.line("/* ---- Keyframes: wobble / swing / tada / jello / rubber ---- */");
  for (let i = 1; i <= 3; i++) {
    const a = i * 4;
    b.line(`@keyframes wobble-${i} {`);
    b.line("  0%, 100% { transform: translateX(0); }");
    b.line(`  15% { transform: translateX(-${a}px) rotate(-${a}deg); }`);
    b.line(`  30% { transform: translateX(${a / 2}px) rotate(${a / 2}deg); }`);
    b.line(`  45% { transform: translateX(-${a / 3}px) rotate(-${a / 3}deg); }`);
    b.line(`  60% { transform: translateX(${a / 4}px) rotate(${a / 4}deg); }`);
    b.line("}");
    b.line(`@keyframes swing-${i} {`);
    b.line(`  20% { transform: rotate(${a * 2}deg); }`);
    b.line(`  40% { transform: rotate(-${a * 2}deg); }`);
    b.line(`  60% { transform: rotate(${a}deg); }`);
    b.line(`  80% { transform: rotate(-${a}deg); }`);
    b.line("  100% { transform: rotate(0); }");
    b.line("}");
  }
  for (let i = 1; i <= 2; i++) {
    const s = 1 + i * 0.05;
    b.line(`@keyframes tada-${i} {`);
    b.line("  0% { transform: scale(1); }");
    b.line(`  10%, 20% { transform: scale(${0.9 / i + 0.4}) rotate(-${3 * i}deg); }`);
    b.line(`  30%, 50%, 70%, 90% { transform: scale(${s}) rotate(${3 * i}deg); }`);
    b.line(`  40%, 60%, 80% { transform: scale(${s}) rotate(-${3 * i}deg); }`);
    b.line("  100% { transform: scale(1) rotate(0); }");
    b.line("}");
    b.line(`@keyframes jello-${i} {`);
    b.line("  0%, 100% { transform: skewX(0) skewY(0); }");
    b.line(`  30% { transform: skewX(-${6 * i}deg) skewY(-${3 * i}deg); }`);
    b.line(`  60% { transform: skewX(${4 * i}deg) skewY(${2 * i}deg); }`);
    b.line(`  90% { transform: skewX(-${2 * i}deg) skewY(-${i}deg); }`);
    b.line("}");
    b.line(`@keyframes rubber-${i} {`);
    b.line(`  0% { transform: scale(1, 1); } 30% { transform: scale(1.25, ${(0.75 / i + 0.1).toFixed(2)}); }`);
    b.line(`  40% { transform: scale(${(0.75 / i + 0.15).toFixed(2)}, 1.25); }`);
    b.line(`  50% { transform: scale(${(1.15 / i + 0.3).toFixed(2)}, ${(0.85 / i + 0.1).toFixed(2)}); }`);
    b.line(`  65% { transform: scale(${(0.95 / i + 0.25).toFixed(2)}, ${(1.05 / i + 0.2).toFixed(2)}); }`);
    b.line(`  75% { transform: scale(${(1.05 / i + 0.2).toFixed(2)}, ${(0.95 / i + 0.25).toFixed(2)}); }`);
    b.line("  100% { transform: scale(1, 1); }");
    b.line("}");
  }

  b.line("");
  b.line("/* ---- Keyframes: flash / blink / flicker ---- */");
  for (let i = 1; i <= 3; i++) {
    b.line(`@keyframes flash-${i} {`);
    b.line(`  0%, 50%, 100% { opacity: ${(1 - i * 0.1).toFixed(2)}; }`);
    b.line(`  25%, 75% { opacity: ${Math.max(0.2, 1 - i * 0.25).toFixed(2)}; }`);
    b.line("}");
    b.line(`@keyframes blink-${i} {`);
    b.line(`  0%, ${49 + i}% { opacity: 1; }`);
    b.line(`  ${50 + i}%, 100% { opacity: 0; }`);
    b.line("}");
    b.line(`@keyframes flicker-${i} {`);
    b.line(`  0%, 100% { opacity: 1; } ${25 * i}% { opacity: ${0.9 - i * 0.08}; } ${25 * i + 4}% { opacity: ${0.5 - i * 0.05}; }`);
    b.line(`  ${50 * i}% { opacity: 1; } ${75 * i}% { opacity: ${0.75 - i * 0.05}; } ${75 * i + 3}% { opacity: 1; }`);
    b.line("}");
  }

  b.line("");
  b.line("/* ---- Keyframes: ripple / orbit / radar / breathe / steam / wave ---- */");
  for (let i = 1; i <= 3; i++) {
    b.line(`@keyframes ripple-${i} { from { transform: scale(0); opacity: ${(0.9 - i * 0.1).toFixed(2)}; } to { transform: scale(${2 + i}); opacity: 0; } }`);
    b.line(`@keyframes orbit-${i} { from { transform: rotate(0deg) translateX(${30 + i * 8}px) rotate(0deg); } to { transform: rotate(360deg) translateX(${30 + i * 8}px) rotate(-360deg); } }`);
    b.line(`@keyframes radar-${i} { from { transform: rotate(0deg); } to { transform: rotate(${360 * i}deg); } }`);
    b.line(`@keyframes breathe-${i} { 0%, 100% { transform: scale(1); } 50% { transform: scale(${(1 + i * 0.008).toFixed(3)}); } }`);
    b.line(`@keyframes steam-${i} { 0% { transform: translateY(0) scaleX(1); opacity: ${(0.6 - i * 0.08).toFixed(2)}; } 100% { transform: translateY(-${20 + i * 8}px) scaleX(${1.4 + i * 0.2}); opacity: 0; } }`);
    b.line(`@keyframes wave-${i} { 0%, 100% { background-position: 0% 50%; } 50% { background-position: ${100 - i * 5}% 50%; } }`);
  }

  b.line("");
  b.line("/* ---- Keyframes: glitch / hue ---- */");
  for (let i = 1; i <= 4; i++) {
    b.line(`@keyframes glitch-${i} {`);
    b.line(`  0%, 100% { transform: translate(0); clip-path: inset(0); }`);
    b.line(`  ${20 * i}% { transform: translate(-${i}px, ${i}px); clip-path: inset(10% 0 60% 0); }`);
    b.line(`  ${40 * i}% { transform: translate(${i}px, -${i}px); clip-path: inset(50% 0 20% 0); }`);
    b.line(`  ${60 * i}% { transform: translate(-${i / 2}px, 0); clip-path: inset(30% 0 40% 0); }`);
    b.line(`  ${80 * i}% { transform: translate(${i / 2}px, ${i / 2}px); clip-path: inset(70% 0 5% 0); }`);
    b.line("}");
  }
  for (let i = 1; i <= 2; i++) {
    b.line(`@keyframes hue-${i} { to { filter: hue-rotate(${360 * i}deg); } }`);
  }

  b.line("");
  b.line("/* ---- Keyframes: marquee ---- */");
  for (let i = 1; i <= 3; i++) {
    b.line(`@keyframes marquee-${i} { from { transform: translateX(0); } to { transform: translateX(-${100 / i}%); } }`);
  }

  writeFileSync(join(OUT, "animation-library.css"), b.text);
  return b.lines;
}

/* ============================================================
   4. SNIPPETS — библиотека готовых CSS-рецептов
   ============================================================ */
function genSnippets() {
  const b = build();
  b.line("/* ============================================================");
  b.line("   GEN/SNIPPETS — сгенерировано scripts/gen-css.mjs");
  b.line("   Библиотека готовых CSS-рецептов (design system reference)");
  b.line("   Все классы имеют префикс .recipe- и не конфликтуют с ядром");
  b.line("   ============================================================ */");

  const families = ["fire", "ice", "venom", "royal", "crimson", "gold", "sky", "rose", "amber", "indigo", "emerald", "teal"];
  const hueSat = { fire: [24, 94], ice: [189, 94], venom: [84, 81], royal: [262, 83], crimson: [350, 89], gold: [45, 93], sky: [199, 89], rose: [345, 85], amber: [38, 92], indigo: [239, 84], emerald: [160, 84], teal: [174, 72] };

  // Кнопки: 12 семейств × 3 размера × 2 варианта
  b.line("");
  b.line("/* ---- Кнопки (recipe-btn) ---- */");
  const sizes = { sm: ["9px 18px", "0.82rem"], md: ["14px 28px", "0.95rem"], lg: ["18px 40px", "1.05rem"] };
  for (const fam of families) {
    const [hue, sat] = hueSat[fam];
    for (const [size, [padding, fontSize]] of Object.entries(sizes)) {
      b.line(`.recipe-btn-${fam}-${size} {`);
      b.line(`  display: inline-flex; align-items: center; justify-content: center; gap: 8px;`);
      b.line(`  padding: ${padding}; border-radius: 9999px; font-size: ${fontSize}; font-weight: 600;`);
      b.line(`  background: linear-gradient(135deg, hsl(${hue}, ${sat}%, 85%), hsl(${hue}, ${sat}%, 55%) 55%, hsl(${hue}, ${sat}%, 38%));`);
      b.line(`  color: hsl(${hue}, 40%, 8%); box-shadow: 0 10px 28px -10px hsl(${hue}, ${sat}%, 50% / 0.7);`);
      b.line(`  border: none; cursor: pointer; transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;`);
      b.line("}");
      b.line(`.recipe-btn-${fam}-${size}:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 16px 40px -10px hsl(${hue}, ${sat}%, 50% / 0.85); }`);
      b.line(`.recipe-btn-${fam}-${size}:active { transform: scale(0.96); }`);
      b.line("");
      b.line(`.recipe-btn-${fam}-outline-${size} {`);
      b.line(`  display: inline-flex; align-items: center; justify-content: center; gap: 8px;`);
      b.line(`  padding: ${padding}; border-radius: 9999px; font-size: ${fontSize}; font-weight: 600;`);
      b.line(`  background: hsl(${hue}, ${sat}%, 55% / 0.08); border: 1px solid hsl(${hue}, ${sat}%, 55% / 0.45); color: hsl(${hue}, ${sat}%, 75%);`);
      b.line(`  cursor: pointer; transition: background 0.3s ease, border-color 0.3s ease, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);`);
      b.line("}");
      b.line(`.recipe-btn-${fam}-outline-${size}:hover { background: hsl(${hue}, ${sat}%, 55% / 0.18); border-color: hsl(${hue}, ${sat}%, 70%); transform: translateY(-2px); }`);
      b.line("");
    }
  }

  // Карточки: 30 вариантов
  b.line("");
  b.line("/* ---- Карточки (recipe-card) ---- */");
  for (let n = 1; n <= 30; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    const radius = 12 + (n % 5) * 4;
    const glow = n % 2 === 0;
    b.line(`.recipe-card-${n} {`);
    b.line(`  position: relative; background: rgba(255, 255, 255, ${(0.02 + n * 0.001).toFixed(3)});`);
    b.line(`  border: 1px solid rgba(255, 255, 255, ${(0.06 + n * 0.0015).toFixed(3)});`);
    b.line(`  border-radius: ${radius}px; padding: 24px;`);
    b.line(`  backdrop-filter: blur(${12 + (n % 4) * 4}px); -webkit-backdrop-filter: blur(${12 + (n % 4) * 4}px);`);
    if (glow) {
      b.line(`  box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.7), 0 0 ${30 + n}px -${n}px hsl(${hue}, ${sat}%, 55% / 0.25);`);
    } else {
      b.line(`  box-shadow: 0 ${20 + n}px ${50 + n}px -${20 + n}px rgba(0, 0, 0, 0.7);`);
    }
    b.line(`  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.3s ease, box-shadow 0.3s ease;`);
    b.line("}");
    b.line(`.recipe-card-${n}:hover { transform: translateY(-6px); border-color: rgba(255, 255, 255, 0.18); }`);
    b.line("");
  }

  // Бейджи: 12 семейств × 2 стиля
  b.line("");
  b.line("/* ---- Бейджи (recipe-badge) ---- */");
  for (const fam of families) {
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-badge-${fam} {`);
    b.line(`  display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 9999px;`);
    b.line(`  font-size: 0.72rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;`);
    b.line(`  background: hsl(${hue}, ${sat}%, 55% / 0.12); border: 1px solid hsl(${hue}, ${sat}%, 55% / 0.35); color: hsl(${hue}, ${sat}%, 80%);`);
    b.line("}");
    b.line(`.recipe-badge-${fam}-solid {`);
    b.line(`  display: inline-flex; align-items: center; padding: 6px 14px; border-radius: 9999px;`);
    b.line(`  font-size: 0.72rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;`);
    b.line(`  background: linear-gradient(135deg, hsl(${hue}, ${sat}%, 75%), hsl(${hue}, ${sat}%, 48%)); color: hsl(${hue}, 50%, 10%);`);
    b.line(`  box-shadow: 0 6px 18px -6px hsl(${hue}, ${sat}%, 50% / 0.6);`);
    b.line("}");
  }

  // Спиннеры: 24 варианта
  b.line("");
  b.line("/* ---- Спиннеры (recipe-spinner) ---- */");
  for (let n = 1; n <= 24; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    const size = 20 + n * 2;
    b.line(`.recipe-spinner-${n} {`);
    b.line(`  width: ${size}px; height: ${size}px; border-radius: 50%;`);
    b.line(`  border: 3px solid hsl(${hue}, ${sat}%, 55% / 0.2); border-top-color: hsl(${hue}, ${sat}%, 60%);`);
    b.line(`  animation: spin-3 ${(0.7 + n * 0.05).toFixed(2)}s linear infinite;`);
    b.line("}");
  }

  // Прогресс-бары
  b.line("");
  b.line("/* ---- Прогресс-бары (recipe-progress) ---- */");
  for (const fam of families) {
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-progress-${fam} {`);
    b.line(`  width: 100%; height: 8px; border-radius: 9999px; background: hsl(${hue}, ${sat}%, 55% / 0.12); overflow: hidden;`);
    b.line("}");
    b.line(`.recipe-progress-${fam} > span {`);
    b.line(`  display: block; height: 100%; border-radius: 9999px;`);
    b.line(`  background: linear-gradient(90deg, hsl(${hue}, ${sat}%, 70%), hsl(${hue}, ${sat}%, 50%));`);
    b.line(`  box-shadow: 0 0 12px hsl(${hue}, ${sat}%, 55% / 0.6); transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);`);
    b.line("}");
  }

  // Паттерны фона: 20 вариантов
  b.line("");
  b.line("/* ---- Паттерны фона (recipe-pattern) ---- */");
  for (let n = 1; n <= 20; n++) {
    const size = 12 + n * 3;
    const alpha = (0.03 + n * 0.002).toFixed(3);
    const type = n % 4;
    if (type === 0) {
      b.line(`.recipe-pattern-${n} { background-image: linear-gradient(rgba(255,255,255,${alpha}) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,${alpha}) 1px, transparent 1px); background-size: ${size}px ${size}px; }`);
    } else if (type === 1) {
      b.line(`.recipe-pattern-${n} { background-image: radial-gradient(circle, rgba(255,255,255,${alpha}) 1.5px, transparent 1.5px); background-size: ${size}px ${size}px; }`);
    } else if (type === 2) {
      b.line(`.recipe-pattern-${n} { background-image: repeating-linear-gradient(45deg, rgba(255,255,255,${alpha}) 0 2px, transparent 2px ${size}px); }`);
    } else {
      b.line(`.recipe-pattern-${n} { background-image: repeating-linear-gradient(-45deg, rgba(255,255,255,${alpha}) 0 1px, transparent 1px ${size / 2}px), repeating-linear-gradient(45deg, rgba(255,255,255,${alpha}) 0 1px, transparent 1px ${size / 2}px); }`);
    }
  }

  // Дивайдеры
  b.line("");
  b.line("/* ---- Разделители (recipe-divider) ---- */");
  for (let n = 1; n <= 12; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-divider-${n} {`);
    b.line(`  height: 1px; border: none;`);
    b.line(`  background: linear-gradient(90deg, transparent, hsl(${hue}, ${sat}%, 55% / ${(0.3 + n * 0.05).toFixed(2)}), transparent);`);
    b.line(`  margin: ${n * 4}px 0;`);
    b.line("}");
  }

  // Аватары
  b.line("");
  b.line("/* ---- Аватары (recipe-avatar) ---- */");
  for (let n = 1; n <= 12; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    const size = 28 + n * 4;
    b.line(`.recipe-avatar-${n} {`);
    b.line(`  width: ${size}px; height: ${size}px; border-radius: ${n % 3 === 0 ? "50%" : n % 3 === 1 ? "14px" : "8px"};`);
    b.line(`  background: linear-gradient(135deg, hsl(${hue}, ${sat}%, 75%), hsl(${hue}, ${sat}%, 45%));`);
    b.line(`  display: grid; place-items: center; font-weight: 800; color: hsl(${hue}, 50%, 10%);`);
    b.line(`  box-shadow: 0 0 0 2px hsl(${hue}, ${sat}%, 55% / 0.3), 0 8px 20px -8px hsl(${hue}, ${sat}%, 50% / 0.6);`);
    b.line("}");
  }

  // Ховер-эффекты: 30 вариантов
  b.line("");
  b.line("/* ---- Hover-эффекты (recipe-hover) ---- */");
  for (let n = 1; n <= 30; n++) {
    const type = n % 6;
    if (type === 0) {
      b.line(`.recipe-hover-${n} { transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); } .recipe-hover-${n}:hover { transform: translateY(-${4 + n % 10}px) scale(1.01); }`);
    } else if (type === 1) {
      b.line(`.recipe-hover-${n} { transition: transform 0.35s ease; } .recipe-hover-${n}:hover { transform: scale(${(1 + n * 0.005).toFixed(3)}); }`);
    } else if (type === 2) {
      b.line(`.recipe-hover-${n} { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); } .recipe-hover-${n}:hover { transform: rotate(${n % 4}deg) scale(1.03); }`);
    } else if (type === 3) {
      b.line(`.recipe-hover-${n} { transition: box-shadow 0.35s ease, transform 0.35s ease; } .recipe-hover-${n}:hover { box-shadow: 0 ${n}px ${n * 2.5}px -${n / 2}px rgba(0, 0, 0, 0.6); transform: translateY(-2px); }`);
    } else if (type === 4) {
      b.line(`.recipe-hover-${n} { transition: filter 0.35s ease; } .recipe-hover-${n}:hover { filter: brightness(${(1 + n * 0.01).toFixed(2)}) saturate(1.2); }`);
    } else {
      b.line(`.recipe-hover-${n} { transition: transform 0.3s ease, letter-spacing 0.3s ease; } .recipe-hover-${n}:hover { transform: skewX(-${n % 5}deg); letter-spacing: ${(n % 5) * 0.4}px; }`);
    }
  }

  // Оверлеи
  b.line("");
  b.line("/* ---- Оверлеи (recipe-overlay) ---- */");
  for (let n = 1; n <= 12; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-overlay-${n} {`);
    b.line(`  position: absolute; inset: 0; background: linear-gradient(180deg, transparent ${n * 3}%, hsl(${hue}, ${sat}%, 20% / ${(0.4 + n * 0.04).toFixed(2)}) 100%);`);
    b.line("}");
  }

  // Пустые состояния
  b.line("");
  b.line("/* ---- Empty states (recipe-empty) ---- */");
  for (let n = 1; n <= 10; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-empty-${n} {`);
    b.line(`  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${8 + n}px;`);
    b.line(`  padding: ${32 + n * 4}px; text-align: center; color: hsl(${hue}, ${sat}%, 60% / 0.8);`);
    b.line("}");
  }

  // Табы
  b.line("");
  b.line("/* ---- Табы (recipe-tab) ---- */");
  for (let n = 1; n <= 12; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-tabs-${n} { display: flex; gap: 6px; padding: 6px; border-radius: 14px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.07); }`);
    b.line(`.recipe-tab-${n} {`);
    b.line(`  flex: 1; padding: 10px 16px; border-radius: 10px; text-align: center; font-size: 0.85rem; font-weight: 600;`);
    b.line(`  color: var(--text-mid, #b8b8c4); cursor: pointer; transition: all 0.25s ease;`);
    b.line("}");
    b.line(`.recipe-tab-${n}.active, .recipe-tab-${n}:hover {`);
    b.line(`  background: hsl(${hue}, ${sat}%, 55% / 0.15); color: hsl(${hue}, ${sat}%, 80%);`);
    b.line(`  box-shadow: 0 4px 14px -6px hsl(${hue}, ${sat}%, 50% / 0.5);`);
    b.line("}");
  }

  // Тултипы
  b.line("");
  b.line("/* ---- Тултипы (recipe-tip) ---- */");
  for (let n = 1; n <= 24; n++) {
    const pos = n % 4 === 0 ? "top" : n % 4 === 1 ? "right" : n % 4 === 2 ? "bottom" : "left";
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-tip-${n} { position: relative; }`);
    b.line(`.recipe-tip-${n}::after {`);
    b.line(`  content: attr(data-tip); position: absolute; ${pos}: calc(100% + 10px); left: 50%; transform: translateX(-50%) translateY(6px);`);
    b.line(`  padding: 8px 14px; border-radius: 8px; background: hsl(${hue}, 20%, 12%);`);
    b.line(`  border: 1px solid hsl(${hue}, ${sat}%, 55% / 0.4); color: #fff; font-size: 0.74rem; white-space: nowrap;`);
    b.line(`  opacity: 0; pointer-events: none; transition: opacity 0.2s ease, transform 0.2s ease; z-index: 50;`);
    b.line("}");
    b.line(`.recipe-tip-${n}:hover::after { opacity: 1; transform: translateX(-50%) translateY(0); }`);
  }

  // Инпуты
  b.line("");
  b.line("/* ---- Поля ввода (recipe-input) ---- */");
  for (let n = 1; n <= 12; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-input-${n} {`);
    b.line(`  width: 100%; padding: 12px 16px; border-radius: 12px; font-size: 0.92rem;`);
    b.line(`  background: hsl(${hue}, 20%, 10% / 0.6); border: 1px solid hsl(${hue}, ${sat}%, 55% / 0.25); color: #fff;`);
    b.line(`  transition: border-color 0.2s ease, box-shadow 0.2s ease; outline: none;`);
    b.line("}");
    b.line(`.recipe-input-${n}:focus { border-color: hsl(${hue}, ${sat}%, 60%); box-shadow: 0 0 0 4px hsl(${hue}, ${sat}%, 55% / 0.15); }`);
    b.line(`.recipe-input-${n}::placeholder { color: rgba(255, 255, 255, 0.35); }`);
  }

  // Списки
  b.line("");
  b.line("/* ---- Списки (recipe-list) ---- */");
  for (let n = 1; n <= 16; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-list-${n} { display: flex; flex-direction: column; gap: ${4 + n}px; }`);
    b.line(`.recipe-list-${n} > li {`);
    b.line(`  display: flex; align-items: center; gap: 12px; padding: ${10 + (n % 5) * 2}px 16px;`);
    b.line(`  border-radius: 12px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06);`);
    b.line(`  font-size: 0.86rem; transition: all 0.25s ease;`);
    b.line("}");
    b.line(`.recipe-list-${n} > li:hover { background: hsl(${hue}, ${sat}%, 55% / 0.08); border-color: hsl(${hue}, ${sat}%, 55% / 0.3); transform: translateX(4px); }`);
  }

  // Стат-чипы
  b.line("");
  b.line("/* ---- Стат-чипы (recipe-stat) ---- */");
  for (let n = 1; n <= 24; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-stat-${n} {`);
    b.line(`  display: flex; flex-direction: column; gap: 4px; padding: ${14 + (n % 4) * 2}px; text-align: center;`);
    b.line(`  border-radius: 16px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.07);`);
    b.line("}");
    b.line(`.recipe-stat-${n} b { font-size: ${1.2 + n * 0.04}rem; color: hsl(${hue}, ${sat}%, 75%); }`);
    b.line(`.recipe-stat-${n} span { font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255, 255, 255, 0.4); }`);
  }

  // Кастомные скроллбары
  b.line("");
  b.line("/* ---- Кастомные скроллбары (recipe-scrollbar) ---- */");
  for (let n = 1; n <= 16; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    const width = 6 + n;
    b.line(`.recipe-scrollbar-${n} { overflow-y: auto; scrollbar-width: thin; scrollbar-color: hsl(${hue}, ${sat}%, 55% / 0.6) transparent; }`);
    b.line(`.recipe-scrollbar-${n}::-webkit-scrollbar { width: ${width}px; }`);
    b.line(`.recipe-scrollbar-${n}::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.04); border-radius: ${width}px; }`);
    b.line(`.recipe-scrollbar-${n}::-webkit-scrollbar-thumb { background: hsl(${hue}, ${sat}%, 50% / 0.55); border-radius: ${width}px; }`);
    b.line(`.recipe-scrollbar-${n}::-webkit-scrollbar-thumb:hover { background: hsl(${hue}, ${sat}%, 60%); }`);
  }

  // Навбары
  b.line("");
  b.line("/* ---- Навбары (recipe-nav) ---- */");
  for (let n = 1; n <= 12; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-nav-${n} {`);
    b.line(`  display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 24px;`);
    b.line(`  background: rgba(8, 8, 13, ${(0.55 + n * 0.03).toFixed(2)}); backdrop-filter: blur(${14 + n}px);`);
    b.line(`  border-bottom: 1px solid hsl(${hue}, ${sat}%, 55% / ${(0.08 + n * 0.015).toFixed(2)});`);
    b.line(`  position: sticky; top: 0; z-index: 100;`);
    b.line("}");
    b.line(`.recipe-nav-${n} a { padding: 8px 14px; border-radius: 9999px; font-size: 0.86rem; color: rgba(255, 255, 255, 0.7); transition: all 0.2s ease; }`);
    b.line(`.recipe-nav-${n} a:hover { color: hsl(${hue}, ${sat}%, 80%); background: hsl(${hue}, ${sat}%, 55% / 0.1); }`);
  }

  // Hero-блоки
  b.line("");
  b.line("/* ---- Hero-блоки (recipe-hero) ---- */");
  for (let n = 1; n <= 12; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-hero-${n} {`);
    b.line(`  position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${14 + n}px;`);
    b.line(`  min-height: ${60 + n * 3}vh; padding: 48px 24px; text-align: center; overflow: hidden;`);
    b.line(`  background: radial-gradient(ellipse at ${20 + n * 5}% ${30}%, hsl(${hue}, ${sat}%, 50% / 0.16), transparent 55%),`);
    b.line(`    radial-gradient(ellipse at ${80 - n * 3}% ${70}%, hsl(${hue + 60}, ${sat}%, 50% / 0.12), transparent 55%);`);
    b.line("}");
  }

  // Поповеры
  b.line("");
  b.line("/* ---- Поповеры (recipe-popover) ---- */");
  for (let n = 1; n <= 12; n++) {
    const fam = families[n % families.length];
    const [hue, sat] = hueSat[fam];
    b.line(`.recipe-popover-${n} {`);
    b.line(`  position: absolute; padding: ${14 + n}px; border-radius: 16px; background: rgba(18, 18, 26, 0.95);`);
    b.line(`  border: 1px solid hsl(${hue}, ${sat}%, 55% / 0.3); box-shadow: 0 ${n * 2}px ${n * 4}px -${n}px rgba(0, 0, 0, 0.7);`);
    b.line(`  backdrop-filter: blur(18px); z-index: 80; animation: fade-up-5 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) both;`);
    b.line("}");
  }

  // Сетки
  b.line("");
  b.line("/* ---- Сетки (recipe-grid) ---- */");
  for (let n = 1; n <= 12; n++) {
    b.line(`.recipe-grid-${n} { display: grid; grid-template-columns: repeat(${n}, minmax(0, 1fr)); gap: ${8 + n * 2}px; }`);
    b.line(`@media (max-width: 900px) { .recipe-grid-${n} { grid-template-columns: repeat(${Math.max(1, Math.ceil(n / 2))}, minmax(0, 1fr)); } }`);
    b.line(`@media (max-width: 560px) { .recipe-grid-${n} { grid-template-columns: 1fr; } }`);
  }

  writeFileSync(join(OUT, "snippets.css"), b.text);
  return b.lines;
}

/* ============================================================
   RUN
   ============================================================ */
const u = genUtilities();
const p = genPalette();
const a = genAnimations();
const s = genSnippets();
const total = u + p + a + s;
console.log("✅ gen-css завершён:");
console.log(`   utilities.css        → ${u.toLocaleString("ru-RU")} строк`);
console.log(`   palette.css          → ${p.toLocaleString("ru-RU")} строк`);
console.log(`   animation-library.css→ ${a.toLocaleString("ru-RU")} строк`);
console.log(`   snippets.css         → ${s.toLocaleString("ru-RU")} строк`);
console.log(`   ИТОГО               → ${total.toLocaleString("ru-RU")} строк`);
