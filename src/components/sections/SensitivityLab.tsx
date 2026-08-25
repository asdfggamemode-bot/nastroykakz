import { useMemo, useState } from "react";
import { DEFAULT_SENS, SENS_FIELDS, type SensConfig } from "../../data/presets";
import { buildSensCode, clamp, copyText, randInt, sliderProgress } from "../../utils/format";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useToast } from "../ui/ToastSystem";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

const ICONS: Record<string, string> = {
  general: "🎯",
  redDot: "🔴",
  scope2x: "🔍",
  scope4x: "🔭",
  sniper: "🎯",
  freeLook: "👁️",
};

interface RadarProps {
  sens: SensConfig;
}

/** Живой радар-визуализация сенсы */
function SensRadar({ sens }: RadarProps) {
  const values = SENS_FIELDS.map((f) => sens[f.key] / f.max);

  return (
    <div className="radar">
      <div className="radar-rings" />
      <div className="radar-cross" />
      <div className="radar-sweep" />
      <div className="radar-ping" />
      <svg viewBox="0 0 200 200" style={{ position: "relative", width: "100%", height: "100%" }}>
        <polygon
          points={SENS_FIELDS.map((_, i) => {
            const angle = (Math.PI * 2 * i) / SENS_FIELDS.length - Math.PI / 2;
            const r = 30 + values[i] * 62;
            return `${100 + Math.cos(angle) * r},${100 + Math.sin(angle) * r}`;
          }).join(" ")}
          fill="rgba(249,115,22,0.22)"
          stroke="rgba(255,179,64,0.9)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {SENS_FIELDS.map((f, i) => {
          const angle = (Math.PI * 2 * i) / SENS_FIELDS.length - Math.PI / 2;
          const r = 30 + values[i] * 62;
          return <circle key={f.key} cx={100 + Math.cos(angle) * r} cy={100 + Math.sin(angle) * r} r="3.4" fill="#fff" />;
        })}
      </svg>
    </div>
  );
}

/**
 * Sensitivity Lab — основной инструмент: слайдеры сенсы, радар,
 * генерация кода, случайная настройка и сброс.
 */
export default function SensitivityLab() {
  const [sens, setSens] = useLocalStorage<SensConfig>("ffkz:sens", DEFAULT_SENS);
  const [popped, setPopped] = useState<string | null>(null);
  const { toast } = useToast();

  const code = useMemo(() => buildSensCode(sens), [sens]);

  const set = (key: keyof SensConfig, value: number) => {
    setSens((prev) => ({ ...prev, [key]: value }));
    setPopped(key);
    window.setTimeout(() => setPopped(null), 400);
  };

  const randomize = () => {
    const next: SensConfig = {
      general: randInt(85, 200),
      redDot: randInt(80, 190),
      scope2x: randInt(70, 170),
      scope4x: randInt(60, 145),
      sniper: randInt(35, 90),
      freeLook: randInt(60, 140),
    };
    setSens(next);
    toast("Сгенерирована новая сенса", "info");
  };

  const resetAll = () => {
    setSens(DEFAULT_SENS);
    toast("Сенса сброшена до базы");
  };

  const copyCode = async () => {
    const ok = await copyText(code);
    toast(ok ? `Код ${code} скопирован` : "Не удалось скопировать", ok ? "success" : "error");
  };

  return (
    <section className="section" id="sens">
      <div className="section-inner">
        <SectionHeader
          eyebrow="Sensitivity Lab"
          badgeClass="badge-fire"
          title={
            <>
              Твоя идеальная <span className="text-grad-fire">сенса</span>
            </>
          }
          desc="Двигай слайдеры — радар обновляется вживую. Код настройки можно скопировать и сохранить."
        />

        <div className="grid-2" style={{ alignItems: "start" }}>
          <Reveal variant="left">
            <div className="glass sens-card">
              {SENS_FIELDS.map((field) => {
                const value = sens[field.key];
                const progress = sliderProgress(value, field.min, field.max);
                return (
                  <div className="sens-row" key={field.key}>
                    <span className="sens-icon" role="img" aria-label={field.label}>
                      {ICONS[field.key]}
                    </span>
                    <div className="sens-meta">
                      <div className="sens-name">{field.label}</div>
                      <div className="sens-hint">{field.hint}</div>
                    </div>
                    <input
                      type="range"
                      className="range"
                      min={field.min}
                      max={field.max}
                      value={value}
                      aria-label={field.label}
                      style={{ ["--range-progress" as string]: `${progress}%` }}
                      onChange={(e) => set(field.key, clamp(Number(e.target.value), field.min, field.max))}
                    />
                    <span className={cn("sens-value", popped === field.key && "pop")}>{value}</span>
                  </div>
                );
              })}

              <div className="sens-code">
                <span>⌘</span>
                <span className="grow">{code}</span>
                <button className="btn btn-ghost btn-sm tip" data-tip="Скопировать код" onClick={copyCode} aria-label="Скопировать код">
                  📋
                </button>
              </div>

              <div className="row wrap" style={{ gap: 12, marginTop: 18 }}>
                <button className="btn btn-fire btn-shine" onClick={randomize}>
                  🎲 Сгенерировать
                </button>
                <button className="btn btn-ghost" onClick={resetAll}>
                  ↺ Сбросить
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <div className="glass sens-card">
              <div className="graph-title">
                <h3>Живой радар сенсы</h3>
                <span className="badge badge-ice">
                  <span className="badge-dot badge-dot-pulse" />
                  LIVE
                </span>
              </div>
              <SensRadar sens={sens} />
              <hr className="hr-glow" style={{ margin: "18px 0" }} />
              <div className="stack stack-2" style={{ fontSize: "0.8rem", color: "var(--text-low)" }}>
                <div className="row between">
                  <span>Рекомендуемый общий диапазон</span>
                  <span className="font-mono" style={{ color: "var(--venom-300)" }}>90–110</span>
                </div>
                <div className="row between">
                  <span>Твой общий</span>
                  <span className="font-mono" style={{ color: sens.general >= 90 && sens.general <= 110 ? "var(--venom-300)" : "var(--fire-300)" }}>
                    {sens.general}
                  </span>
                </div>
                <div className="row between">
                  <span>Снайперская рекомендация</span>
                  <span className="font-mono" style={{ color: "var(--venom-300)" }}>45–65</span>
                </div>
                <div className="row between">
                  <span>Твой снайпер</span>
                  <span className="font-mono" style={{ color: sens.sniper >= 45 && sens.sniper <= 65 ? "var(--venom-300)" : "var(--fire-300)" }}>
                    {sens.sniper}
                  </span>
                </div>
              </div>
              <p style={{ marginTop: 14, fontSize: "0.78rem", color: "var(--text-low)" }}>
                💡 Тест 180°: один свайп по экрану должен разворачивать камеру ровно на 180 градусов.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
