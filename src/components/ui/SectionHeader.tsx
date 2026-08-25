import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { cn } from "../../utils/cn";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
  badgeClass?: string;
  className?: string;
}

/**
 * Единый заголовок секции: eyebrow-бейдж + градиентный заголовок + описание.
 */
export default function SectionHeader({ eyebrow, title, desc, badgeClass = "badge-fire", className }: SectionHeaderProps) {
  return (
    <Reveal className={cn("section-head", className)}>
      <div className="section-eyebrow">
        <span className={cn("badge", badgeClass)}>
          <span className="badge-dot badge-dot-pulse" />
          {eyebrow}
        </span>
      </div>
      <h2 className="section-title">{title}</h2>
      {desc && <p className="section-desc">{desc}</p>}
    </Reveal>
  );
}
