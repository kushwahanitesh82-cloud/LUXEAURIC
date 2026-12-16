import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use, pricing, intellectual property, and order policies for Luxeauric Atelier.",
};

export default function TermsPage() {
  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container max-w-3xl space-y-6 bg-white p-8 sm:p-12 border border-charcoal/10">
        <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">Legal</p>
        <h1 className="font-serif-display text-3xl sm:text-4xl">Terms &amp; Conditions</h1>
        <p className="text-sm leading-relaxed text-charcoal/80">
          Welcome to Luxeauric Atelier. By accessing or purchasing from this website, you agree to the terms outlined below.
        </p>
        <h2 className="font-serif-display text-xl pt-2">Pricing &amp; Authenticity</h2>
        <p className="text-sm leading-relaxed text-charcoal/75">
          All listed prices are in Indian Rupees (INR) and inclusive of applicable GST. All fragrances are authentic small-batch formulations produced exclusively for Luxeauric Atelier.
        </p>
        <h2 className="font-serif-display text-xl pt-2">Order Cancellations</h2>
        <p className="text-sm leading-relaxed text-charcoal/75">
          Orders may be cancelled prior to courier dispatch by contacting our concierge team with your order reference number.
        </p>
      </div>
    </div>
  );
}
