/**
 * Амбиентный фон: плавающие градиентные орбы + сетка + шум.
 * Фиксированный слой позади всего контента.
 */
export default function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden>
      <div className="ambient-grid" />
      <div className="ambient-orb orb-fire" />
      <div className="ambient-orb orb-royal" />
      <div className="ambient-orb orb-ice" />
      <div className="ambient-noise" />
    </div>
  );
}
