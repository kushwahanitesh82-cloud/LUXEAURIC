import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Package, Truck, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatINR } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });

  if (!order) notFound();

  const shippingAddr = JSON.parse(order.shippingAddress) as {
    fullName: string;
    phone: string;
    line1: string;
    city: string;
    state: string;
    postalCode: string;
  };

  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container max-w-3xl">
        <div className="border border-charcoal/10 bg-white p-8 sm:p-12">
          <div className="text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-champagne" strokeWidth={1.3} />
            <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-champagne">
              Order Confirmed
            </p>
            <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl">
              Merci, {order.customerName}
            </h1>
            <p className="mt-3 text-sm text-charcoal/70">
              Your Luxeauric Atelier creation is being prepared at our atelier. Order reference{" "}
              <strong className="text-charcoal">{order.orderNumber}</strong>.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-y border-charcoal/10 py-6 text-xs sm:grid-cols-3">
            <div>
              <p className="uppercase tracking-[0.16em] text-charcoal/50">Order Status</p>
              <p className="mt-1 flex items-center gap-1.5 font-semibold text-charcoal">
                <Package className="h-3.5 w-3.5 text-champagne" /> {order.orderStatus}
              </p>
            </div>
            <div>
              <p className="uppercase tracking-[0.16em] text-charcoal/50">Payment</p>
              <p className="mt-1 font-semibold text-charcoal">
                {order.paymentMethod.replace("RAZORPAY_", "")} · {order.paymentStatus}
              </p>
            </div>
            <div>
              <p className="uppercase tracking-[0.16em] text-charcoal/50">Courier Dispatch</p>
              <p className="mt-1 flex items-center gap-1.5 font-semibold text-charcoal">
                <Truck className="h-3.5 w-3.5 text-champagne" /> {order.courierName || "BlueDart Express"}
              </p>
            </div>
          </div>

          {/* Items */}
          <div className="mt-8 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/70">
              Fragrance Selections
            </h2>
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b border-charcoal/10 pb-3 text-sm"
              >
                <div>
                  <p className="font-serif-display text-base">{item.productName}</p>
                  <p className="text-xs text-charcoal/60">
                    {item.sizeMl}ml · Qty {item.quantity} · SKU {item.sku}
                  </p>
                </div>
                <span className="font-medium">{formatINR(item.totalPrice)}</span>
              </div>
            ))}
          </div>

          {/* Totals & Address */}
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="text-xs leading-relaxed text-charcoal/75">
              <p className="mb-2 font-semibold uppercase tracking-[0.16em] text-charcoal">
                Delivery Destination
              </p>
              <p>{shippingAddr.fullName}</p>
              <p>{shippingAddr.line1}</p>
              <p>
                {shippingAddr.city}, {shippingAddr.state} — {shippingAddr.postalCode}
              </p>
              <p>Phone: {shippingAddr.phone}</p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-charcoal/70">
                <span>Subtotal</span>
                <span>{formatINR(order.subtotal)}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-champagne">
                  <span>Privilege Discount</span>
                  <span>−{formatINR(order.discountAmount)}</span>
                </div>
              )}
              {order.upiDiscount > 0 && (
                <div className="flex justify-between text-champagne">
                  <span>UPI 5% Privilege</span>
                  <span>−{formatINR(order.upiDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-charcoal/70">
                <span>Shipping</span>
                <span>
                  {order.shippingAmount === 0 ? "Complimentary" : formatINR(order.shippingAmount)}
                </span>
              </div>
              <div className="flex justify-between border-t border-charcoal/10 pt-2 text-base font-semibold text-charcoal">
                <span>Total</span>
                <span>{formatINR(order.totalAmount)}</span>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/track-order" className="btn-luxury-outline">
              Track Shipment
            </Link>
            <Link href="/shop" className="btn-luxury-primary">
              Continue Exploring <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
