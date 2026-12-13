import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export function SiteFooter() {
  const whatsappUrl = buildWhatsAppUrl();
  const activeSocials = siteConfig.social.filter((item) => Boolean(item.href));

  return (
    <footer className="site-footer">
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
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              WhatsApp ({siteConfig.contact.whatsappDisplay})
            </a>
            {activeSocials.map((item) => (
              <a
                key={item.id}
                href={item.href!}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                {item.label}
              </a>
            ))}
            <Link href={siteConfig.privacy.path} className="footer-link">
              Política de Privacidade
            </Link>
            <Link href={siteConfig.privacy.unsubscribePath} className="footer-link">
              Descadastro da Newsletter
            </Link>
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
