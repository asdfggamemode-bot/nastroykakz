import { MAPS } from "../../data/maps";
import { CHARACTERS } from "../../data/characters";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

/**
 * Карты + персонажи: два информационных блока в одной секции.
 */
export default function MapsSection() {
  return (
    <section className="section section-alt" id="maps">
      <div className="section-inner">
        <SectionHeader
          eyebrow="Maps"
          badgeClass="badge-ice"
          title={
            <>
              Карты <span className="text-grad-ice">и ротации</span>
            </>
          }
          desc="Ключевые точки лута, сложность и тактики для каждой карты."
        />

        <div className="grid-3">
          {MAPS.map((m, i) => (
            <Reveal key={m.id} delay={(i % 3) * 90}>
              <div className="glass glass-hover map-card">
                <div className="map-visual">
                  <div className="map-visual-pattern" />
                  <div className="map-orb" style={{ width: "60%", height: "60%", left: "10%", top: "20%", background: `${m.palette[0]}44` }} />
                  <div className="map-orb" style={{ width: "50%", height: "50%", right: "6%", bottom: "4%", background: `${m.palette[1]}3a` }} />
                  <span
                    className="badge"
                    style={{ position: "absolute", top: 14, left: 14, background: `linear-gradient(135deg, ${m.palette[0]}, ${m.palette[1]})`, color: "#0a0a0a", border: "none" }}
                  >
                    {m.mode}
                  </span>
                </div>
                <div className="map-body">
                  <div className="row between">
                    <div className="map-name">{m.name}</div>
                    <span style={{ color: "var(--fire-400)", fontSize: "0.8rem", letterSpacing: 2 }}>
                      {"🔥".repeat(m.difficulty)}
                      <span style={{ color: "var(--text-faint)" }}>{"🔥".repeat(4 - m.difficulty)}</span>
                    </span>
                  </div>
                  <div className="map-meta">
                    <span className="chip" style={{ fontSize: "0.7rem" }}>👥 {m.players}</span>
                    <span className="chip" style={{ fontSize: "0.7rem" }}>📐 {m.size}</span>
                    <span className="chip" style={{ fontSize: "0.7rem" }}>⏱ {m.duration}</span>
                  </div>
                  <p style={{ fontSize: "0.76rem", color: "var(--text-low)" }}>{m.loot}</p>
                  <ul className="stack stack-2" style={{ marginTop: 6 }}>
                    {m.tips.map((t) => (
                      <li key={t} style={{ fontSize: "0.74rem", color: "var(--text-mid)", display: "flex", gap: 8 }}>
                        <span style={{ color: m.palette[0] }}>▸</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div style={{ marginTop: 72 }}>
          <SectionHeader
            eyebrow="Characters"
            badgeClass="badge-royal"
            title={
              <>
                Персонажи <span className="text-grad-royal">и скиллы</span>
              </>
            }
            desc="Лучшие связки способностей под каждый стиль игры."
          />
          <div className="grid-4">
            {CHARACTERS.map((c, i) => (
              <Reveal key={c.id} delay={(i % 4) * 80}>
                <div className="glass glass-hover preset-card" style={{ height: "100%" }}>
                  <div className="preset-top">
                    <span className="preset-avatar" style={{ background: c.gradient, color: "rgba(0,0,0,0.75)" }}>
                      {c.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <div className="preset-name">{c.name}</div>
                      <div className="preset-tag">{c.role}</div>
                    </div>
                    {c.passive && <span className="badge badge-venom" style={{ marginLeft: "auto" }}>Пассив</span>}
                  </div>
                  <div style={{ fontSize: "0.8rem" }}>
                    <div style={{ color: "var(--fire-300)", fontWeight: 700 }}>{c.ability.name}</div>
                    <p style={{ color: "var(--text-mid)", fontSize: "0.74rem", marginTop: 4 }}>{c.ability.description}</p>
                  </div>
                  <div style={{ fontSize: "0.68rem", color: "var(--text-low)" }}>
                    ⏱ {c.ability.cooldown}
                  </div>
                  <div className="row wrap" style={{ gap: 6, marginTop: "auto" }}>
                    {c.combo.map((n) => (
                      <span key={n} className="chip" style={{ fontSize: "0.66rem", padding: "4px 10px" }}>{n}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
