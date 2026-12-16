import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Luxeauric Atelier complimentary shipping, dispatch timelines, and insured courier delivery details.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container max-w-3xl space-y-6 bg-white p-8 sm:p-12 border border-charcoal/10">
        <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">Luxeauric Atelier Policy</p>
        <h1 className="font-serif-display text-3xl sm:text-4xl">Shipping Policy</h1>
        <p className="text-sm leading-relaxed text-charcoal/80">
          Every Luxeauric Atelier order is hand-inspected, cushioned in temperature-safe protective packaging, and dispatched within 24 hours (Monday–Saturday) from our Mumbai Atelier.
        </p>
        <h2 className="font-serif-display text-xl pt-2">Delivery Timelines &amp; Charges</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/75">
          <li><strong>Complimentary Express Shipping:</strong> On all orders of ₹1,999 and above across India.</li>
          <li><strong>Standard Insured Shipping:</strong> Flat ₹149 for orders below ₹1,999.</li>
          <li><strong>Metro Cities (Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, Pune, Kolkata):</strong> 2–3 business days.</li>
          <li><strong>Rest of India:</strong> 3–5 business days via BlueDart Luxury Express or Delhivery Air.</li>
        </ul>
        <h2 className="font-serif-display text-xl pt-2">Cash on Delivery</h2>
        <p className="text-sm leading-relaxed text-charcoal/80">
          Cash on Delivery is available across 26,000+ Indian pin codes with zero extra convenience surcharge.
        </p>
      </div>
    </div>
  );
}
