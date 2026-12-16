"use client";

import React, { useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    q: "How long do Luxeauric Atelier Extraits de Parfum last on skin?",
    a: "Our fragrances are blended at 20% to 35% oil concentration and macerated for 90 days. Depending on skin chemistry and climate, expect 8–10 hours for Citrus & Fresh compositions and 12–16+ hours for Oud, Woody, and Oriental extraits.",
  },
  {
    q: "Is Cash on Delivery (COD) available across India?",
    a: "Yes. Cash on Delivery is available nationwide across 26,000+ serviceable pin codes. You can also opt for UPI at checkout to unlock an extra 5% instant privilege discount.",
  },
  {
    q: "What is your shipping timeline?",
    a: "Orders placed before 2:00 PM IST are dispatched the same business day in climate-protected packaging. Metro deliveries arrive within 2–3 business days; rest of India within 3–5 business days. Shipping is complimentary on orders above ₹1,999.",
  },
  {
    q: "How does your Return & Refund Policy work?",
    a: "We accept returns within 14 days of delivery for unopened, unused flacons in their original sealed cellophane packaging. Damaged or incorrect items are replaced immediately free of charge.",
  },
  {
    q: "Are your fragrances cruelty-free and IFRA certified?",
    a: "Yes. Every Luxeauric Atelier creation is 100% cruelty-free, paraben-free, phthalate-free, and fully compliant with IFRA 51st Amendment safety standards.",
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container max-w-3xl">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
            Client Assistance
          </p>
          <h1 className="mt-2 font-serif-display text-4xl">Frequently Asked Questions</h1>
        </div>

        <div className="mt-12 divide-y divide-charcoal/10 border-y border-charcoal/10 bg-white">
          {FAQS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={idx} className="px-6 py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left font-serif-display text-lg text-charcoal"
                >
                  <span>{item.q}</span>
                  <span className="text-champagne">{open ? "−" : "+"}</span>
                </button>
                {open && (
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/75">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link href="/contact" className="btn-luxury-outline">
            Still have a question? Ask Concierge
          </Link>
        </div>
      </div>
    </div>
  );
}
