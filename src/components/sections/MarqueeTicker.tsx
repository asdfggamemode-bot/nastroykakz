const ITEMS = [
  "Sens 200",
  "HUD 4 пальца",
  "AWM QuickScope",
  "M1887 OneShot",
  "DP 60 FPS",
  "Groza Spray",
  "Квикскоуп",
  "Драглайн",
  "Бермуда",
  "Катана Combo",
  "Ranked Push",
  "Clash Squad",
];

/**
 * Бесконечная бегущая строка с игровыми терминами.
 */
export default function MarqueeTicker() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="marquee" style={{ padding: "10px 0" }} aria-hidden>
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">
            <span className="dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
