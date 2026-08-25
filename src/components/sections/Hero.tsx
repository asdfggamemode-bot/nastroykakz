import Particles from "../effects/Particles";
import AnimatedNumber from "../ui/AnimatedNumber";
import TiltCard from "../ui/TiltCard";

function PhoneMockup() {
  return (
    <div className="phone-frame">
      <div className="phone-notch" />
      <div className="phone-screen">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 30, height: 30, borderRadius: 10, background: "var(--grad-fire)", display: "grid", placeItems: "center", fontSize: 13 }}>
            🔥
          </span>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700 }}>FF Nastroika KZ</div>
            <div style={{ fontSize: 9, color: "var(--text-low)" }}>Сенса: Pro-режим</div>
          </div>
          <span className="badge badge-fire" style={{ marginLeft: "auto", fontSize: 9, padding: "3px 8px" }}>LIVE</span>
        </div>

        <div className="phone-hud-zone">
          <div className="hud-btn hud-btn-fire" style={{ width: 52, height: 52, left: "66%", top: "58%" }}>
            <span className="hud-btn-label">FIRE</span>
          </div>
          <div className="hud-btn hud-btn-jump" style={{ width: 38, height: 38, left: "78%", top: "24%" }}>
            <span className="hud-btn-label">JUMP</span>
          </div>
          <div className="hud-btn hud-btn-utility" style={{ width: 34, height: 34, left: "6%", top: "64%" }}>
            <span className="hud-btn-label">RLD</span>
          </div>
          <div className="hud-btn hud-btn-aim" style={{ width: 30, height: 30, left: "14%", top: "34%" }}>
            <span className="hud-btn-label">AIM</span>
          </div>
          <div className="hud-btn hud-btn-neutral" style={{ width: 30, height: 30, left: "64%", top: "10%" }}>
            <span className="hud-btn-label">MAP</span>
          </div>
          <div className="hud-btn hud-btn-crouch" style={{ width: 32, height: 32, left: "44%", top: "76%" }}>
            <span className="hud-btn-label">CRH</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          {["Общий 100", "2x 95", "Снайпер 55"].map((s) => (
            <span key={s} className="chip" style={{ fontSize: 10, padding: "4px 10px" }}>{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Hero: заголовок, подзаголовок, CTA, статистика и парящий мокап телефона.
 */
export default function Hero() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero" id="top">
      <Particles className="absolute inset-0 pointer-none" count={60} />

      <div className="hero-badge-wrap">
        <span className="badge badge-fire">
          <span className="badge-dot badge-dot-pulse" />
          Сезон 2026 · Обновлено
        </span>
      </div>

      <h1 className="hero-title">
        Идеальные настройки{" "}
        <span className="text-grad-fire">Free Fire</span>
        <br />
        за 30 секунд
      </h1>

      <p className="hero-sub">
        Премиум-генератор сенсы, HUD-редактор с драг-н-дропом, DPI-калькулятор и пресеты
        топ-игроков. Всё, чтобы твой аим стал легендой.
      </p>

      <div className="hero-actions">
        <button className="btn btn-fire btn-lg btn-shine" onClick={() => go("#sens")}>
          ⚡ Настроить сенсу
        </button>
        <button className="btn btn-ghost btn-lg" onClick={() => go("#presets")}>
          Смотреть пресеты
        </button>
      </div>

      <div className="hero-stats">
        <div className="glass glass-hover hero-stat">
          <div className="hero-stat-value">
            <AnimatedNumber value={19845} compact />
          </div>
          <div className="hero-stat-label">Конфигураций создано</div>
        </div>
        <div className="glass glass-hover hero-stat">
          <div className="hero-stat-value">
            <AnimatedNumber value={64} />
          </div>
          <div className="hero-stat-label">Пресетов про-игроков</div>
        </div>
        <div className="glass glass-hover hero-stat">
          <div className="hero-stat-value">
            <AnimatedNumber value={100} suffix="%" />
          </div>
          <div className="hero-stat-label">Бесплатно навсегда</div>
        </div>
      </div>

      <div style={{ marginTop: 56 }}>
        <TiltCard maxTilt={9} depth={36}>
          <PhoneMockup />
        </TiltCard>
      </div>

      <div className="hero-scroll-hint">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
