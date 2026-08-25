import { useEffect, useState } from "react";
import { cn } from "../../utils/cn";

const LINKS = [
  { href: "#sens", label: "Сенса" },
  { href: "#hud", label: "HUD" },
  { href: "#dpi", label: "DPI" },
  { href: "#presets", label: "Пресеты" },
  { href: "#weapons", label: "Оружие" },
  { href: "#tips", label: "Советы" },
  { href: "#faq", label: "FAQ" },
];

function Logo() {
  return (
    <a href="#top" className="nav-logo" aria-label="FF Nastroika KZ — на главную">
      <span className="nav-logo-mark">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
        </svg>
      </span>
      <span>
        FF <span className="text-grad-fire">Nastroika</span> KZ
      </span>
    </a>
  );
}

/**
 * Навбар: прозрачный вверху, стеклянный при скролле. Активный пункт подсвечивается.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      let current = "";
      for (const link of LINKS) {
        const el = document.querySelector<HTMLElement>(link.href);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = link.href;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className={cn("nav", scrolled && "scrolled")}>
        <div className="nav-inner">
          <Logo />
          <nav className="nav-links" aria-label="Основная навигация">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn("nav-link", active === l.href && "active")}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <button className="btn btn-fire btn-sm btn-shine nav-cta" onClick={() => go("#sens")}>
            Настроить
          </button>
          <button
            className={cn("nav-burger", mobileOpen && "open")}
            aria-label="Меню"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav className={cn("nav-mobile", mobileOpen && "open")} aria-label="Мобильная навигация">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="nav-link" onClick={(e) => { e.preventDefault(); go(l.href); }}>
            {l.label}
          </a>
        ))}
        <button className="btn btn-fire btn-sm" style={{ marginTop: 8 }} onClick={() => go("#sens")}>
          Настроить сейчас
        </button>
      </nav>
    </>
  );
}
