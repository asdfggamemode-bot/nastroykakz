import { useMemo, useState } from "react";
import { PRESETS, SENS_FIELDS, STYLE_LABELS, type Preset, type SensConfig } from "../../data/presets";
import { GEN_PRESETS } from "../../data/gen/genPresets";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useToast } from "../ui/ToastSystem";
import { useInView } from "../../hooks/useInView";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

const ALL_PRESETS: Preset[] = [...PRESETS, ...GEN_PRESETS];

const STYLE_ICONS: Record<Preset["style"], string> = {
  aggressive: "⚡",
  sniper: "🎯",
  balanced: "⚖️",
  rusher: "💨",
};

function Stars({ rating }: { rating: number }) {
  return (
    <span style={{ color: "var(--fire-400)", fontSize: "0.8rem", letterSpacing: 2 }} aria-label={`Рейтинг ${rating}`}>
      {"★".repeat(Math.round(rating))}
      <span style={{ color: "var(--text-faint)" }}>{"★".repeat(5 - Math.round(rating))}</span>
    </span>
  );
}

interface PresetCardProps {
  preset: Preset;
  onApply: (sens: SensConfig) => void;
}

function PresetCard({ preset, onApply }: PresetCardProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={cn("glass glass-hover preset-card", inView && "is-visible")}>
      <div className="preset-top">
        <span className="preset-avatar" style={{ background: preset.avatarGradient, color: "rgba(0,0,0,0.72)" }}>
          {preset.nick.slice(0, 2).toUpperCase()}
        </span>
        <div className="grow">
          <div className="preset-name">{preset.nick}</div>
          <div className="preset-tag">
            {preset.tag} · {preset.device} · {preset.hud} пальца
          </div>
        </div>
        <span className="badge badge-fire">
          {STYLE_ICONS[preset.style]} {STYLE_LABELS[preset.style]}
        </span>
      </div>

      <div className="preset-bars">
        {SENS_FIELDS.map((f) => {
          const value = preset.sens[f.key];
          return (
            <div key={f.key} className="preset-bar-row">
              <span>{f.label}</span>
              <div className="preset-bar-track">
                <div className="preset-bar-fill" style={{ ["--fill" as string]: `${(value / f.max) * 100}%` }} />
              </div>
              <span className="preset-bar-value">{value}</span>
            </div>
          );
        })}
      </div>

      <p style={{ fontSize: "0.78rem", color: "var(--text-low)", lineHeight: 1.55 }}>{preset.description}</p>

      <div className="preset-actions">
        <button className="btn btn-fire btn-sm btn-shine grow" onClick={() => onApply(preset.sens)}>
          Применить сенсу
        </button>
        <span className="tip" data-tip={`Рейтинг: ${preset.rating}/5`}>
          <Stars rating={preset.rating} />
        </span>
      </div>
    </div>
  );
}

/**
 * Галерея пресетов: ручные + сгенерированная коллекция. Фильтр по стилю игры.
 */
export default function PresetsSection() {
  const [, setSens] = useLocalStorage<SensConfig>("ffkz:sens", PRESETS[0].sens);
  const [filter, setFilter] = useState<"all" | Preset["style"]>("all");
  const { toast } = useToast();

  const filtered = useMemo(
    () => (filter === "all" ? ALL_PRESETS : ALL_PRESETS.filter((p) => p.style === filter)),
    [filter],
  );

  const apply = (sens: SensConfig) => {
    setSens(sens);
    toast("Сенса применена! Открыта в Sensitivity Lab", "success");
    window.setTimeout(() => document.querySelector("#sens")?.scrollIntoView({ behavior: "smooth" }), 600);
  };

  return (
    <section className="section section-alt" id="presets">
      <div className="section-inner">
        <SectionHeader
          eyebrow="Presets"
          badgeClass="badge-royal"
          title={
            <>
              Сенсы <span className="text-grad-royal">топ-игроков</span>
            </>
          }
          desc={`${ALL_PRESETS.length} готовых конфигураций: применяй в один клик и калибруй под себя.`}
        />

        <Reveal>
          <div className="row wrap center" style={{ gap: 8, marginBottom: 34, justifyContent: "center" }}>
            <button className={cn("chip", filter === "all" && "active")} onClick={() => setFilter("all")}>
              Все ({ALL_PRESETS.length})
            </button>
            {(Object.keys(STYLE_LABELS) as Preset["style"][]).map((s) => (
              <button key={s} className={cn("chip", filter === s && "active")} onClick={() => setFilter(s)}>
                {STYLE_ICONS[s]} {STYLE_LABELS[s]}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid-3">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <PresetCard preset={p} onApply={apply} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
