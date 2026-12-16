"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import {
  formatINR,
  FREE_SHIPPING_THRESHOLD,
  parseProductImages,
} from "@/lib/pricing";

export function CartDrawer() {
  const {
    cartItems,
    cartSubtotal,
    cartShipping,
    cartTotal,
    isCartOpen,
    setCartOpen,
    updateCartQuantity,
    removeCartItem,
  } = useStore();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-ivory shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4.5 w-4.5 text-champagne" strokeWidth={1.5} />
                <h2 className="font-serif-display text-lg tracking-[0.08em] text-charcoal">
                  Your Fragrance Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="p-1 text-charcoal/60 hover:text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="border-b border-charcoal/10 bg-beige/40 px-6 py-3.5">
              <div className="flex items-center gap-2 text-xs text-charcoal/80">
                <Truck className="h-4 w-4 shrink-0 text-champagne" />
                {remainingForFreeShipping === 0 ? (
                  <span>You have unlocked <strong>Complimentary Express Shipping</strong>.</span>
                ) : (
                  <span>
                    Add <strong>{formatINR(remainingForFreeShipping)}</strong> more for complimentary express shipping.
                  </span>
                )}
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden bg-charcoal/10">
                <div
                  className="h-full bg-champagne transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-charcoal/25" strokeWidth={1} />
                  <p className="mt-4 font-serif-display text-xl text-charcoal">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-charcoal/60">
                    Explore our small-batch Extraits de Parfum and bespoke discovery coffrets.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCartOpen(false)}
                    className="btn-luxury-primary mt-6"
                  >
                    Explore Fragrances
                  </Link>
                </div>
              ) : (
                <ul className="space-y-5">
                  {cartItems.map((item) => {
                    const img = parseProductImages(item.product.images)[0];
                    return (
                      <li
                        key={item.id}
                        className="flex gap-4 border-b border-charcoal/10 pb-5"
                      >
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="relative h-24 w-20 shrink-0 overflow-hidden bg-beige"
                        >
                          <Image
                            src={img}
                            alt={item.product.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/product/${item.product.slug}`}
                                onClick={() => setCartOpen(false)}
                                className="font-serif-display text-sm text-charcoal hover:text-champagne"
                              >
                                {item.product.name}
                              </Link>
                              <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-charcoal/55">
                                {item.sizeMl}ml · {item.product.fragranceFamily}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeCartItem(item.id)}
                              aria-label={`Remove ${item.product.name}`}
                              className="text-charcoal/40 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center border border-charcoal/20 bg-white">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                className="px-2.5 py-1 text-charcoal/70 hover:text-charcoal"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-7 text-center text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                disabled={item.quantity >= item.stock}
                                className="px-2.5 py-1 text-charcoal/70 hover:text-charcoal disabled:opacity-30"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-medium text-charcoal">
                              {formatINR(item.lineTotal)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {cartItems.length > 0 && (
              <div className="border-t border-charcoal/10 bg-white px-6 py-5">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-charcoal/70">
                    <span>Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-charcoal/70">
                    <span>Shipping</span>
                    <span>{cartShipping === 0 ? "Complimentary" : formatINR(cartShipping)}</span>
                  </div>
                  <div className="flex justify-between border-t border-charcoal/10 pt-2.5 text-sm font-semibold text-charcoal">
                    <span>Estimated Total</span>
                    <span>{formatINR(cartTotal)}</span>
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-plum-royal">
                  Extra 5% instant UPI privilege applied at checkout.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <Link
                    href="/cart"
                    onClick={() => setCartOpen(false)}
                    className="btn-luxury-outline py-3 text-center"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="btn-luxury-primary py-3 text-center"
                  >
                    Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
