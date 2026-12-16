import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Maison Aurelia safeguards your personal information, order records, and payment privacy.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container max-w-3xl space-y-6 bg-white p-8 sm:p-12 border border-charcoal/10">
        <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">Legal</p>
        <h1 className="font-serif-display text-3xl sm:text-4xl">Privacy Policy</h1>
        <p className="text-sm leading-relaxed text-charcoal/80">
          Maison Aurelia Parfums Pvt. Ltd. respects your privacy and handles personal data solely to fulfill orders, manage your client sanctuary, and personalize fragrance recommendations.
        </p>
        <h2 className="font-serif-display text-xl pt-2">Information We Collect</h2>
        <p className="text-sm leading-relaxed text-charcoal/75">
          We collect your name, email address, phone number, and shipping details when you register, place an order, or subscribe to our newsletter. Payment card and UPI details are processed securely by Razorpay and are never stored on our servers.
        </p>
        <h2 className="font-serif-display text-xl pt-2">Data Security &amp; Contact</h2>
        <p className="text-sm leading-relaxed text-charcoal/75">
          Passwords are encrypted using bcrypt hashing and sessions use HTTP-only signed tokens. To request account deletion or data export, email concierge@maisonaurelia.com.
        </p>
      </div>
    </div>
  );
}
