import Particles from "../effects/Particles";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";

/**
 * Финальный CTA-блок: призыв настроить сенсу прямо сейчас.
 */
export default function CtaSection() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="section" id="cta">
      <div className="section-inner">
        <Reveal variant="zoom">
          <TiltCard maxTilt={5} depth={24}>
            <div className="glow-border" style={{ padding: "clamp(36px, 7vw, 72px)", textAlign: "center", overflow: "hidden" }}>
              <Particles className="absolute inset-0 pointer-none" count={36} />
              <div style={{ position: "relative" }}>
                <span className="badge badge-fire" style={{ marginBottom: 18 }}>
                  <span className="badge-dot badge-dot-pulse" />
                  Начни сейчас
                </span>
                <h2 style={{ marginBottom: 14 }}>
                  Готов выйти на <span className="text-grad-fire">новый ранк?</span>
                </h2>
                <p style={{ color: "var(--text-mid)", maxWidth: 520, margin: "0 auto 30px", fontSize: "0.98rem" }}>
                  Настрой сенсу под себя, собери удобный HUD и примени пресет топ-игрока. Всё бесплатно, без регистрации.
                </p>
                <div className="row center wrap" style={{ gap: 14, justifyContent: "center" }}>
                  <button className="btn btn-fire btn-lg btn-shine" onClick={() => go("#sens")}>
                    ⚡ Настроить сенсу
                  </button>
                  <button className="btn btn-ghost btn-lg" onClick={() => go("#hud")}>
                    🎮 Собрать HUD
                  </button>
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
