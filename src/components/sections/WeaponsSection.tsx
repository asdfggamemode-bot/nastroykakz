import { useMemo, useState } from "react";
import { WEAPONS, WEAPON_CLASS_LABELS, type WeaponClass } from "../../data/weapons";
import { GEN_WEAPONS } from "../../data/gen/genWeapons";
import { useInView } from "../../hooks/useInView";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

const ALL_WEAPONS = [...WEAPONS, ...GEN_WEAPONS];

const STAT_LABELS: { key: keyof typeof WEAPONS[number]["stats"]; label: string }[] = [
  { key: "damage", label: "Урон" },
  { key: "rate", label: "Скор." },
  { key: "range", label: "Дальн." },
  { key: "reload", label: "Перезар." },
  { key: "mag", label: "Магаз." },
  { key: "mobility", label: "Моб." },
];

interface WeaponCardProps {
  weapon: (typeof WEAPONS)[number];
}

function WeaponCard({ weapon }: WeaponCardProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={cn("glass glass-hover weapon-card", inView && "is-visible")}>
      <div className="weapon-top">
        <div>
          <div className="weapon-name">{weapon.name}</div>
          <div className="weapon-class">{weapon.classLabel}</div>
        </div>
        <span className={cn("weapon-tier", `tier-${weapon.tier.toLowerCase()}`)}>{weapon.tier}</span>
      </div>
      <div className="weapon-stats">
        {STAT_LABELS.map((s, i) => {
          const value = weapon.stats[s.key];
          const fill = s.key === "mag" ? Math.min(value / 100, 1) : value;
          return (
            <div key={s.key} className="weapon-stat-row">
              <span>{s.label}</span>
              <div className="weapon-stat-track">
                <div
                  className="weapon-stat-fill"
                  style={{ ["--fill" as string]: `${fill * 100}%`, ["--bar-index" as string]: i }}
                />
              </div>
              <span className="weapon-stat-value">{value}</span>
            </div>
          );
        })}
      </div>
      <p style={{ fontSize: "0.74rem", color: "var(--text-low)", lineHeight: 1.55, marginTop: "auto" }}>💡 {weapon.tip}</p>
    </div>
  );
}

/**
 * База оружия с поиском и фильтрами по классам.
 */
export default function WeaponsSection() {
  const [query, setQuery] = useState("");
  const [cls, setCls] = useState<"all" | WeaponClass>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_WEAPONS.filter((w) => {
      const byClass = cls === "all" || w.className === cls;
      const byQuery = !q || w.name.toLowerCase().includes(q) || w.classLabel.toLowerCase().includes(q);
      return byClass && byQuery;
    });
  }, [query, cls]);

  return (
    <section className="section" id="weapons">
      <div className="section-inner">
        <SectionHeader
          eyebrow="Weapons DB"
          badgeClass="badge-fire"
          title={
            <>
              База <span className="text-grad-fire">оружия</span>
            </>
          }
          desc="Характеристики, тир-листы и советы по каждому стволу. Ищи и фильтруй по классам."
        />

        <Reveal>
          <div className="weapon-search">
            <span className="weapon-search-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              className="input"
              placeholder="Найти оружие: AK-47, AWM, M1887..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Поиск оружия"
            />
          </div>
          <div className="weapon-filters">
            <button className={cn("chip", cls === "all" && "active")} onClick={() => setCls("all")}>
              Все ({ALL_WEAPONS.length})
            </button>
            {(Object.entries(WEAPON_CLASS_LABELS) as [WeaponClass, string][]).map(([id, label]) => (
              <button key={id} className={cn("chip", cls === id && "active")} onClick={() => setCls(id)}>
                {label}
              </button>
            ))}
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <div className="glass center" style={{ padding: 60, color: "var(--text-low)" }}>
            Ничего не найдено 😔 Попробуй другой запрос
          </div>
        ) : (
          <div className="weapon-grid">
            {filtered.map((w) => (
              <WeaponCard key={w.id} weapon={w} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
