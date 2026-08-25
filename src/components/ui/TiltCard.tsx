import { useRef, type ReactNode } from "react";
import { cn } from "../../utils/cn";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Максимальный угол наклона в градусах */
  maxTilt?: number;
  /** Глубина внутреннего слоя в px */
  depth?: number;
  /** Отключает наклон (тач-устройства) */
  disabled?: boolean;
}

/**
 * 3D-tilt карточка: наклоняется за курсором, как в премиум-лендингах.
 */
export default function TiltCard({ children, className, maxTilt = 10, depth = 30, disabled }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;

    el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

    const glare = el.querySelector<HTMLElement>("[data-glare]");
    if (glare) {
      glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.12), transparent 55%)`;
    }
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    const glare = el.querySelector<HTMLElement>("[data-glare]");
    if (glare) glare.style.background = "transparent";
  };

  return (
    <div className={cn("tilt-wrap", className)}>
      <div ref={ref} className="tilt-card" onMouseMove={handleMove} onMouseLeave={handleLeave}>
        <div className="tilt-inner" style={{ ["--tilt-z" as string]: `${depth}px` }}>
          {children}
        </div>
        <div
          data-glare
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-[background] duration-300"
        />
      </div>
    </div>
  );
}
