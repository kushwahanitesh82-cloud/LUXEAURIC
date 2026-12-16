"use client";

import React from "react";

const MARQUEE_ITEMS = [
  "EXTRA 5% INSTANT PRIVILEGE ON UPI",
  "CASH ON DELIVERY AVAILABLE NATIONWIDE",
  "COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹1,999",
  "USE CODE LUXE10 FOR 10% OFF YOUR FIRST ORDER",
  "90-DAY SLOW MACERATION · 25–35% EXTRAIT",
  "COMPLIMENTARY LUXURY GIFT WRAPPING",
];

export function AnnouncementMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="bg-luxe-gradient relative w-full overflow-hidden py-2.5 text-[#F7F2E5]">
      <div className="animate-luxe-marquee items-center whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em]">
        {repeated.map((item, idx) => (
          <span key={idx} className="inline-flex items-center">
            <span className="px-6">{item}</span>
            <span className="text-[#EDE1C9]">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
