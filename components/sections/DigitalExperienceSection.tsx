"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import {
  bridgeLines,
  digitalExperienceContent,
  type PortalTab,
} from "@/lib/content/landing";
import { SectionBridge } from "@/components/ui/SectionBridge";
import { trackEvent } from "@/lib/analytics/track";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/Icons";

type TabDirection = "forward" | "backward";

// Evita o aviso de useLayoutEffect durante o SSR
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function DigitalExperienceSection() {
  const tabs: PortalTab[] = [...digitalExperienceContent.tabs];
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const [direction, setDirection] = useState<TabDirection>("forward");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = useState<{ x: number; width: number }>({
    x: 0,
    width: 0,
  });

  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeId)
  );
  const activeTab = tabs[activeIndex] ?? tabs[0];

  function selectTab(id: string, nextIndex: number) {
    if (id === activeId) return;
    setDirection(nextIndex > activeIndex ? "forward" : "backward");
    setActiveId(id);
    trackEvent({ name: "portal_tab_change", tab: id });
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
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
    selectTab(targetTab.id, nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  // Indicador deslizante da aba ativa (desktop; no mobile as abas quebram linha)
  useIsomorphicLayoutEffect(() => {
    const tabList = tabListRef.current;
    const button = tabRefs.current[activeIndex];
    if (!tabList || !button) return;

    const measure = () => {
      setIndicator({ x: button.offsetLeft, width: button.offsetWidth });
    };

    measure();

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measure);
      observer.observe(tabList);
      observer.observe(button);
    }
    window.addEventListener("resize", measure);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [activeIndex, activeId]);

  return (
    <Section id="portal" ariaLabelledBy="portal-heading">
      <SectionHeader
        id="portal-heading"
        title={digitalExperienceContent.heading}
        lead={digitalExperienceContent.lead}
      />

      <div className="portal-shell" data-reveal-item>
        <div
          ref={tabListRef}
          className="portal-tabs"
          role="tablist"
          aria-label="Funcionalidades do portal do paciente"
        >
          {tabs.map((tab, index) => {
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
                onClick={() => selectTab(tab.id, index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {tab.label}
              </button>
            );
          })}

          <span
            className="portal-tabs__indicator"
            aria-hidden="true"
            style={
              {
                "--tab-x": `${indicator.x}px`,
                "--tab-w": `${indicator.width}px`,
              } as CSSProperties
            }
          />
        </div>

        <div
          key={activeTab.id}
          id={`portal-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`portal-tab-${activeTab.id}`}
          className="portal-panel"
          data-direction={direction}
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

            {/*
              TODO-PORTAL: preencher `image`/`imageAlt` de cada aba em
              lib/content/landing.ts com os screenshots reais do portal
              (paciente fictício). Com imagem, o esqueleto e o selo de
              "estrutura ilustrativa" somem automaticamente.
            */}
            {activeTab.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="portal-frame__image"
                src={activeTab.image}
                alt={activeTab.imageAlt ?? activeTab.slotLabel}
                loading="lazy"
              />
            ) : (
              <>
                <div className="portal-frame__skeleton" aria-hidden="true">
                  <div className="portal-frame__bar portal-frame__bar--wide" />
                  <div className="portal-frame__bar portal-frame__bar--mid" />
                  <div className="portal-frame__bar portal-frame__bar--wide" />
                </div>
                <span className="portal-frame__label">
                  {activeTab.slotLabel}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <SectionBridge text={bridgeLines.portal} />
    </Section>
  );
}
