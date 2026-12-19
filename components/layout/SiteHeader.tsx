"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { trackEvent } from "@/lib/analytics/track";
import { actBySection } from "@/lib/content/landing";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { BrandSymbol } from "@/components/visual/BrandSymbol";

const navItems = [
  { href: "/#metodologia", label: "Metodologia" },
  { href: "/#portal", label: "Portal" },
  { href: "/#jornada", label: "Jornada 90 dias" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#duvidas", label: "Dúvidas" },
] as const;

const navSectionIds = new Set<string>(
  navItems.map((item) => item.href.split("#")[1])
);
const trackedSectionIds = Object.keys(actBySection);
const SCROLL_THRESHOLD = 24;

type ActLabel = (typeof actBySection)[keyof typeof actBySection];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [activeAct, setActiveAct] = useState<ActLabel | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > SCROLL_THRESHOLD);

      const root = document.documentElement;
      const maxScroll = root.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const header = document.querySelector<HTMLElement>(".site-header");
      const offset = (header?.offsetHeight ?? 76) + 32;
      const isLanding =
        document.querySelector('[data-page="landing"]') !== null;
      const ids = isLanding ? trackedSectionIds : navSectionIds;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          current = id;
          break;
        }
      }
      setActiveSection(
        current && navSectionIds.has(current) ? current : null
      );
      setActiveAct(
        isLanding && current
          ? (actBySection[current as keyof typeof actBySection] ?? null)
          : null
      );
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

  const showAct = scrolled && activeAct !== null;

  return (
    <header
      className="site-header"
      data-scrolled={scrolled ? "true" : "false"}
    >
      <div className="container site-header__inner">
        <Link href="/" className="brand-link">
          <BrandSymbol className="brand-link__mark" decorative />
          <span className="brand-link__text">
            <span className="brand-link__name">{siteConfig.brand.name}</span>
            <span className="brand-link__crn">
              {siteConfig.brand.role} · {siteConfig.brand.crn}
            </span>
          </span>
        </Link>

        <span
          className="site-header__act"
          data-visible={showAct ? "true" : "false"}
          aria-hidden="true"
        >
          {activeAct ? `${activeAct.numeral} · ${activeAct.label}` : ""}
        </span>

        <nav className="site-nav" aria-label="Navegação principal">
          {navItems.map((item) => {
            const sectionId = item.href.split("#")[1];
            const active = activeSection === sectionId;
            return (
              <a
                key={item.href}
                href={item.href}
                className="site-nav__link"
                aria-current={active ? "location" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary header-cta-desktop"
            onClick={() =>
              trackEvent({ name: "cta_whatsapp_click", location: "header" })
            }
          >
            WhatsApp
            <ArrowUpRightIcon />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <span className="site-header__progress" aria-hidden="true">
        <span ref={progressRef} className="site-header__progress-bar" />
      </span>

      {menuOpen ? (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="container">
            <nav className="mobile-drawer__nav" aria-label="Navegação móvel">
              {navItems.map((item, index) => {
                const sectionId = item.href.split("#")[1];
                const active = activeSection === sectionId;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="mobile-drawer__link"
                    aria-current={active ? "location" : undefined}
                    style={
                      { "--drawer-index": index } as CSSProperties
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary mobile-drawer__cta"
              onClick={() => {
                trackEvent({
                  name: "cta_whatsapp_click",
                  location: "header_mobile",
                });
                setMenuOpen(false);
              }}
            >
              Conversar pelo WhatsApp
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
