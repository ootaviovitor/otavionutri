"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/track";

/**
 * Scroll-linked reading cues for the landing page:
 * - Methodology: highlights the diagram node/spoke of the pillar crossing the reading band.
 * - Journey: fills the top rail of each step once it is reached (and the vertical
 *   rail on mobile).
 * - Reading telemetry: section reach, scroll depth, journey steps and thread completion.
 * These are state indicators, so they still work with reduced motion (transitions are
 * neutralized by CSS); they never intercept scroll.
 */
export function ScrollStoryEffects() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const cleanups: Array<() => void> = [];
    document.documentElement.dataset.storyReady = "true";

    const layout = document.querySelector<HTMLElement>(".methodology-layout");
    const rows = layout
      ? Array.from(layout.querySelectorAll<HTMLElement>(".pillar-row[data-pillar]"))
      : [];

    if (
      layout &&
      rows.length > 0 &&
      typeof IntersectionObserver !== "undefined"
    ) {
      const pillarObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const pillar = (entry.target as HTMLElement).dataset.pillar;
            if (pillar) layout.dataset.activePillar = pillar;
          }
        },
        {
          rootMargin: "-35% 0px -45% 0px",
          threshold: 0,
        }
      );

      for (const row of rows) pillarObserver.observe(row);

      cleanups.push(() => {
        pillarObserver.disconnect();
        delete layout.dataset.activePillar;
      });
    }

    const journeyGrid = document.querySelector<HTMLElement>(".journey-grid");
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".journey-card")
    );

    if (cards.length > 0 && typeof IntersectionObserver !== "undefined") {
      let reachedCount = 0;
      cards.forEach((card, index) => {
        card.style.setProperty("--journey-index", String(index % 3));
      });
      journeyGrid?.style.setProperty("--journey-progress", "0");

      const journeyObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const card = entry.target as HTMLElement;
            card.dataset.reached = "true";
            reachedCount += 1;
            journeyGrid?.style.setProperty(
              "--journey-progress",
              (reachedCount / cards.length).toFixed(3)
            );
            const step = card
              .querySelector(".journey-card__num")
              ?.textContent?.trim();
            if (step) trackEvent({ name: "journey_reach", step });
            journeyObserver.unobserve(card);
          }
        },
        {
          rootMargin: "-40% 0px -45% 0px",
          threshold: 0,
        }
      );

      for (const card of cards) journeyObserver.observe(card);

      cleanups.push(() => {
        journeyObserver.disconnect();
        for (const card of cards) {
          delete card.dataset.reached;
          card.style.removeProperty("--journey-index");
        }
        journeyGrid?.style.removeProperty("--journey-progress");
      });
    }

    // Telemetria de leitura: seção alcançada (uma vez por seção)
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        '[data-page="landing"] main section[id], [data-page="landing"] .site-footer'
      )
    );

    if (sections.length > 0 && typeof IntersectionObserver !== "undefined") {
      const reachedSections = new Set<string>();
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            const id = el.id || "footer";
            if (reachedSections.has(id)) continue;
            reachedSections.add(id);
            trackEvent({ name: "section_reach", section: id });
            sectionObserver.unobserve(el);
          }
        },
        {
          rootMargin: "-25% 0px -55% 0px",
          threshold: 0,
        }
      );

      for (const section of sections) sectionObserver.observe(section);

      cleanups.push(() => {
        sectionObserver.disconnect();
      });
    }

    // Profundidade de leitura (25/50/75/100) e conclusão do fio
    const depthThresholds = [25, 50, 75, 100] as const;
    const firedDepths = new Set<number>();
    let depthFrame = 0;

    const readDepth = () => {
      depthFrame = 0;
      const root = document.documentElement;
      const pct =
        root.scrollHeight > 0
          ? ((window.scrollY + window.innerHeight) / root.scrollHeight) * 100
          : 100;

      for (const threshold of depthThresholds) {
        if (pct >= threshold && !firedDepths.has(threshold)) {
          firedDepths.add(threshold);
          trackEvent({ name: "scroll_depth", percent: threshold });
          if (threshold === 100) {
            trackEvent({ name: "thread_complete" });
          }
        }
      }
    };

    const onDepthScroll = () => {
      if (!depthFrame) depthFrame = window.requestAnimationFrame(readDepth);
    };

    readDepth();
    window.addEventListener("scroll", onDepthScroll, { passive: true });
    window.addEventListener("resize", onDepthScroll);

    cleanups.push(() => {
      if (depthFrame) window.cancelAnimationFrame(depthFrame);
      window.removeEventListener("scroll", onDepthScroll);
      window.removeEventListener("resize", onDepthScroll);
    });

    return () => {
      for (const cleanup of cleanups) cleanup();
      delete document.documentElement.dataset.storyReady;
    };
  }, []);

  return null;
}
