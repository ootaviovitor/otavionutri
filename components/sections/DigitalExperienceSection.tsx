"use client";

import { useState } from "react";
import { digitalExperienceContent } from "@/lib/content/landing";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/Icons";

export function DigitalExperienceSection() {
  const [activeId, setActiveId] = useState<string>(
    digitalExperienceContent.tabs[0].id
  );
  const activeTab =
    digitalExperienceContent.tabs.find((t) => t.id === activeId) ??
    digitalExperienceContent.tabs[0];

  return (
    <Section id="portal" ariaLabelledBy="portal-heading">
      <SectionHeader
        id="portal-heading"
        title={digitalExperienceContent.heading}
        lead={digitalExperienceContent.lead}
      />

      <div className="portal-shell">
        <div
          className="portal-tabs"
          role="tablist"
          aria-label="Funcionalidades do portal do paciente"
        >
          {digitalExperienceContent.tabs.map((tab) => {
            const selected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                id={`portal-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`portal-panel-${tab.id}`}
                className="portal-tab"
                onClick={() => setActiveId(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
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
