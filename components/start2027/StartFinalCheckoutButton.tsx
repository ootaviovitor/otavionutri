"use client";

import { trackEvent } from "@/lib/analytics/track";
import { START2027_OPEN_CHECKOUT_EVENT } from "@/components/start2027/StartCheckoutPanel";

interface StartFinalCheckoutButtonProps {
  label: string;
}

export function StartFinalCheckoutButton({
  label,
}: StartFinalCheckoutButtonProps) {
  const handleClick = () => {
    trackEvent({
      name: "cta_checkout_click",
      campaign: "start-2027",
      location: "final_cta",
    });

    const target = document.getElementById("inscricao");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    window.dispatchEvent(new CustomEvent(START2027_OPEN_CHECKOUT_EVENT));
  };

  return (
    <button type="button" className="btn btn--primary" onClick={handleClick}>
      {label}
    </button>
  );
}
