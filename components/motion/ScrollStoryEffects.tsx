"use client";

import { useEffect } from "react";

/**
 * Scroll-linked reading cues for the landing page:
 * - Methodology: highlights the diagram node/spoke of the pillar crossing the reading band.
 * - Journey: fills the top rail of each step once it is reached.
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

    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".journey-card")
    );

    if (cards.length > 0 && typeof IntersectionObserver !== "undefined") {
      cards.forEach((card, index) => {
        card.style.setProperty("--journey-index", String(index % 3));
      });

      const journeyObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const card = entry.target as HTMLElement;
            card.dataset.reached = "true";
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
      });
    }

    return () => {
      for (const cleanup of cleanups) cleanup();
      delete document.documentElement.dataset.storyReady;
    };
  }, []);

  return null;
}
