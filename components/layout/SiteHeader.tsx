"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { trackEvent } from "@/lib/analytics/track";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";

const navItems = [
  { href: "/#metodologia", label: "Metodologia" },
  { href: "/#portal", label: "Portal" },
  { href: "/#jornada", label: "Jornada 90 dias" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#duvidas", label: "Dúvidas" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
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

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand-link" aria-label="Página inicial">
          <Image
            src="/images/simbolo-nutri.png"
            alt=""
            width={2001}
            height={1601}
            className="brand-link__mark"
            priority
          />
          <span className="brand-link__text">
            <span className="brand-link__name">{siteConfig.brand.name}</span>
            <span className="brand-link__crn">
              {siteConfig.brand.role} · {siteConfig.brand.crn}
            </span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </a>
          ))}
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

      {menuOpen ? (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="container">
            <nav className="mobile-drawer__nav" aria-label="Navegação móvel">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-drawer__link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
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
