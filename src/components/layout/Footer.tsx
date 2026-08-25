import Reveal from "../ui/Reveal";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Настройки",
    links: [
      { label: "Чувствительность", href: "#sens" },
      { label: "HUD-редактор", href: "#hud" },
      { label: "DPI и графика", href: "#dpi" },
      { label: "Пресеты", href: "#presets" },
    ],
  },
  {
    title: "База знаний",
    links: [
      { label: "Оружие", href: "#weapons" },
      { label: "Карты", href: "#maps" },
      { label: "Персонажи", href: "#characters" },
      { label: "Про-советы", href: "#tips" },
    ],
  },
  {
    title: "Прочее",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Наверх", href: "#top" },
    ],
  },
];

/**
 * Футер с брендингом, колонками ссылок и дисклеймером.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="blob" style={{ width: 420, height: 420, background: "rgba(249,115,22,0.12)", bottom: -240, left: "20%" }} aria-hidden />
      <div className="footer-inner">
        <Reveal>
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#top" className="nav-logo">
                <span className="nav-logo-mark">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
                  </svg>
                </span>
                <span>
                  FF <span className="text-grad-fire">Nastroika</span> KZ
                </span>
              </a>
              <p className="footer-desc">
                Премиум-инструмент для настройки Free Fire: сенса, HUD, DPI, пресеты про-игроков и база оружия. Сделано фанатами для фанатов из Казахстана. 🇰🇿
              </p>
              <span className="badge badge-neutral">
                <span className="badge-dot badge-dot-pulse" style={{ color: "var(--venom-400)" }} />
                Обновлено: сезон 2026
              </span>
            </div>
            {COLS.map((col) => (
              <div key={col.title}>
                <div className="footer-col-title">{col.title}</div>
                {col.links.map((l) => (
                  <a key={l.label} href={l.href} onClick={(e) => { e.preventDefault(); document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" }); }}>
                    {l.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </Reveal>
        <div className="footer-bottom">
          <span>© 2026 FF Nastroika KZ. Фанатский проект, не аффилирован с Garena.</span>
          <span>
            Free Fire™ — товарный знак <a href="https://www.garena.com" target="_blank" rel="noreferrer" style={{ color: "var(--fire-400)" }}>Garena</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
