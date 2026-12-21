"use client";

import { useEffect, useRef } from "react";
import { threadNodes } from "@/lib/content/landing";

const READING_BAND = 0.28;

/**
 * Linha dos 90 dias: rail de 1px na margem esquerda (desktop largo) que
 * mostra onde a leitura está como marco do acompanhamento (Dia 0 no
 * Contexto até Dia 90 no CTA final). No mobile, vira barra fina no topo
 * com o dia atual. Começa depois do Contexto para não competir com a
 * abertura e completa no CTA final.
 *
 * É orientação, não decoração: cada nó é uma âncora nativa e o estado ativo
 * usa aria-current. Só lê geometria; nunca intercepta scroll.
 */
export function ThreadRail() {
  const railRef = useRef<HTMLElement | null>(null);
  const mobileBarRef = useRef<HTMLDivElement | null>(null);
  const mobileDayRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const links = Array.from(
      rail.querySelectorAll<HTMLAnchorElement>("[data-thread-node]")
    );
    const context = document.getElementById("contexto");
    const startEl = document.getElementById("proposta");
    const endEl = document.getElementById("contato");
    if (!context || !startEl || !endEl) return;

    let frame = 0;
    let lastActive: string | null = null;
    let complete = false;

    const read = () => {
      frame = 0;
      const header = document.querySelector<HTMLElement>(".site-header");
      const headerHeight = header?.getBoundingClientRect().height ?? 76;
      const band = headerHeight + window.innerHeight * READING_BAND;
      const scrollY = window.scrollY;

      const start =
        startEl.getBoundingClientRect().top +
        scrollY -
        window.innerHeight * 0.6;
      const end =
        endEl.getBoundingClientRect().top +
        scrollY -
        window.innerHeight * 0.35;
      const span = end - start;
      const progress =
        span > 0
          ? Math.min(1, Math.max(0, (scrollY - start) / span))
          : scrollY > end
            ? 1
            : 0;

      rail.style.setProperty("--thread-progress", progress.toFixed(4));
      mobileBarRef.current?.style.setProperty(
        "--thread-progress",
        progress.toFixed(4)
      );

      const contextPassed =
        context.getBoundingClientRect().top < window.innerHeight * 0.3;
      rail.dataset.visible = contextPassed ? "true" : "false";
      if (mobileBarRef.current) {
        mobileBarRef.current.dataset.visible = contextPassed
          ? "true"
          : "false";
      }

      let current: string | null = null;
      for (const link of links) {
        const id = link.dataset.threadNode;
        if (!id) continue;
        const target = document.getElementById(id);
        if (!target) continue;
        if (target.getBoundingClientRect().top <= band) current = id;
      }

      if (current !== lastActive) {
        lastActive = current;
        const currentNode = threadNodes.find((node) => node.id === current);
        if (mobileDayRef.current) {
          mobileDayRef.current.textContent = currentNode
            ? `Dia ${currentNode.day} de 90`
            : "Dia 0 de 90";
        }
        let currentIndex = -1;
        links.forEach((link, index) => {
          if (link.dataset.threadNode === current) currentIndex = index;
        });
        links.forEach((link, index) => {
          const active = index === currentIndex;
          if (active) {
            link.dataset.active = "true";
            link.setAttribute("aria-current", "location");
          } else {
            delete link.dataset.active;
            link.removeAttribute("aria-current");
          }
          if (currentIndex >= 0 && index < currentIndex) {
            link.dataset.passed = "true";
          } else {
            delete link.dataset.passed;
          }
        });
      }

      const isComplete = progress >= 0.999;
      if (isComplete !== complete) {
        complete = isComplete;
        rail.dataset.complete = isComplete ? "true" : "false";
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };

    // O estado do gate muda sem scroll (ex.: folha assentou): o fio aparece
    const stage = document.querySelector<HTMLElement>(".opening-stage");
    const gateObserver =
      stage && typeof MutationObserver !== "undefined"
        ? new MutationObserver(onScroll)
        : null;
    gateObserver?.observe(stage as HTMLElement, {
      attributes: true,
      attributeFilter: ["data-gate"],
    });

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      gateObserver?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* Barra fina mobile: dia atual da linha dos 90 dias */}
      <div
        ref={mobileBarRef}
        className="days-progress"
        data-visible="false"
        aria-hidden="true"
      >
        <span className="days-progress__fill" />
        <span ref={mobileDayRef} className="days-progress__label">
          Dia 0 de 90
        </span>
      </div>

      <nav
        ref={railRef}
        className="thread-rail"
        aria-label="Linha dos 90 dias: progresso na página"
      >
      <span className="thread-rail__track" aria-hidden="true">
        <span className="thread-rail__fill" />
      </span>

      <ol className="thread-rail__list">
        {threadNodes.map((node) => (
          <li key={node.id} className="thread-rail__item">
            <a
              href={`#${node.id}`}
              className="thread-rail__node"
              data-thread-node={node.id}
              aria-label={`${node.label} — Dia ${node.day} de 90`}
            >
              <span className="thread-rail__dot" aria-hidden="true" />
              <span className="thread-rail__day" aria-hidden="true">
                {node.day}
              </span>
              <span className="thread-rail__label">
                Dia {node.day} · {node.label}
              </span>
            </a>
          </li>
        ))}
        </ol>
      </nav>
    </>
  );
}
