import { useEffect, useRef, useState } from "react";

export interface InViewOptions {
  /** Отступ от viewport (px) до срабатывания */
  rootMargin?: string;
  /** Порог видимости 0..1 */
  threshold?: number;
  /** Сработать один раз и отписаться */
  once?: boolean;
}

/**
 * Определяет, находится ли элемент во вьюпорте.
 * Используется для reveal-анимаций и ленивой инициализации.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  rootMargin = "0px 0px -8% 0px",
  threshold = 0.12,
  once = true,
}: InViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { rootMargin, threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once]);

  return { ref, inView };
}
