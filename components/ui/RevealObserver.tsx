"use client";

import { useEffect } from "react";

const MAX_STAGGER_INDEX = 5;
const SECTION_SELECTOR = '[data-page="landing"] [data-reveal]';
const ITEM_SELECTOR = "[data-reveal-item]";

/**
 * Progressive-enhancement scroll reveal observer.
 * Supports granular items ([data-reveal-item]) inside sections with stagger,
 * keeps content visible until hydrated and respects reduced motion, including
 * runtime preference changes.
 */
export function RevealObserver() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | null = null;

    const teardown = () => {
      cleanup?.();
      cleanup = null;
    };

    const setup = () => {
      teardown();
      if (mq.matches) return;

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>(SECTION_SELECTOR)
      );
      if (sections.length === 0) return;

      const targets: HTMLElement[] = [];

      for (const section of sections) {
        const items = Array.from(
          section.querySelectorAll<HTMLElement>(ITEM_SELECTOR)
        );

        if (items.length > 0) {
          section.dataset.revealGranular = "true";
          items.forEach((item, index) => {
            item.style.setProperty(
              "--reveal-index",
              String(Math.min(index, MAX_STAGGER_INDEX))
            );
            targets.push(item);
          });
        } else {
          delete section.dataset.revealGranular;
          targets.push(section);
        }
      }

      const viewportCutoff = window.innerHeight * 0.96;
      const pending: HTMLElement[] = [];

      for (const el of targets) {
        if (el.getBoundingClientRect().top <= viewportCutoff) {
          el.dataset.revealed = "true";
        } else {
          pending.push(el);
        }
      }

      if (pending.length === 0) return;

      document.documentElement.dataset.revealReady = "true";

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).dataset.revealed = "true";
              observer.unobserve(entry.target);
            }
          }
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -32px 0px",
        }
      );

      for (const el of pending) {
        observer.observe(el);
      }

      cleanup = () => {
        observer.disconnect();
        delete document.documentElement.dataset.revealReady;
        for (const el of targets) {
          delete el.dataset.revealed;
          el.style.removeProperty("--reveal-index");
        }
        for (const section of sections) {
          delete section.dataset.revealGranular;
        }
      };
    };

    setup();

    const handlePreferenceChange = () => setup();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handlePreferenceChange);
    } else {
      mq.addListener(handlePreferenceChange);
    }

    return () => {
      teardown();
      if (typeof mq.removeEventListener === "function") {
        mq.removeEventListener("change", handlePreferenceChange);
      } else {
        mq.removeListener(handlePreferenceChange);
      }
    };
  }, []);

  return null;
}
