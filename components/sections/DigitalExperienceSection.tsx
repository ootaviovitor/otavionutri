"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { digitalExperienceContent } from "@/lib/content/landing";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/Icons";

export function DigitalExperienceSection() {
  const [activeId, setActiveId] = useState<string>(
    digitalExperienceContent.tabs[0].id
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeTab =
    digitalExperienceContent.tabs.find((t) => t.id === activeId) ??
    digitalExperienceContent.tabs[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const tabs = digitalExperienceContent.tabs;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const targetTab = tabs[nextIndex];
    setActiveId(targetTab.id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <Section id="portal" ariaLabelledBy="portal-heading">
      <SectionHeader
        id="portal-heading"
        title={digitalExperienceContent.heading}
        lead={digitalExperienceContent.lead}
      />

      <div className="portal-shell" data-reveal-item>
        <div
          className="portal-tabs"
          role="tablist"
          aria-label="Funcionalidades do portal do paciente"
        >
          {digitalExperienceContent.tabs.map((tab, index) => {
            const selected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`portal-tab-${tab.id}`}
                type="button"
                role="tab"
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls={`portal-panel-${tab.id}`}
                className="portal-tab"
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          key={activeTab.id}
          id={`portal-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`portal-tab-${activeTab.id}`}
          className="portal-panel"
        >
          <div>
            <h3 className="portal-panel__title">{activeTab.title}</h3>
            <p className="portal-panel__desc">{activeTab.description}</p>
            <ul className="portal-panel__list">
              {activeTab.highlights.map((highlight) => (
                <li key={highlight} className="portal-panel__item">
                  <CheckIcon />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="portal-frame" aria-label={activeTab.slotLabel}>
            <div className="portal-frame__chrome">
              <div className="portal-frame__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>Portal do Paciente · {activeTab.label}</span>
            </div>

            <div className="portal-frame__skeleton" aria-hidden="true">
              <div className="portal-frame__bar portal-frame__bar--wide" />
              <div className="portal-frame__bar portal-frame__bar--mid" />
              <div className="portal-frame__bar portal-frame__bar--wide" />
            </div>

            <span className="portal-frame__label">{activeTab.slotLabel}</span>
          </div>
        </div>
      </div>
    </Section>
  );
}
