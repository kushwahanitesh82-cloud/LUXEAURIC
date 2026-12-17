"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin, ShieldCheck } from "lucide-react";
import { LuxeauricLogo } from "@/components/brand/LuxeauricLogo";
import { AnnouncementMarquee } from "@/components/layout/AnnouncementMarquee";

export function Footer() {
  return (
    <footer className="text-ivory">
      {/* Bottom Announcement Marquee Bar (Transition Strip) */}
      <AnnouncementMarquee />

      <div className="relative overflow-hidden border-t border-champagne/25 bg-luxe-gradient">
        {/* Delicate Orbital Halo Accent Behind Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-40 h-[540px] w-[540px] rounded-full border border-[#F7F2E5]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 right-10 h-[440px] w-[440px] rounded-full border border-champagne/15"
        />
        <div className="luxury-container relative z-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-block">
                <LuxeauricLogo variant="light" size="lg" />
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/85">
                Luxeauric Atelier crafts high-concentration Extraits de Parfum.
                Slow-macerated botanicals from Grasse and Kannauj, designed to become your unmistakable signature.
              </p>

              <ul className="mt-6 space-y-2.5 text-xs text-ivory/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" />
                  <span>14 Kala Ghoda Art Precinct, Fort, Mumbai 400001</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-champagne" />
                  <span>+91 22 4890 1920</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-champagne" />
                  <a href="mailto:concierge@luxeauric.com" className="hover:text-champagne">
                    concierge@luxeauric.com
                  </a>
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Luxeauric Atelier Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 text-ivory/90 transition-colors hover:border-champagne hover:bg-champagne hover:text-plum-deep"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Luxeauric Atelier YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 text-ivory/90 transition-colors hover:border-champagne hover:bg-champagne hover:text-plum-deep"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Luxeauric Atelier Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 text-ivory/90 transition-colors hover:border-champagne hover:bg-champagne hover:text-plum-deep"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                Quick Links
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ivory/80">
                <li><Link href="/shop" className="hover:text-champagne transition-colors">Shop All</Link></li>
                <li><Link href="/shop?gender=MEN" className="hover:text-champagne transition-colors">Perfumes for Him</Link></li>
                <li><Link href="/shop?gender=WOMEN" className="hover:text-champagne transition-colors">Perfumes for Her</Link></li>
                <li><Link href="/shop?gender=UNISEX" className="hover:text-champagne transition-colors">Unisex Extraits</Link></li>
                <li><Link href="/shop?gender=GIFT_SET" className="hover:text-champagne transition-colors">Gift Sets</Link></li>
              </ul>
            </div>

            {/* Shop by Occasion */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                Shop by Occasion
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ivory/80">
                <li><Link href="/shop?occasion=Evening" className="hover:text-champagne transition-colors">Evening &amp; Black Tie</Link></li>
                <li><Link href="/shop?occasion=Daytime" className="hover:text-champagne transition-colors">Daytime &amp; Resort</Link></li>
                <li><Link href="/shop?occasion=Office" className="hover:text-champagne transition-colors">Boardroom &amp; Work</Link></li>
                <li><Link href="/shop?occasion=Festive" className="hover:text-champagne transition-colors">Festive &amp; Wedding</Link></li>
                <li><Link href="/collections/oud-collection" className="hover:text-champagne transition-colors">Oud Reserve</Link></li>
              </ul>
            </div>

            {/* Others */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                The House
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ivory/80">
                <li><Link href="/about" className="hover:text-champagne transition-colors">About Luxeauric</Link></li>
                <li><Link href="/blog" className="hover:text-champagne transition-colors">Olfactory Journal</Link></li>
                <li><Link href="/track-order" className="hover:text-champagne transition-colors">Track Your Order</Link></li>
                <li><Link href="/account" className="hover:text-champagne transition-colors">My Account</Link></li>
                <li><Link href="/contact" className="hover:text-champagne transition-colors">Contact Concierge</Link></li>
              </ul>
            </div>

            {/* Help & Policies */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                Help &amp; Policies
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ivory/80">
                <li><Link href="/faq" className="hover:text-champagne transition-colors">FAQ</Link></li>
                <li><Link href="/shipping-policy" className="hover:text-champagne transition-colors">Shipping Policy</Link></li>
                <li><Link href="/return-policy" className="hover:text-champagne transition-colors">Return &amp; Refund</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-champagne transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-champagne transition-colors">Terms &amp; Conditions</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-8">
            <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-ivory/85">
              <span className="inline-flex items-center gap-1 rounded-full border border-champagne/30 px-3 py-1">
                <ShieldCheck className="h-3 w-3 text-champagne" /> Razorpay Secured
              </span>
              <span className="rounded-full border border-ivory/20 px-3 py-1">UPI</span>
              <span className="rounded-full border border-ivory/20 px-3 py-1">Visa</span>
              <span className="rounded-full border border-ivory/20 px-3 py-1">Mastercard</span>
              <span className="rounded-full border border-ivory/20 px-3 py-1">NetBanking</span>
              <span className="rounded-full border border-ivory/20 px-3 py-1">Cash on Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ivory Copyright Strip */}
      <div className="border-t border-plum-royal/15 bg-ivory py-4 text-center text-xs text-charcoal/75">
        © {new Date().getFullYear()} LUXEAURIC Atelier Pvt. Ltd. All Rights Reserved.
      </div>
    </footer>
  );
}
