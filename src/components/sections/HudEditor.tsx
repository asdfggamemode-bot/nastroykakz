import { useCallback, useRef, useState } from "react";
import { clamp, copyText } from "../../utils/format";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useToast } from "../ui/ToastSystem";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

interface HudButton {
  id: string;
  label: string;
  cls: string;
  x: number; // % от левого края
  y: number; // % от верхнего края
  size: number; // px
  visible: boolean;
}

const BASE_LAYOUT_2: HudButton[] = [
  { id: "fire", label: "FIRE", cls: "hud-btn-fire", x: 78, y: 70, size: 62, visible: true },
  { id: "jump", label: "JUMP", cls: "hud-btn-jump", x: 24, y: 72, size: 46, visible: true },
  { id: "crouch", label: "CRH", cls: "hud-btn-crouch", x: 8, y: 50, size: 38, visible: true },
  { id: "aim", label: "AIM", cls: "hud-btn-aim", x: 68, y: 40, size: 36, visible: true },
  { id: "reload", label: "RLD", cls: "hud-btn-utility", x: 40, y: 86, size: 36, visible: true },
  { id: "map", label: "MAP", cls: "hud-btn-neutral", x: 8, y: 10, size: 32, visible: true },
  { id: "medkit", label: "MED", cls: "hud-btn-utility", x: 90, y: 42, size: 34, visible: true },
  { id: "grenade", label: "GRN", cls: "hud-btn-utility", x: 52, y: 12, size: 32, visible: true },
];

const LAYOUT_3: HudButton[] = [
  { id: "fire", label: "FIRE", cls: "hud-btn-fire", x: 82, y: 66, size: 60, visible: true },
  { id: "jump", label: "JUMP", cls: "hud-btn-jump", x: 60, y: 82, size: 44, visible: true },
  { id: "crouch", label: "CRH", cls: "hud-btn-crouch", x: 34, y: 84, size: 40, visible: true },
  { id: "aim", label: "AIM", cls: "hud-btn-aim", x: 74, y: 26, size: 36, visible: true },
  { id: "reload", label: "RLD", cls: "hud-btn-utility", x: 14, y: 60, size: 34, visible: true },
  { id: "map", label: "MAP", cls: "hud-btn-neutral", x: 8, y: 10, size: 32, visible: true },
  { id: "medkit", label: "MED", cls: "hud-btn-utility", x: 90, y: 44, size: 34, visible: true },
  { id: "grenade", label: "GRN", cls: "hud-btn-utility", x: 50, y: 44, size: 32, visible: true },
];

const LAYOUT_4: HudButton[] = [
  { id: "fire", label: "FIRE", cls: "hud-btn-fire", x: 86, y: 74, size: 64, visible: true },
  { id: "jump", label: "JUMP", cls: "hud-btn-jump", x: 56, y: 78, size: 46, visible: true },
  { id: "crouch", label: "CRH", cls: "hud-btn-crouch", x: 26, y: 80, size: 42, visible: true },
  { id: "aim", label: "AIM", cls: "hud-btn-aim", x: 78, y: 22, size: 38, visible: true },
  { id: "reload", label: "RLD", cls: "hud-btn-utility", x: 10, y: 56, size: 36, visible: true },
  { id: "map", label: "MAP", cls: "hud-btn-neutral", x: 8, y: 8, size: 32, visible: true },
  { id: "medkit", label: "MED", cls: "hud-btn-utility", x: 92, y: 40, size: 36, visible: true },
  { id: "grenade", label: "GRN", cls: "hud-btn-utility", x: 54, y: 46, size: 34, visible: true },
  { id: "backpack", label: "BP", cls: "hud-btn-neutral", x: 38, y: 12, size: 32, visible: true },
];

const SNAP = 2.5; // шаг сетки в %

/**
 * HUD-редактор: перетаскивание кнопок с привязкой к сетке,
 * настройка размера/прозрачности, шаблоны 2/3/4 пальца, экспорт кода.
 */
