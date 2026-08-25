import { useMemo, useState } from "react";
import { clamp } from "../../utils/format";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

const GRAPHICS_PRESETS = [
  {
    id: "smooth",
    name: "Плавный (Smooth)",
    desc: "Максимум FPS",
    settings: { graphics: "Гладкая", res: "Низкая", shadows: "Выкл", effects: "Низкие", fps: "Высокий" },
    color: "var(--venom-300)",
    badge: "badge-venom",
  },
  {
    id: "standard",
    name: "Стандарт",
    desc: "Баланс качества и FPS",
    settings: { graphics: "Стандарт", res: "Средняя", shadows: "Выкл", effects: "Средние", fps: "Высокий" },
    color: "var(--ice-300)",
    badge: "badge-ice",
  },
  {
    id: "ultra",
    name: "Ультра",
    desc: "Красивая картинка",
    settings: { graphics: "Ультра", res: "Высокая", shadows: "Вкл", effects: "Высокие", fps: "Средний" },
    color: "var(--royal-400)",
    badge: "badge-royal",
  },
];

/**
 * DPI-калькулятор для эмуляторов + пресеты графики.
 */
export default function DpiSection() {
  const [dpi, setDpi] = useLocalStorage<number>("ffkz:dpi", 800);
  const [sens, setSens] = useLocalStorage<number>("ffkz:dpi-sens", 100);
  const [resolution, setResolution] = useState("1920x1080");

  const eDPI = useMemo(() => Math.round((dpi * sens) / 100), [dpi, sens]);

  const verdict = useMemo(() => {
    if (eDPI < 400) return { text: "Очень низкий eDPI — точный снайпинг, но медленные развороты", color: "var(--ice-300)" };
    if (eDPI <= 900) return { text: "Оптимальный eDPI — баланс точности и скорости", color: "var(--venom-300)" };
    if (eDPI <= 1600) return { text: "Высокий eDPI — быстрые развороты, сложнее целиться в голову", color: "var(--fire-300)" };
    return { text: "Экстремальный eDPI — только для сверхвысокой чувствительности", color: "var(--crimson-400)" };
  }, [eDPI]);

  return (
    <section className="section" id="dpi">
      <div className="section-inner">
        <SectionHeader
          eyebrow="DPI & Графика"
          badgeClass="badge-ice"
          title={
            <>
              DPI-калькулятор <span className="text-grad-ice">для эмуляторов</span>
            </>
          }
          desc="Играешь на ПК через эмулятор? Подбери DPI мыши и внутриигровую сенсу, чтобы eDPI попал в золотую зону."
        />

        <div className="grid-2" style={{ alignItems: "start" }}>
          <Reveal variant="left">
            <div className="glass sens-card">
              <div className="sens-row">
                <span className="sens-icon">🖱️</span>
                <div className="sens-meta">
                  <div className="sens-name">DPI мыши</div>
                  <div className="sens-hint">Настройка в драйвере мыши</div>
                </div>
                <input
                  type="range"
                  className="range range-ice"
                  min={200}
                  max={6400}
                  step={100}
                  value={dpi}
                  style={{ ["--range-progress" as string]: `${((dpi - 200) / 6200) * 100}%` }}
                  onChange={(e) => setDpi(clamp(Number(e.target.value), 200, 6400))}
                />
                <span className="sens-value" style={{ color: "var(--ice-300)" }}>{dpi}</span>
              </div>

              <div className="sens-row">
                <span className="sens-icon">🎯</span>
                <div className="sens-meta">
                  <div className="sens-name">Сенса в игре</div>
                  <div className="sens-hint">Общий параметр в настройках FF</div>
                </div>
                <input
                  type="range"
                  className="range range-ice"
                  min={10}
                  max={200}
                  value={sens}
                  style={{ ["--range-progress" as string]: `${((sens - 10) / 190) * 100}%` }}
                  onChange={(e) => setSens(clamp(Number(e.target.value), 10, 200))}
                />
                <span className="sens-value" style={{ color: "var(--ice-300)" }}>{sens}</span>
              </div>

              <div className="sens-row" style={{ borderBottom: "none" }}>
                <span className="sens-icon">🖥️</span>
                <div className="sens-meta">
                  <div className="sens-name">Разрешение окна</div>
                  <div className="sens-hint">Размер окна эмулятора</div>
                </div>
                <select className="input" style={{ width: 150 }} value={resolution} onChange={(e) => setResolution(e.target.value)}>
                  <option value="1280x720">1280×720</option>
                  <option value="1920x1080">1920×1080</option>
                  <option value="2560x1440">2560×1440</option>
                </select>
              </div>

              <div className="glass glass-strong" style={{ marginTop: 20, padding: 22, textAlign: "center" }}>
                <div style={{ fontSize: "0.74rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-low)" }}>
                  Твой eDPI
                </div>
                <div className="font-display" style={{ fontSize: "2.6rem", fontWeight: 800, color: verdict.color, textShadow: `0 0 30px ${verdict.color}` }}>
                  {eDPI}
                </div>
                <p style={{ fontSize: "0.82rem", color: "var(--text-mid)", marginTop: 6 }}>{verdict.text}</p>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <div className="stack stack-4">
              {GRAPHICS_PRESETS.map((p) => (
                <div key={p.id} className="glass glass-hover preset-card">
                  <div className="row between">
                    <div>
                      <div className="preset-name">{p.name}</div>
                      <div className="preset-tag">{p.desc}</div>
                    </div>
                    <span className={`badge ${p.badge}`}>Preset</span>
                  </div>
                  <div className="row wrap" style={{ gap: 8 }}>
                    {Object.entries(p.settings).map(([k, v]) => (
                      <span key={k} className="chip" style={{ fontSize: "0.72rem" }}>
                        {k}: <b style={{ color: p.color }}>{v}</b>
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="glass" style={{ padding: 18, borderColor: "rgba(34,211,238,0.25)" }}>
                <p style={{ fontSize: "0.8rem", color: "var(--text-mid)" }}>
                  ⚠️ <b>Важно:</b> на телефонах DPI системно не меняется — там работает только внутриигровая сенса.
                  Калькулятор нужен тем, кто играет на ПК через эмулятор (BlueStacks, LDPlayer, MEmu).
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
