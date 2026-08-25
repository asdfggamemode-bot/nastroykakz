import { useMemo, useState } from "react";
import { TIPS, TIP_CATEGORIES } from "../../data/tips";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

/**
 * Про-советы с фильтрами по категориям.
 */
export default function TipsSection() {
  const [cat, setCat] = useState<string>("all");

  const filtered = useMemo(() => (cat === "all" ? TIPS : TIPS.filter((t) => t.category === cat)), [cat]);

  return (
    <section className="section" id="tips">
      <div className="section-inner">
        <SectionHeader
          eyebrow="Pro Tips"
          badgeClass="badge-venom"
          title={
            <>
              Советы <span className="text-grad-venom">про-уровня</span>
            </>
          }
          desc="Собранные знания сообщества: как выжать максимум из настроек и игры."
        />

        <Reveal>
          <div className="row wrap center" style={{ gap: 8, marginBottom: 34, justifyContent: "center" }}>
            {TIP_CATEGORIES.map((c) => (
              <button key={c.id} className={cn("chip", cat === c.id && "active")} onClick={() => setCat(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid-3">
          {filtered.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 90}>
              <div className="glass glass-hover preset-card" style={{ height: "100%" }}>
                <div className="row between">
                  <span style={{ fontSize: "1.8rem" }}>{t.emoji}</span>
                  <span className="badge badge-venom">{t.categoryLabel}</span>
                </div>
                <div className="preset-name" style={{ fontSize: "1rem" }}>{t.title}</div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-mid)", lineHeight: 1.65 }}>{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
