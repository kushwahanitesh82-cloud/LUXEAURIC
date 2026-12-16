"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-charcoal text-ivory">
      <div className="luxury-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <span className="font-serif-display text-2xl tracking-[0.26em] text-ivory">
                MAISON AURELIA
              </span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.35em] text-champagne">
                Paris · Grasse · Mumbai
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              A contemporary luxury fragrance house crafting high-concentration Extraits de Parfum.
              Slow-macerated botanicals from Grasse and Kannauj, designed to become your unmistakable signature.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Maison Aurelia Instagram"
                className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-champagne hover:text-champagne"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Maison Aurelia Facebook"
                className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-champagne hover:text-champagne"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Maison Aurelia YouTube"
                className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-champagne hover:text-champagne"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
              Shop
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li><Link href="/shop" className="hover:text-champagne transition-colors">All Fragrances</Link></li>
              <li><Link href="/shop?gender=MEN" className="hover:text-champagne transition-colors">Perfumes for Him</Link></li>
              <li><Link href="/shop?gender=WOMEN" className="hover:text-champagne transition-colors">Perfumes for Her</Link></li>
              <li><Link href="/shop?gender=UNISEX" className="hover:text-champagne transition-colors">Unisex Extraits</Link></li>
              <li><Link href="/shop?gender=GIFT_SET" className="hover:text-champagne transition-colors">Luxury Gift Sets</Link></li>
              <li><Link href="/collections/oud-collection" className="hover:text-champagne transition-colors">Oud Collection</Link></li>
            </ul>
          </div>

          {/* Customer Support & Policies */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
              Client Concierge
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li><Link href="/track-order" className="hover:text-champagne transition-colors">Track Your Order</Link></li>
              <li><Link href="/account" className="hover:text-champagne transition-colors">My Account &amp; Orders</Link></li>
              <li><Link href="/faq" className="hover:text-champagne transition-colors">Frequently Asked Questions</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-champagne transition-colors">Shipping Policy</Link></li>
              <li><Link href="/return-policy" className="hover:text-champagne transition-colors">Return &amp; Refund Policy</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-champagne transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-champagne transition-colors">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          {/* Contact & Boutique */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
              Atelier &amp; Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <span>14 Kala Ghoda Art Precinct, Fort, Mumbai 400001, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-champagne" />
                <span>+91 22 4890 1920 (Mon–Sat, 10am–7pm)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-champagne" />
                <a href="mailto:concierge@maisonaurelia.com" className="hover:text-champagne">
                  concierge@maisonaurelia.com
                </a>
              </li>
              <li className="pt-2">
                <Link href="/contact" className="text-xs uppercase tracking-[0.18em] text-champagne underline underline-offset-4 hover:text-ivory">
                  Send Concierge Inquiry →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Payment Badges */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-ivory/10 pt-8 md:flex-row">
          <p className="text-xs text-ivory/50">
            © {new Date().getFullYear()} Maison Aurelia Parfums Pvt. Ltd. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] uppercase tracking-[0.15em] text-ivory/75">
            <span className="flex items-center gap-1 border border-ivory/20 px-2.5 py-1">
              <ShieldCheck className="h-3 w-3 text-champagne" /> Razorpay Secured
            </span>
            <span className="border border-ivory/20 px-2.5 py-1">UPI</span>
            <span className="border border-ivory/20 px-2.5 py-1">Visa</span>
            <span className="border border-ivory/20 px-2.5 py-1">Mastercard</span>
            <span className="border border-ivory/20 px-2.5 py-1">NetBanking</span>
            <span className="border border-ivory/20 px-2.5 py-1">Cash on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
