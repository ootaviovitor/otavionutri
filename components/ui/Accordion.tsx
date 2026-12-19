"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics/track";
import { PlusIcon } from "@/components/ui/Icons";

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: readonly AccordionEntry[];
  /** Landing-only animated panel (keeps the original /start-2027 markup intact). */
  animated?: boolean;
}

export function Accordion({ items, animated = false }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="faq-list">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const triggerId = `faq-trigger-${item.id}`;

        return (
          <div key={item.id} className="faq-item">
            <h3>
              <button
                id={triggerId}
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  setOpenId(isOpen ? null : item.id);
                  if (animated && !isOpen) {
                    trackEvent({ name: "faq_open", item: item.id });
                  }
                }}
              >
                <span>{item.question}</span>
                <PlusIcon className="faq-icon" />
              </button>
            </h3>
            {animated ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="faq-panel faq-panel--animated"
                data-open={isOpen ? "true" : "false"}
                inert={!isOpen}
              >
                <div className="faq-panel__inner">
                  <p>{item.answer}</p>
                </div>
              </div>
            ) : (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                hidden={!isOpen}
                className="faq-panel"
              >
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
