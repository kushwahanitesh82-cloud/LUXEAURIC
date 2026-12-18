"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { LuxeauricLogo } from "@/components/brand/LuxeauricLogo";

export function Footer() {
  return (
    <footer className="bg-[#210D1D] text-[#F7F2E5]">
      <div className="luxury-container py-14 lg:py-16">
        {/* Top Row: Monogram Crest · Clean Navigation · Social Links */}
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <Link href="/" className="shrink-0">
            <LuxeauricLogo variant="light" size="md" layout="stacked" />
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#EDE1C9]/85"
          >
            <Link href="/shop" className="transition-colors hover:text-[#F7F2E5]">
              Shop
            </Link>
            <Link
              href="/collections/oud-collection"
              className="transition-colors hover:text-[#F7F2E5]"
            >
              Collections
            </Link>
            <Link href="/about" className="transition-colors hover:text-[#F7F2E5]">
              About
            </Link>
            <Link href="/blog" className="transition-colors hover:text-[#F7F2E5]">
              Journal
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[#F7F2E5]">
              Contact
            </Link>
            <Link href="/track-order" className="transition-colors hover:text-[#F7F2E5]">
              Track Order
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Luxeauric Atelier Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EDE1C9]/30 text-[#EDE1C9] transition-colors hover:border-[#EDE1C9] hover:bg-[#EDE1C9] hover:text-[#210D1D]"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Luxeauric Atelier YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EDE1C9]/30 text-[#EDE1C9] transition-colors hover:border-[#EDE1C9] hover:bg-[#EDE1C9] hover:text-[#210D1D]"
            >
              <Youtube className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Luxeauric Atelier Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EDE1C9]/30 text-[#EDE1C9] transition-colors hover:border-[#EDE1C9] hover:bg-[#EDE1C9] hover:text-[#210D1D]"
            >
              <Facebook className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </div>
        </div>

        {/* Contact & Policy Quick Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F2E5]/10 pt-8 text-[11px] text-[#EDE1C9]/70">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#EDE1C9]" /> 14 Kala Ghoda, Fort, Mumbai 400001
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#EDE1C9]" /> +91 22 4890 1920
            </span>
            <a
              href="mailto:concierge@luxeauric.com"
              className="inline-flex items-center gap-1.5 hover:text-[#F7F2E5]"
            >
              <Mail className="h-3.5 w-3.5 text-[#EDE1C9]" /> concierge@luxeauric.com
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 uppercase tracking-[0.14em]">
            <Link href="/shipping-policy" className="hover:text-[#F7F2E5]">
              Shipping
            </Link>
            <Link href="/return-policy" className="hover:text-[#F7F2E5]">
              Returns
            </Link>
            <Link href="/faq" className="hover:text-[#F7F2E5]">
              FAQ
            </Link>
            <span>UPI · Cards · COD</span>
          </div>
        </div>

        {/* Copyright Bottom Legal Strip */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-[#F7F2E5]/10 pt-6 text-[10px] uppercase tracking-[0.18em] text-[#EDE1C9]/60 sm:flex-row">
          <p>© {new Date().getFullYear()} LUXEAURIC ATELIER. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#F7F2E5]">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-[#F7F2E5]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
