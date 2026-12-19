"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/track";

type GateState = "hero" | "landed" | "settled";

const GATE_MEDIA_QUERY =
  "(min-width: 60rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const WHEEL_THRESHOLD = 8;
const TOUCH_THRESHOLD = 36;
const WHEEL_RESET_MS = 140;
const MOMENTUM_QUIET_MS = 180;
// Fallbacks > transition real (folha: 70ms de antecipação + 880ms; volta: 560ms)
const ENTER_FALLBACK_MS = 1020;
const RETURN_FALLBACK_MS = 640;
const TOP_THRESHOLD = 4;
const MIN_AVAILABLE_HEIGHT = 560;

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, summary, [contenteditable], [role='button'], [role='tab'], [role='dialog'], [role='textbox'], dialog, iframe";

/**
 * Desktop opening gate adapted from the Fólio single-gesture handoff:
 * hero stage stays fixed below the header and the Context sheet rises once.
 * After landing, the rest of the page scrolls natively; the gate listeners are
 * only attached while the user is in the hero / top-of-context zone.
 */
export function OpeningGate() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const stage = document.querySelector<HTMLElement>(".opening-stage");
    const hero = stage?.querySelector<HTMLElement>(".hero");
    const context = stage?.querySelector<HTMLElement>("#contexto");
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!stage || !hero || !context || !header) return;

    const mq = window.matchMedia(GATE_MEDIA_QUERY);
    let enabled = false;
    let state: GateState = "hero";
    let transitioning = false;
    let listenersAttached = false;
    let motionFrame = 0;
    let transitionTimer = 0;
    let momentumTimer = 0;
    let wheelResetTimer = 0;
    let wheelAccum = 0;
    let momentumGuard = false;
    let viewportFrame = 0;
    let scrollFrame = 0;
    let sheetCleanup: (() => void) | null = null;
    let sawAway = window.scrollY > TOP_THRESHOLD;
    let touchTracking = false;
    let touchStartX = 0;
    let touchStartY = 0;

    const availableHeight = () =>
      window.innerHeight - header.getBoundingClientRect().height;

    const fits = () => {
      const available = availableHeight();
      if (available < MIN_AVAILABLE_HEIGHT) return false;
      stage.dataset.gateProbe = "true";
      const heroHeight = hero.getBoundingClientRect().height;
      const contextHeight = context.getBoundingClientRect().height;
      delete stage.dataset.gateProbe;
      return heroHeight <= available + 1 && contextHeight <= available + 1;
    };

    const clearTimers = () => {
      window.clearTimeout(transitionTimer);
      window.clearTimeout(momentumTimer);
      window.clearTimeout(wheelResetTimer);
      cancelAnimationFrame(motionFrame);
      motionFrame = 0;
      momentumGuard = false;
      wheelAccum = 0;
      sheetCleanup?.();
      sheetCleanup = null;
    };

    /**
     * Fecha o estado exatamente quando a folha termina de assentar
     * (transitionend em transform), com timeout de segurança para ambientes
     * sem transição computada.
     */
    const waitForSheet = (done: () => void, fallbackMs: number) => {
      sheetCleanup?.();
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(transitionTimer);
        context.removeEventListener("transitionend", onEnd);
        sheetCleanup = null;
        done();
      };
      const onEnd = (event: TransitionEvent) => {
        if (event.target !== context || event.propertyName !== "transform") {
          return;
        }
        finish();
      };
      sheetCleanup = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(transitionTimer);
        context.removeEventListener("transitionend", onEnd);
      };
      context.addEventListener("transitionend", onEnd);
      transitionTimer = window.setTimeout(finish, fallbackMs);
    };

    const enableMotionAfterPaint = () => {
      cancelAnimationFrame(motionFrame);
      motionFrame = requestAnimationFrame(() => {
        if (enabled) stage.dataset.gateMotion = "true";
      });
    };

    const setHeroInert = (value: boolean) => {
      if ("inert" in hero) hero.inert = value;
    };
    const setContextInert = (value: boolean) => {
      if ("inert" in context) context.inert = value;
    };

    const focusContextHeading = () => {
      const heading = context.querySelector<HTMLElement>("#context-heading");
      if (!heading) return;
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    };

    const focusHeroCue = () => {
      const cue = hero.querySelector<HTMLElement>(".hero__cue");
      cue?.focus({ preventScroll: true });
    };

    const syncMomentumGuard = () => {
      momentumGuard = true;
      window.clearTimeout(momentumTimer);
      momentumTimer = window.setTimeout(() => {
        momentumGuard = false;
      }, MOMENTUM_QUIET_MS);
    };

    const finishForward = () => {
      window.clearTimeout(transitionTimer);
      transitioning = false;
      state = "settled";
      stage.dataset.gate = "settled";
      setHeroInert(true);
      setContextInert(false);
      syncMomentumGuard();
      focusContextHeading();
      syncListenerZone();
      trackEvent({ name: "gate_complete" });
    };

    const finishReturn = (restoreFocus: boolean) => {
      window.clearTimeout(transitionTimer);
      transitioning = false;
      state = "hero";
      stage.dataset.gate = "hero";
      setHeroInert(false);
      setContextInert(true);
      if (restoreFocus) {
        focusHeroCue();
      }
      trackEvent({ name: "gate_return" });
    };

    const goForward = (keyboard: boolean) => {
      if (!enabled || state !== "hero" || transitioning) return;
      transitioning = true;
      wheelAccum = 0;
      delete stage.dataset.gateInstant;
      window.clearTimeout(momentumTimer);
      momentumGuard = false;
      setHeroInert(true);
      setContextInert(true);
      state = "landed";
      stage.dataset.gate = "landed";
      waitForSheet(finishForward, ENTER_FALLBACK_MS);
    };

    const goBack = (keyboard: boolean) => {
      if (!enabled || state !== "settled" || transitioning) return;
      if (window.scrollY > TOP_THRESHOLD) return;
      transitioning = true;
      wheelAccum = 0;
      delete stage.dataset.gateInstant;
      window.clearTimeout(momentumTimer);
      momentumGuard = false;
      // Captura o foco antes do inert: depois dele o activeElement vira body
      const activeBefore = document.activeElement as HTMLElement | null;
      const restoreFocus =
        keyboard || Boolean(activeBefore && context.contains(activeBefore));
      setHeroInert(true);
      setContextInert(true);
      state = "hero";
      stage.dataset.gate = "hero";
      waitForSheet(() => finishReturn(restoreFocus), RETURN_FALLBACK_MS);
    };

    const finishInstant = () => {
      if (!enabled) return;
      const active = document.activeElement as HTMLElement | null;
      clearTimers();
      transitioning = false;
      state = "settled";
      stage.dataset.gateMotion = "false";
      stage.dataset.gateInstant = "true";
      stage.dataset.gate = "settled";
      setHeroInert(true);
      setContextInert(false);
      if (active && hero.contains(active)) {
        focusContextHeading();
      }
      enableMotionAfterPaint();
      syncListenerZone();
    };

    const clearTouch = () => {
      touchTracking = false;
    };

    const hasBlockingOverlay = () => {
      if (document.body.style.overflow === "hidden") return true;
      if (document.querySelector(".mobile-drawer")) return true;
      if (
        document.querySelector(
          "dialog[open], .modal-backdrop, [role='dialog'][aria-modal='true']"
        )
      ) {
        return true;
      }
      return false;
    };

    const isInteractiveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest(INTERACTIVE_SELECTOR));
    };

    const handleWheel = (event: WheelEvent) => {
      if (!enabled || event.ctrlKey) return;
      if (hasBlockingOverlay()) return;
      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? window.innerHeight
            : 1;
      const dy = event.deltaY * unit;

      if (transitioning) {
        event.preventDefault();
        return;
      }

      if (state === "hero") {
        event.preventDefault();
        if (event.deltaY === 0) return;
        wheelAccum += dy;
        window.clearTimeout(wheelResetTimer);
        wheelResetTimer = window.setTimeout(() => {
          wheelAccum = 0;
        }, WHEEL_RESET_MS);
        if (wheelAccum >= WHEEL_THRESHOLD) {
          wheelAccum = 0;
          window.clearTimeout(wheelResetTimer);
          goForward(false);
        }
        return;
      }

      if (state === "settled" && window.scrollY <= TOP_THRESHOLD) {
        if (dy < 0) {
          momentumGuard = false;
          window.clearTimeout(momentumTimer);
          event.preventDefault();
          wheelAccum += dy;
          window.clearTimeout(wheelResetTimer);
          wheelResetTimer = window.setTimeout(() => {
            wheelAccum = 0;
          }, WHEEL_RESET_MS);
          if (wheelAccum <= -WHEEL_THRESHOLD) {
            wheelAccum = 0;
            window.clearTimeout(wheelResetTimer);
            goBack(false);
          }
          return;
        }
        if (momentumGuard && dy > 0) {
          event.preventDefault();
          syncMomentumGuard();
        }
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (!enabled || hasBlockingOverlay() || event.touches.length !== 1) {
        clearTouch();
        return;
      }
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
      touchTracking = true;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (
        !enabled ||
        hasBlockingOverlay() ||
        !touchTracking ||
        event.touches.length !== 1
      ) {
        return;
      }
      if (!event.cancelable) return;

      const dx = touchStartX - event.touches[0].clientX;
      const dy = touchStartY - event.touches[0].clientY;

      if (transitioning) {
        event.preventDefault();
        return;
      }

      if (Math.abs(dx) > Math.abs(dy)) return;

      if (state === "hero") {
        if (dy > 4 || dy < -4) event.preventDefault();
        if (dy >= TOUCH_THRESHOLD) {
          clearTouch();
          goForward(false);
        }
        return;
      }

      if (state === "settled" && window.scrollY <= TOP_THRESHOLD) {
        if (dy < -4) event.preventDefault();
        if (dy <= -TOUCH_THRESHOLD) {
          clearTouch();
          goBack(false);
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!enabled) return;
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.repeat
      ) {
        return;
      }
      if (isInteractiveTarget(event.target)) return;
      if (hasBlockingOverlay()) return;

      const navigationKeys = [
        " ",
        "PageDown",
        "PageUp",
        "ArrowDown",
        "ArrowUp",
        "Home",
        "End",
      ];

      if (transitioning) {
        if (navigationKeys.includes(event.key)) event.preventDefault();
        return;
      }

      if (state === "hero") {
        if (
          event.key === "ArrowDown" ||
          event.key === "PageDown" ||
          event.key === " "
        ) {
          event.preventDefault();
          goForward(true);
        }
        return;
      }

      if (state === "settled" && window.scrollY <= TOP_THRESHOLD) {
        if (event.key === "ArrowUp" || event.key === "PageUp") {
          event.preventDefault();
          goBack(true);
        }
      }
    };

    const handleDocumentClick = (event: MouseEvent) => {
      if (!enabled) return;
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      if (anchor.hasAttribute("data-gate-forward")) {
        event.preventDefault();
        if (state === "hero" && !transitioning) goForward(false);
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;
      if (!url.hash || url.hash.length <= 1) return;
      if (state === "settled") return;
      finishInstant();
    };

    const attachGateListeners = () => {
      if (listenersAttached) return;
      listenersAttached = true;
      window.addEventListener("wheel", handleWheel, { passive: false });
      window.addEventListener("touchstart", handleTouchStart, { passive: true });
      window.addEventListener("touchmove", handleTouchMove, { passive: false });
      window.addEventListener("touchend", clearTouch, { passive: true });
      window.addEventListener("touchcancel", clearTouch, { passive: true });
      window.addEventListener("keydown", handleKeyDown);
      document.addEventListener("click", handleDocumentClick, true);
    };

    const detachGateListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", clearTouch);
      window.removeEventListener("touchcancel", clearTouch);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleDocumentClick, true);
      clearTouch();
      wheelAccum = 0;
      window.clearTimeout(wheelResetTimer);
      window.clearTimeout(momentumTimer);
      momentumGuard = false;
    };

    const syncListenerZone = () => {
      if (!enabled || !mq.matches) {
        detachGateListeners();
        return;
      }
      if (state === "hero" || state === "landed") {
        attachGateListeners();
      } else if (window.scrollY <= TOP_THRESHOLD) {
        attachGateListeners();
      } else {
        detachGateListeners();
      }
    };

    const handleScroll = () => {
      if (!enabled) return;
      if (window.scrollY > TOP_THRESHOLD) sawAway = true;

      if (state === "hero" && !transitioning && window.scrollY > TOP_THRESHOLD) {
        finishInstant();
        return;
      }
      syncListenerZone();
    };

    const activate = () => {
      if (enabled) return;
      if (!mq.matches) return;
      if (window.scrollY > TOP_THRESHOLD) return;
      if (!fits()) return;

      enabled = true;
      state = "hero";
      transitioning = false;
      clearTimers();
      stage.dataset.gateMotion = "false";
      stage.dataset.gate = "hero";
      delete stage.dataset.gateProbe;
      delete stage.dataset.gateInstant;
      setContextInert(true);
      setHeroInert(false);
      enableMotionAfterPaint();
      attachGateListeners();
    };

    const deactivate = (preserveView: boolean) => {
      if (!enabled) return;
      const beforeTop = context.getBoundingClientRect().top;
      enabled = false;
      transitioning = false;
      clearTimers();
      detachGateListeners();
      delete stage.dataset.gate;
      delete stage.dataset.gateMotion;
      delete stage.dataset.gateProbe;
      delete stage.dataset.gateInstant;
      setHeroInert(false);
      setContextInert(false);
      if (preserveView) {
        const afterTop = context.getBoundingClientRect().top;
        const delta = afterTop - beforeTop;
        if (Math.abs(delta) > 1) {
          window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
        }
      }
    };

    const handleViewportChange = () => {
      cancelAnimationFrame(viewportFrame);
      viewportFrame = requestAnimationFrame(() => {
        if (enabled) {
          if (!mq.matches) {
            deactivate(state !== "hero");
            return;
          }
          if (state === "hero" && !transitioning) {
            if (!fits()) deactivate(false);
          } else if (state === "settled") {
            if (availableHeight() < MIN_AVAILABLE_HEIGHT) {
              deactivate(true);
            }
          }
        } else if (mq.matches) {
          activate();
        }
      });
    };

    const handleScrollRequest = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        if (enabled) {
          handleScroll();
        } else if (mq.matches && sawAway && window.scrollY <= TOP_THRESHOLD) {
          activate();
        }
      });
    };

    const handlePreferenceChange = () => {
      if (!mq.matches) {
        if (enabled) deactivate(state !== "hero");
        return;
      }
      if (!enabled) activate();
    };

    if (!window.location.hash) activate();

    window.addEventListener("scroll", handleScrollRequest, { passive: true });
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("orientationchange", handleViewportChange);
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handlePreferenceChange);
    } else {
      mq.addListener(handlePreferenceChange);
    }

    return () => {
      window.removeEventListener("scroll", handleScrollRequest);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("orientationchange", handleViewportChange);
      if (typeof mq.removeEventListener === "function") {
        mq.removeEventListener("change", handlePreferenceChange);
      } else {
        mq.removeListener(handlePreferenceChange);
      }
      cancelAnimationFrame(viewportFrame);
      cancelAnimationFrame(scrollFrame);
      enabled = false;
      clearTimers();
      detachGateListeners();
      delete stage.dataset.gate;
      delete stage.dataset.gateMotion;
      delete stage.dataset.gateProbe;
      delete stage.dataset.gateInstant;
      setHeroInert(false);
      setContextInert(false);
    };
  }, []);

  return null;
}
