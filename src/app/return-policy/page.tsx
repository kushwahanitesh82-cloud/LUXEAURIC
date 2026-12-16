import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description: "Luxeauric Atelier 14-day sealed return, damaged transit replacement, and refund timelines.",
};

export default function ReturnPolicyPage() {
  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container max-w-3xl space-y-6 bg-white p-8 sm:p-12 border border-charcoal/10">
        <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">Luxeauric Atelier Policy</p>
        <h1 className="font-serif-display text-3xl sm:text-4xl">Return &amp; Refund Policy</h1>
        <p className="text-sm leading-relaxed text-charcoal/80">
          Your satisfaction is paramount to Luxeauric Atelier. Because fragrances are intimate personal creations, we maintain strict hygiene standards while ensuring seamless recourse.
        </p>
        <h2 className="font-serif-display text-xl pt-2">14-Day Sealed Return Window</h2>
        <p className="text-sm leading-relaxed text-charcoal/75">
          Unopened, unused bottles and gift coffrets with intact outer cellophane seals may be returned within 14 days of delivery for a full refund or store credit.
        </p>
        <h2 className="font-serif-display text-xl pt-2">Damaged or Incorrect Deliveries</h2>
        <p className="text-sm leading-relaxed text-charcoal/75">
          If your flacon arrives damaged in transit or incorrect, please share unboxing photos within 48 hours to concierge@luxeauric.com. We will dispatch a complimentary replacement immediately.
        </p>
        <h2 className="font-serif-display text-xl pt-2">Refund Processing</h2>
        <p className="text-sm leading-relaxed text-charcoal/75">
          Approved refunds are credited to your original Razorpay payment source (UPI/Card/Bank) within 5–7 business days. COD refunds are transferred via UPI or NEFT.
        </p>
      </div>
    </div>
  );
}
