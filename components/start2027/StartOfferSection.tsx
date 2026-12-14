import { start2027Config } from "@/lib/config/start2027";
import { startOfferContent } from "@/lib/content/start2027";
import {
  getStripePublishableKey,
  isStart2027CheckoutConfigured,
} from "@/lib/stripe/server";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { StartCheckoutPanel } from "@/components/start2027/StartCheckoutPanel";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ArrowUpRightIcon, CheckIcon } from "@/components/ui/Icons";

export function StartOfferSection() {
  const { project, checkout, contact } = start2027Config;
  const whatsappUrl = buildWhatsAppUrl(contact.whatsappQuestionMessage);
  const publishableKey = getStripePublishableKey();
  const isCheckoutReady = Boolean(
    isStart2027CheckoutConfigured() && publishableKey
  );
  const hasPublicPrice = Boolean(checkout.priceDisplay);
  const effectiveInstallmentsDisplay =
    checkout.installmentsDisplay &&
    checkout.installmentsDisplay !== checkout.priceDisplay
      ? checkout.installmentsDisplay
      : checkout.paymentTypeSummary;

  return (
    <Section id="inscricao" surface ariaLabelledBy="start-offer-heading">
      <SectionHeader
        id="start-offer-heading"
        title={startOfferContent.heading}
        lead={startOfferContent.lead}
      />

      <div className="start-offer-grid">
        <div className="start-offer-scope">
          <div>
            <h3 className="start-offer-scope__title">
              {startOfferContent.includedTitle}
            </h3>
            <ul className="start-offer-list" style={{ marginTop: "1rem" }}>
              {startOfferContent.includedItems.map((item) => (
                <li key={item} className="start-offer-list__item">
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="start-scope-note">
            <h3 className="start-scope-note__title">
              {startOfferContent.scopeNoteTitle}
            </h3>
            <p className="start-scope-note__text">
              {startOfferContent.scopeNote}
            </p>
          </div>
        </div>

        <aside
          className="start-checkout-card"
          aria-labelledby="start-checkout-heading"
        >
          {isCheckoutReady && publishableKey ? (
            <StartCheckoutPanel
              publishableKey={publishableKey}
              priceDisplay={checkout.priceDisplay}
              installmentsDisplay={effectiveInstallmentsDisplay}
              installmentsNote={checkout.installmentsNote}
              enrollmentRule={project.enrollmentRule}
              startDateShort={project.startDateShort}
              limitedSpotsLabel={project.limitedSpotsLabel}
              enrollmentDeadlineShort={project.enrollmentDeadlineShort}
              whatsappUrl={whatsappUrl}
              checkoutCtaLabel={startOfferContent.checkoutCtaLabel}
              checkoutCloseLabel={startOfferContent.checkoutCloseLabel}
              checkoutExpandedHint={startOfferContent.checkoutExpandedHint}
              whatsappCtaLabel={startOfferContent.whatsappCtaLabel}
              stripeSecurityNote={startOfferContent.stripeSecurityNote}
            />
          ) : (
            <>
              {hasPublicPrice ? (
                <div>
                  <h3
                    id="start-checkout-heading"
                    className="start-checkout-card__price"
                  >
                    {checkout.priceDisplay}
                  </h3>
                  {effectiveInstallmentsDisplay ? (
                    <p className="start-checkout-card__installments">
                      {effectiveInstallmentsDisplay}
                    </p>
                  ) : null}
                </div>
              ) : (
                <div>
                  <h3
                    id="start-checkout-heading"
                    className="start-checkout-card__pending-title"
                  >
                    {startOfferContent.pendingTitle}
                  </h3>
                  <p className="start-checkout-card__pending-desc">
                    {startOfferContent.pendingDescription}
                  </p>
                </div>
              )}

              <span className="start-checkout-card__deadline">
                Início {project.startDateShort} · {project.limitedSpotsLabel}{" "}
                (até {project.enrollmentDeadlineShort})
              </span>

              <div className="start-checkout-card__actions">
                <TrackedAnchor
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                  analyticsEvent={{
                    name: "cta_whatsapp_click",
                    location: "start2027_offer",
                  }}
                >
                  {startOfferContent.pendingWhatsappCtaLabel}
                  <ArrowUpRightIcon />
                </TrackedAnchor>
              </div>

              <div className="start-checkout-card__notes">
                <p>{project.enrollmentRule}</p>
              </div>
            </>
          )}
        </aside>
      </div>
    </Section>
  );
}
