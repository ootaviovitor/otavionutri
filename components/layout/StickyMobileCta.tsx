"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { trackEvent } from "@/lib/analytics/track";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

/**
 * CTA fixo inferior, só no mobile: aparece depois que a hero sai da tela
 * e some quando a pré-consulta ou o CTA final estão visíveis, para não
 * duplicar botão na tela. A exibição é controlada por CSS (media query);
 * aqui só o estado de visibilidade por scroll.
 */
export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const hero = document.querySelector<HTMLElement>(".hero");
      const pastHero = hero
        ? hero.getBoundingClientRect().bottom < 0
        : window.scrollY > window.innerHeight;

      const nearDecision = ["pre-consulta", "contato"].some((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
      });

      setVisible(pastHero && !nearDecision);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className="sticky-mobile-cta"
      data-visible={visible ? "true" : "false"}
      aria-hidden={!visible}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn--primary sticky-mobile-cta__btn"
        tabIndex={visible ? undefined : -1}
        onClick={() =>
          trackEvent({ name: "cta_whatsapp_click", location: "sticky_mobile" })
        }
      >
        Quero conhecer o acompanhamento
        <ArrowUpRightIcon />
      </a>
    </div>
  );
}
