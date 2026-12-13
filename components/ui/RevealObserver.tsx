"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement scroll reveal observer.
 * Keeps all content visible until hydrated and completely disables motion
 * when the user prefers reduced motion.
 */
export function RevealObserver() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (targets.length === 0) return;

    const viewportCutoff = window.innerHeight * 0.96;
    const pending: HTMLElement[] = [];

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewportCutoff) {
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

    return () => {
      observer.disconnect();
      delete document.documentElement.dataset.revealReady;
    };
  }, []);

  return null;
}
