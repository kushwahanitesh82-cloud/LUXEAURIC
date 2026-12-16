"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, Tag, ArrowRight, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import {
  calculateShipping,
  formatINR,
  parseProductImages,
} from "@/lib/pricing";

export default function CartPage() {
  const {
    cartItems,
    cartSubtotal,
    updateCartQuantity,
    removeCartItem,
    showToast,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    description: string;
    discountAmount: number;
  } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);

  const discount = appliedCoupon?.discountAmount ?? 0;
  const afterDiscount = Math.max(0, cartSubtotal - discount);
  const shipping = calculateShipping(afterDiscount);
  const finalTotal = afterDiscount + shipping;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponInput, subtotal: cartSubtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Invalid privilege code", "error");
        setAppliedCoupon(null);
      } else {
        setAppliedCoupon(data);
        showToast(`Code ${data.code} applied`);
      }
    } finally {
      setCouponLoading(false);
    }
  };

  return (
    <div className="bg-ivory py-14 lg:py-20">
      <div className="luxury-container">
        <div className="border-b border-charcoal/10 pb-6">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
            Maison Aurelia
          </p>
          <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl">
            Your Shopping Bag
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="mt-12 border border-charcoal/10 bg-white px-6 py-20 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-charcoal/25" strokeWidth={1.2} />
            <h2 className="mt-4 font-serif-display text-2xl">Your bag is currently empty</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/65">
              Discover our Extraits de Parfum, Oud reserves, and bespoke discovery coffrets.
            </p>
            <Link href="/shop" className="btn-luxury-primary mt-7">
              Explore Fragrances
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Items List */}
            <div className="space-y-4 lg:col-span-8">
              {cartItems.map((item) => {
                const img = parseProductImages(item.product.images)[0];
                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 border border-charcoal/10 bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="relative h-28 w-24 shrink-0 bg-beige"
                    >
                      <Image
                        src={img}
                        alt={item.product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-champagne">
                          {item.product.fragranceFamily} · {item.sizeMl}ml
                        </p>
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="mt-1 block font-serif-display text-lg text-charcoal hover:text-champagne"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1 text-xs text-charcoal/60">
                          Unit Price: {formatINR(item.unitPrice)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-6 sm:justify-end">
                        <div className="flex items-center border border-charcoal/20">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="px-3 py-1.5 text-charcoal/70 hover:text-charcoal"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-8 text-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                            className="px-3 py-1.5 text-charcoal/70 hover:text-charcoal disabled:opacity-30"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="min-w-20 text-right text-sm font-semibold">
                          {formatINR(item.lineTotal)}
                        </p>

                        <button
                          type="button"
                          onClick={() => removeCartItem(item.id)}
                          aria-label="Remove item"
                          className="text-charcoal/40 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4">
              <div className="border border-charcoal/10 bg-white p-6 sm:p-7">
                <h2 className="font-serif-display text-xl">Order Summary</h2>

                {/* Coupon Form */}
                <form onSubmit={handleApplyCoupon} className="mt-5">
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/70">
                    Privilege / Coupon Code
                  </label>
                  <div className="mt-2 flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-charcoal/40" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="e.g. AURELIA10"
                        className="w-full border border-charcoal/20 py-2.5 pl-9 pr-3 text-xs uppercase focus:border-charcoal focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={couponLoading}
                      className="bg-charcoal px-4 text-[10px] uppercase tracking-[0.16em] text-ivory hover:bg-champagne hover:text-charcoal transition-colors"
                    >
                      {couponLoading ? "..." : "Apply"}
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] text-charcoal/55">
                    Try <code>AURELIA10</code> (10% off ₹1,500+) or <code>WELCOME500</code> (₹500 off ₹2,999+)
                  </p>
                </form>

                <div className="mt-6 space-y-3 border-t border-charcoal/10 pt-5 text-xs">
                  <div className="flex justify-between text-charcoal/75">
                    <span>Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-champagne">
                      <span>Code ({appliedCoupon.code})</span>
                      <span>−{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-charcoal/75">
                    <span>Insured Express Shipping</span>
                    <span>{shipping === 0 ? "Complimentary" : formatINR(shipping)}</span>
                  </div>
                  <div className="flex justify-between border-t border-charcoal/10 pt-3 text-base font-semibold text-charcoal">
                    <span>Total Payable</span>
                    <span>{formatINR(finalTotal)}</span>
                  </div>
                </div>

                <Link
                  href={
                    appliedCoupon
                      ? `/checkout?coupon=${encodeURIComponent(appliedCoupon.code)}`
                      : "/checkout"
                  }
                  className="btn-luxury-primary mt-6 w-full"
                >
                  Proceed to Checkout <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
