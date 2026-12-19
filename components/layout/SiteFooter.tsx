import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { CookiePreferencesButton } from "@/components/analytics/CookiePreferencesButton";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { BrandSymbol } from "@/components/visual/BrandSymbol";

export function SiteFooter() {
  const whatsappUrl = buildWhatsAppUrl();
  const activeSocials = siteConfig.social.filter((item) => Boolean(item.href));

  return (
    <footer className="site-footer" data-reveal>
      <BrandSymbol className="footer-symbol" decorative />
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-heading">{siteConfig.brand.name}</p>
            <p className="footer-meta">
              {siteConfig.brand.role} · {siteConfig.brand.crn}
            </p>
            <p className="footer-meta">{siteConfig.brand.emailPublicNote}</p>
          </div>

          <nav className="footer-links" aria-label="Links institucionais">
            <TrackedAnchor
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              analyticsEvent={{
                name: "cta_whatsapp_click",
                location: "footer",
              }}
            >
              WhatsApp ({siteConfig.contact.whatsappDisplay})
            </TrackedAnchor>
            {activeSocials.map((item) => (
              <TrackedAnchor
                key={item.id}
                href={item.href!}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                analyticsEvent={{
                  name: "outbound_social_click",
                  network: item.id,
                }}
              >
                {item.label}
              </TrackedAnchor>
            ))}
            <Link href={siteConfig.privacy.path} className="footer-link">
              Política de Privacidade
            </Link>
            <Link href={siteConfig.privacy.unsubscribePath} className="footer-link">
              Descadastro da Newsletter
            </Link>
            <CookiePreferencesButton />
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name}. Todos os
            direitos reservados.
          </p>
          <p>
            As informações desta página têm caráter informativo e não
            substituem avaliação nutricional individualizada. Acompanhamento
            nutricional conduzido em conformidade com as normas éticas da
            profissão ({siteConfig.brand.crn}).
          </p>
        </div>
      </div>
    </footer>
  );
}
