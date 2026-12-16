"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  Smartphone,
  CreditCard,
  Landmark,
  Banknote,
  Lock,
  Tag,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import {
  calculateShipping,
  calculateUpiDiscount,
  formatINR,
  parseProductImages,
} from "@/lib/pricing";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (resp: unknown) => void) => void;
    };
  }
}

interface AddressForm {
  fullName: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

const EMPTY_ADDRESS: AddressForm = {
  fullName: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
};

function CheckoutFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, cartItems, cartSubtotal, refreshCart, showToast } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState<AddressForm>(EMPTY_ADDRESS);
  const [sameBilling, setSameBilling] = useState(true);
  const [billingAddress, setBillingAddress] = useState<AddressForm>(EMPTY_ADDRESS);
  const [notes, setNotes] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<
    "RAZORPAY_UPI" | "RAZORPAY_CARD" | "RAZORPAY_NETBANKING" | "COD"
  >("RAZORPAY_UPI");

  const [couponCode, setCouponCode] = useState(searchParams.get("coupon") || "");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Pre-fill user info & default saved address
  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name);
      setCustomerEmail((prev) => prev || user.email);
      setCustomerPhone((prev) => prev || user.phone || "");
      fetch("/api/account/addresses")
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          const def = data?.addresses?.[0];
          if (def) {
            setShippingAddress((prev) =>
              prev.line1
                ? prev
                : {
                    fullName: def.fullName,
                    phone: def.phone,
                    line1: def.line1,
                    line2: def.line2 || "",
                    city: def.city,
                    state: def.state,
                    postalCode: def.postalCode,
                    country: def.country || "India",
                  }
            );
          }
        })
        .catch(() => {});
    }
  }, [user]);

  // Auto-validate coupon from query string
  useEffect(() => {
    const initialCoupon = searchParams.get("coupon");
    if (initialCoupon && cartSubtotal > 0 && !appliedCoupon) {
      fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: initialCoupon, subtotal: cartSubtotal }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.discountAmount) {
            setCouponDiscount(data.discountAmount);
            setAppliedCoupon(data.code);
          }
        })
        .catch(() => {});
    }
  }, [searchParams, cartSubtotal, appliedCoupon]);

  const afterCoupon = Math.max(0, cartSubtotal - couponDiscount);
  const upiDiscount = calculateUpiDiscount(afterCoupon, paymentMethod);
  const afterDiscounts = Math.max(0, afterCoupon - upiDiscount);
  const shipping = calculateShipping(afterDiscounts);
  const finalTotal = afterDiscounts + shipping;

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    const res = await fetch("/api/coupons/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: couponCode, subtotal: cartSubtotal }),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Invalid coupon", "error");
      setCouponDiscount(0);
      setAppliedCoupon(null);
    } else {
      setCouponDiscount(data.discountAmount);
      setAppliedCoupon(data.code);
      showToast(`Privilege code ${data.code} applied`);
    }
  };

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (cartItems.length === 0) {
      setErrorMessage("Your shopping bag is empty.");
      return;
    }

    setSubmitting(true);
    try {
      // 1. Create persisted order on backend
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          shippingAddress: {
            ...shippingAddress,
            fullName: shippingAddress.fullName || customerName,
            phone: shippingAddress.phone || customerPhone,
          },
          billingAddress: sameBilling
            ? {
                ...shippingAddress,
                fullName: shippingAddress.fullName || customerName,
                phone: shippingAddress.phone || customerPhone,
              }
            : billingAddress,
          paymentMethod,
          couponCode: appliedCoupon || undefined,
          notes: notes || undefined,
          items: cartItems.map((i) => ({
            productId: i.productId,
            sizeMl: i.sizeMl,
            quantity: i.quantity,
          })),
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setErrorMessage(orderData.error || "Could not create order.");
        setSubmitting(false);
        return;
      }

      const createdOrder = orderData.order;

      // 2. If Cash on Delivery, order is confirmed & cart cleared by backend
      if (paymentMethod === "COD") {
        await refreshCart();
        router.push(`/order-confirmation/${createdOrder.orderNumber}`);
        return;
      }

      // 3. Otherwise initiate real Razorpay Order via server API
      const rzpRes = await fetch("/api/payments/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: createdOrder.id }),
      });

      const rzpData = await rzpRes.json();
      if (!rzpRes.ok) {
        setErrorMessage(
          rzpData.error ||
            "Razorpay gateway could not be initialized. Please use Cash on Delivery or configure Razorpay keys."
        );
        setSubmitting(false);
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setErrorMessage("Failed to load Razorpay Checkout SDK.");
        setSubmitting(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: rzpData.keyId,
        amount: rzpData.amount,
        currency: rzpData.currency,
        name: "Luxeauric Atelier",
        description: `Order ${createdOrder.orderNumber}`,
        order_id: rzpData.razorpayOrderId,
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone,
        },
        theme: { color: "#EDE1C9" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/payments/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: createdOrder.id,
              ...response,
            }),
          });
          if (verifyRes.ok) {
            await refreshCart();
            router.push(`/order-confirmation/${createdOrder.orderNumber}`);
          } else {
            setErrorMessage("Payment signature verification failed. Please contact concierge.");
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
            setErrorMessage("Payment window closed before completion.");
          },
        },
      });
      rzp.open();
    } catch {
      setErrorMessage("Unexpected error during checkout. Please try again.");
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="luxury-container py-20 text-center">
        <h1 className="font-serif-display text-3xl">Your bag is empty</h1>
        <p className="mt-2 text-sm text-charcoal/65">
          Select a Luxeauric Atelier fragrance before proceeding to checkout.
        </p>
        <Link href="/shop" className="btn-luxury-primary mt-6">
          Browse Fragrances
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-ivory py-12 lg:py-16">
      <div className="luxury-container">
        <div className="mb-8 border-b border-charcoal/10 pb-5">
          <p className="text-[11px] uppercase tracking-[0.26em] text-plum-mauve">
            Secure Checkout
          </p>
          <h1 className="mt-1 font-serif-display text-3xl sm:text-4xl">
            Complete Your Order
          </h1>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT: Forms */}
          <div className="space-y-8 lg:col-span-7">
            {/* Contact */}
            <div className="border border-charcoal/10 bg-white p-6 sm:p-7">
              <h2 className="font-serif-display text-xl">1. Client Information</h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="border border-charcoal/10 bg-white p-6 sm:p-7">
              <h2 className="font-serif-display text-xl">2. Shipping Address</h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    Address Line 1 *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.line1}
                    onChange={(e) =>
                      setShippingAddress((s) => ({ ...s, line1: e.target.value }))
                    }
                    placeholder="House / Flat No., Building, Street"
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    Landmark / Apartment (Optional)
                  </label>
                  <input
                    type="text"
                    value={shippingAddress.line2}
                    onChange={(e) =>
                      setShippingAddress((s) => ({ ...s, line2: e.target.value }))
                    }
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.city}
                    onChange={(e) =>
                      setShippingAddress((s) => ({ ...s, city: e.target.value }))
                    }
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.state}
                    onChange={(e) =>
                      setShippingAddress((s) => ({ ...s, state: e.target.value }))
                    }
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.postalCode}
                    onChange={(e) =>
                      setShippingAddress((s) => ({ ...s, postalCode: e.target.value }))
                    }
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    Gift Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Complimentary handwritten card"
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
              </div>

              <label className="mt-5 flex items-center gap-2.5 text-xs text-charcoal/80">
                <input
                  type="checkbox"
                  checked={sameBilling}
                  onChange={(e) => setSameBilling(e.target.checked)}
                  className="accent-charcoal"
                />
                Billing address is the same as shipping address
              </label>

              {!sameBilling && (
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-charcoal/10 pt-5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Billing Full Name"
                    value={billingAddress.fullName}
                    onChange={(e) =>
                      setBillingAddress((b) => ({ ...b, fullName: e.target.value }))
                    }
                    className="border border-charcoal/20 px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Billing Phone"
                    value={billingAddress.phone}
                    onChange={(e) =>
                      setBillingAddress((b) => ({ ...b, phone: e.target.value }))
                    }
                    className="border border-charcoal/20 px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Billing Address Line 1"
                    value={billingAddress.line1}
                    onChange={(e) =>
                      setBillingAddress((b) => ({ ...b, line1: e.target.value }))
                    }
                    className="border border-charcoal/20 px-3.5 py-2.5 text-sm sm:col-span-2"
                  />
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={billingAddress.city}
                    onChange={(e) =>
                      setBillingAddress((b) => ({ ...b, city: e.target.value }))
                    }
                    className="border border-charcoal/20 px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="State & PIN"
                    value={billingAddress.postalCode}
                    onChange={(e) =>
                      setBillingAddress((b) => ({
                        ...b,
                        postalCode: e.target.value,
                        state: e.target.value,
                      }))
                    }
                    className="border border-charcoal/20 px-3.5 py-2.5 text-sm"
                  />
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="border border-charcoal/10 bg-white p-6 sm:p-7">
              <h2 className="font-serif-display text-xl">3. Payment Method</h2>
              <div className="mt-5 space-y-3">
                {[
                  {
                    id: "RAZORPAY_UPI" as const,
                    label: "UPI (Google Pay, PhonePe, Paytm, BHIM)",
                    sub: "Extra 5% Instant UPI Privilege via Razorpay",
                    icon: Smartphone,
                  },
                  {
                    id: "RAZORPAY_CARD" as const,
                    label: "Credit / Debit Card",
                    sub: "Visa, Mastercard, Amex, RuPay via Razorpay",
                    icon: CreditCard,
                  },
                  {
                    id: "RAZORPAY_NETBANKING" as const,
                    label: "Net Banking",
                    sub: "All major Indian banks via Razorpay",
                    icon: Landmark,
                  },
                  {
                    id: "COD" as const,
                    label: "Cash on Delivery (COD)",
                    sub: "Pay via cash or UPI upon doorstep delivery",
                    icon: Banknote,
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-start gap-4 border p-4 transition-colors ${
                        active
                          ? "border-charcoal bg-beige/40"
                          : "border-charcoal/15 hover:border-charcoal/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={active}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="mt-1 accent-charcoal"
                      />
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-champagne" />
                      <div>
                        <p className="text-sm font-medium text-charcoal">{opt.label}</p>
                        <p className="mt-0.5 text-xs text-charcoal/65">{opt.sub}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 border border-charcoal/10 bg-white p-6 sm:p-8">
              <h2 className="font-serif-display text-xl">Order Summary</h2>

              <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto border-b border-charcoal/10 pb-5">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-center gap-3.5">
                    <div className="relative h-16 w-14 shrink-0 bg-beige">
                      <Image
                        src={parseProductImages(item.product.images)[0]}
                        alt={item.product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-serif-display text-sm text-charcoal">
                        {item.product.name}
                      </p>
                      <p className="text-[11px] text-charcoal/60">
                        {item.sizeMl}ml × {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold">
                      {formatINR(item.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Coupon Input */}
              <div className="mt-5 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-charcoal/40" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Privilege code (LUXE10)"
                    className="w-full border border-charcoal/20 py-2 pl-9 pr-3 text-xs uppercase focus:border-charcoal focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="border border-charcoal px-4 text-[10px] uppercase tracking-[0.16em] hover:bg-charcoal hover:text-ivory transition-colors"
                >
                  Apply
                </button>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-charcoal/10 pt-5 text-xs">
                <div className="flex justify-between text-charcoal/75">
                  <span>Bag Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-plum-royal">
                    <span>Privilege ({appliedCoupon})</span>
                    <span>−{formatINR(couponDiscount)}</span>
                  </div>
                )}
                {upiDiscount > 0 && (
                  <div className="flex justify-between text-plum-royal">
                    <span>UPI 5% Instant Privilege</span>
                    <span>−{formatINR(upiDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-charcoal/75">
                  <span>Insured Shipping</span>
                  <span>{shipping === 0 ? "Complimentary" : formatINR(shipping)}</span>
                </div>
                <div className="flex justify-between border-t border-charcoal/10 pt-3 text-base font-semibold text-charcoal">
                  <span>Total Payable</span>
                  <span>{formatINR(finalTotal)}</span>
                </div>
              </div>

              {errorMessage && (
                <div className="mt-5 border border-red-300 bg-red-50 p-3.5 text-xs text-red-800">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-luxury-primary mt-6 w-full py-4"
              >
                <Lock className="h-3.5 w-3.5" />
                {submitting
                  ? "Processing..."
                  : paymentMethod === "COD"
                  ? `Place COD Order · ${formatINR(finalTotal)}`
                  : `Pay Securely · ${formatINR(finalTotal)}`}
              </button>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-charcoal/55">
                <ShieldCheck className="h-3.5 w-3.5 text-champagne" />
                256-bit SSL Encrypted Checkout · Authentic Luxeauric Atelier Dispatch
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="luxury-container py-20 text-center text-sm">Loading secure checkout...</div>}>
      <CheckoutFormContent />
    </Suspense>
  );
}