export default function HudEditor() {
  const [buttons, setButtons] = useLocalStorage<HudButton[]>("ffkz:hud", BASE_LAYOUT_2);
  const [selected, setSelected] = useState<string>("fire");
  const [opacity, setOpacity] = useLocalStorage<number>("ffkz:hud-opacity", 100);
  const [snapOn, setSnapOn] = useLocalStorage<boolean>("ffkz:hud-snap", true);
  const zoneRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const { toast } = useToast();

  const selectedBtn = buttons.find((b) => b.id === selected) ?? buttons[0];

  const posToPercent = useCallback((clientX: number, clientY: number) => {
    const zone = zoneRef.current;
    if (!zone) return { x: 50, y: 50 };
    const rect = zone.getBoundingClientRect();
    let x = ((clientX - rect.left) / rect.width) * 100;
    let y = ((clientY - rect.top) / rect.height) * 100;
    if (snapOn) {
      x = Math.round(x / SNAP) * SNAP;
      y = Math.round(y / SNAP) * SNAP;
    }
    return { x: clamp(x, 0, 100), y: clamp(y, 0, 100) };
  }, [snapOn]);

  const onPointerDown = (e: React.PointerEvent, id: string) => {
    e.preventDefault();
    const zone = zoneRef.current;
    if (!zone) return;
    const rect = zone.getBoundingClientRect();
    const btn = buttons.find((b) => b.id === id);
    if (!btn) return;

    setSelected(id);
    const centerX = rect.left + (btn.x / 100) * rect.width;
    const centerY = rect.top + (btn.y / 100) * rect.height;
    dragRef.current = { id, offsetX: e.clientX - centerX, offsetY: e.clientY - centerY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    if (!drag) return;
    const { x, y } = posToPercent(e.clientX - drag.offsetX, e.clientY - drag.offsetY);
    setButtons((prev) => prev.map((b) => (b.id === drag.id ? { ...b, x, y } : b)));
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const applyLayout = (layout: HudButton[]) => {
    setButtons(layout);
    toast("Шаблон HUD применён");
  };

  const toggleVisibility = (id: string) => {
    setButtons((prev) => prev.map((b) => (b.id === id ? { ...b, visible: !b.visible } : b)));
  };

  const resizeSelected = (size: number) => {
    setButtons((prev) => prev.map((b) => (b.id === selected ? { ...b, size: clamp(size, 24, 90) } : b)));
  };

  const exportLayout = async () => {
    const code = buttons
      .map((b) => `${b.id}:${Math.round(b.x)}:${Math.round(b.y)}:${Math.round(b.size)}:${b.visible ? 1 : 0}`)
      .join("|");
    const ok = await copyText(`FFHUD-${code}`);
    toast(ok ? "Код HUD скопирован в буфер" : "Не удалось скопировать", ok ? "success" : "error");
  };

  const resetLayout = () => {
    setButtons(BASE_LAYOUT_2);
    setOpacity(100);
    toast("HUD сброшен к базовому шаблону", "info");
  };

  return (
    <section className="section section-alt" id="hud">
      <div className="section-inner">
        <SectionHeader
          eyebrow="HUD Editor"
          badgeClass="badge-royal"
          title={
            <>
              Собери свой <span className="text-grad-royal">HUD</span>
            </>
          }
          desc="Перетаскивай кнопки прямо на макете. Включай сетку для точности, меняй размер и прозрачность."
        />

        <div className="grid-2" style={{ alignItems: "start" }}>
          <Reveal variant="left">
            <div className="glass sens-card">
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="phone-frame" style={{ width: "min(300px, 70vw)" }}>
                  <div className="phone-notch" />
                  <div className="phone-screen" style={{ padding: 12 }}>
                    <div className="phone-hud-zone" ref={zoneRef} onPointerMove={onPointerMove} onPointerUp={onPointerUp}>
                      {buttons.map((b) =>
                        b.visible ? (
                          <button
                            key={b.id}
                            type="button"
                            className={cn("hud-btn", b.cls, selected === b.id && "selected")}
                            style={{
                              left: `${b.x}%`,
                              top: `${b.y}%`,
                              width: b.size,
                              height: b.size,
                              transform: "translate(-50%, -50%)",
                              opacity: opacity / 100,
                            }}
                            onPointerDown={(e) => onPointerDown(e, b.id)}
                            aria-label={`Кнопка ${b.label}`}
                          >
                            <span className="hud-btn-label">{b.label}</span>
                          </button>
                        ) : null,
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <p style={{ textAlign: "center", fontSize: "0.76rem", color: "var(--text-low)", marginTop: 14 }}>
                👆 Тащи кнопку, чтобы переместить · сетка {SNAP}%
              </p>
            </div>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <div className="glass sens-card">
              <div className="graph-title">
                <h3>Настройка кнопки</h3>
                <span className="badge badge-royal">{selectedBtn?.label ?? "—"}</span>
              </div>

              <div className="sens-row">
                <div className="sens-meta">
                  <div className="sens-name">Размер</div>
                  <div className="sens-hint">Диаметр выбранной кнопки</div>
                </div>
                <input
                  type="range"
                  className="range range-venom"
                  min={24}
                  max={90}
                  value={selectedBtn?.size ?? 40}
                  style={{ ["--range-progress" as string]: `${((selectedBtn?.size ?? 40) - 24) / 66 * 100}%` }}
                  onChange={(e) => resizeSelected(Number(e.target.value))}
                />
                <span className="sens-value" style={{ color: "var(--venom-300)" }}>{selectedBtn?.size ?? 40}</span>
              </div>

              <div className="sens-row">
                <div className="sens-meta">
                  <div className="sens-name">Прозрачность</div>
                  <div className="sens-hint">Все кнопки сразу</div>
                </div>
                <input
                  type="range"
                  className="range range-venom"
                  min={25}
                  max={100}
                  value={opacity}
                  style={{ ["--range-progress" as string]: `${((opacity - 25) / 75) * 100}%` }}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                />
                <span className="sens-value" style={{ color: "var(--venom-300)" }}>{opacity}%</span>
              </div>

              <div className="sens-row" style={{ borderBottom: "none" }}>
                <label className="switch" style={{ width: "100%" }}>
                  <input type="checkbox" checked={snapOn} onChange={(e) => setSnapOn(e.target.checked)} />
                  <span className="switch-track" />
                  <span className="switch-label">Привязка к сетке (точность)</span>
                </label>
              </div>

              <hr className="hr-glow" />

              <div className="stack stack-3" style={{ marginTop: 16 }}>
                <div className="sens-name">Шаблоны раскладки</div>
                <div className="row wrap" style={{ gap: 8 }}>
                  <button className="chip" onClick={() => applyLayout(BASE_LAYOUT_2)}>✌️ 2 пальца</button>
                  <button className="chip" onClick={() => applyLayout(LAYOUT_3)}>🖐️ 3 пальца</button>
                  <button className="chip" onClick={() => applyLayout(LAYOUT_4)}>🔥 4 пальца</button>
                </div>

                <div className="sens-name">Видимость кнопок</div>
                <div className="row wrap" style={{ gap: 8 }}>
                  {buttons.map((b) => (
                    <button key={b.id} className={cn("chip", b.visible && "active")} onClick={() => toggleVisibility(b.id)}>
                      {b.visible ? "👁️" : "🚫"} {b.label}
                    </button>
                  ))}
                </div>

                <div className="row wrap" style={{ gap: 10, marginTop: 8 }}>
                  <button className="btn btn-fire btn-shine" onClick={exportLayout}>📋 Экспорт кода</button>
                  <button className="btn btn-ghost" onClick={resetLayout}>↺ Сбросить</button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
