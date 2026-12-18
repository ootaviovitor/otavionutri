"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { BrandSymbol } from "@/components/visual/BrandSymbol";

const startNavItems = [
  { href: "#projeto", label: "O Projeto" },
  { href: "#trilhas", label: "Trilhas" },
  { href: "#fases", label: "45 Dias" },
  { href: "#metodologia", label: "Metodologia" },
  { href: "#inscricao", label: "Inscrição" },
  { href: "#duvidas", label: "Dúvidas" },
] as const;

export function StartHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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
        <Link href="/" className="brand-link">
          <BrandSymbol className="brand-link__mark" decorative />
          <span className="brand-link__text">
            <span className="brand-link__name">{siteConfig.brand.name}</span>
            <span className="brand-link__crn">
              {siteConfig.brand.role} · {siteConfig.brand.crn}
            </span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Navegação do Projeto Start 2027">
          {startNavItems.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a href="#inscricao" className="btn btn--primary header-cta-desktop">
            Garantir vaga
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="start-mobile-nav-drawer"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="start-mobile-nav-drawer" className="mobile-drawer">
          <div className="container">
            <nav
              className="mobile-drawer__nav"
              aria-label="Navegação móvel do Projeto Start 2027"
            >
              {startNavItems.map((item) => (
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
              href="#inscricao"
              className="btn btn--primary mobile-drawer__cta"
              onClick={() => setMenuOpen(false)}
            >
              Garantir minha vaga
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
