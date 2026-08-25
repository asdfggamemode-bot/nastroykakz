import { useState } from "react";
import { FAQ } from "../../data/faq";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

/**
 * FAQ-аккордеон: плавное раскрытие ответов.
 */
export default function FaqSection() {
  const [open, setOpen] = useState<string | null>(FAQ[0].id);

  return (
    <section className="section section-alt" id="faq">
      <div className="section-inner" style={{ maxWidth: 860 }}>
        <SectionHeader
          eyebrow="FAQ"
          badgeClass="badge-neutral"
          title={
            <>
              Частые <span className="text-grad-fire">вопросы</span>
            </>
          }
          desc="Всё, что спрашивают про сенсу, HUD и настройки — коротко и по делу."
        />

        <div className="stack stack-3">
          {FAQ.map((item, i) => {
            const isOpen = open === item.id;
            return (
              <Reveal key={item.id} delay={i * 60}>
                <div className={cn("glass faq-item", isOpen && "open")}>
                  <button className="faq-question" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : item.id)}>
                    {item.q}
                    <span className="faq-icon" aria-hidden>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-answer" style={{ maxHeight: isOpen ? 400 : 0 }}>
                    <div className="faq-answer-inner">{item.a}</div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
