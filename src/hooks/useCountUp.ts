import { useEffect, useRef, useState } from "react";

/**
 * Плавный счётчик от 0 до target с easing-функцией.
 * Запускается, когда start === true.
 */
export function useCountUp(target: number, start: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (!start) return;

    const t0 = performance.now();
    const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const tick = (now: number) => {
      const progress = Math.min((now - t0) / duration, 1);
      setValue(Math.round(target * easeOutExpo(progress)));
      if (progress < 1) {
        raf.current = requestAnimationFrame(tick);
      }
    };

    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, start, duration]);

  return value;
}
