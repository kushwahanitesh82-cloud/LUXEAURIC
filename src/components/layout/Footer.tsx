"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { LuxeauricLogo } from "@/components/brand/LuxeauricLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#210D1D]/10 bg-[#F7F2E5] text-[#210D1D]">
      {/* Upper Centered Logo + Editorial Description + 3-Column Links */}
      <div className="luxury-container pt-14 pb-8 lg:pt-16">
        <div className="mx-auto max-w-md text-center">
          <Link href="/" className="inline-block">
            <LuxeauricLogo variant="dark" size="lg" layout="stacked" />
          </Link>
          <p className="mt-4 text-xs leading-relaxed text-[#210D1D]/70 sm:text-sm">
            Crafted with precision and passion, Luxeauric Atelier creates slow-macerated Extraits de Parfum designed to inspire quiet poise, depth, and unforgettable memories.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 text-center sm:grid-cols-3 sm:text-left">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#210D1D]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#210D1D]/75">
              <li><Link href="/" className="hover:text-[#481B35]">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#481B35]">About Us</Link></li>
              <li><Link href="/shop" className="hover:text-[#481B35]">Collections</Link></li>
              <li><Link href="/shop?bestSeller=true" className="hover:text-[#481B35]">Best Sellers</Link></li>
              <li><Link href="/contact" className="hover:text-[#481B35]">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#210D1D]">
              Utility Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#210D1D]/75">
              <li><Link href="/faq" className="hover:text-[#481B35]">FAQ</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-[#481B35]">Shipping Policy</Link></li>
              <li><Link href="/return-policy" className="hover:text-[#481B35]">Return Policy</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#481B35]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#481B35]">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#210D1D]">
              Location
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#210D1D]/75">
              <li>Luxeauric Fragrance House</li>
              <li>14 Kala Ghoda, Fort, Mumbai 400001</li>
              <li>
                <a href="mailto:concierge@luxeauric.com" className="hover:text-[#481B35]">
                  concierge@luxeauric.com
                </a>
              </li>
              <li>
                <Link href="/track-order" className="underline underline-offset-4 hover:text-[#481B35]">
                  Track Your Order →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Seamless Velvety Burgundy Horizon & Centered Signature Bottle Panorama */}
      <div className="relative h-56 w-full overflow-hidden sm:h-64 lg:h-72">
        <Image
          src="/images/footer-horizon-flacon.jpg"
          alt="Luxeauric Atelier Oud Impérial resting on velvet horizon"
          fill
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-x-0 bottom-3 flex flex-col items-center justify-between gap-2 px-6 text-[10px] uppercase tracking-[0.18em] text-[#EDE1C9]/80 sm:flex-row">
          <p>© {new Date().getFullYear()} LUXEAURIC ATELIER. ALL RIGHTS RESERVED.</p>
          <p>RAZORPAY SECURED · UPI · CARDS · CASH ON DELIVERY</p>
        </div>
      </div>
    </footer>
  );
}
