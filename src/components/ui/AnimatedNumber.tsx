import { useInView } from "../../hooks/useInView";
import { useCountUp } from "../../hooks/useCountUp";
import { formatCompact } from "../../utils/format";

interface AnimatedNumberProps {
  value: number;
  compact?: boolean;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

/**
 * Число с анимацией счёта при появлении во вьюпорте.
 */
export default function AnimatedNumber({ value, compact, suffix = "", prefix = "", duration }: AnimatedNumberProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const count = useCountUp(value, inView, duration);
  const display = compact ? formatCompact(count) : count.toLocaleString("ru-RU");

  return (
    <span ref={ref} className="counter-glow">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
