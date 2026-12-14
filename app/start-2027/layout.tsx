import type { Viewport } from "next";
import Script from "next/script";
import { isStart2027CheckoutConfigured } from "@/lib/stripe/server";
import "./start-2027.css";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FAF7F2",
};

export default function Start2027Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const checkoutEnabled = isStart2027CheckoutConfigured();

  return (
    <div className="start-2027-theme">
      {checkoutEnabled ? (
        <Script
          src="https://js.stripe.com/dahlia/stripe.js"
          strategy="afterInteractive"
        />
      ) : null}
      {children}
    </div>
  );
}
