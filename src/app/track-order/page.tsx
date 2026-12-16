"use client";

import React, { useState } from "react";
import { Package, Truck, CheckCircle2, Search } from "lucide-react";
import { formatINR } from "@/lib/pricing";

const STAGES = ["PLACED", "CONFIRMED", "PACKED", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED"];

interface TrackResult {
  orderNumber: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  totalAmount: number;
  trackingNumber?: string | null;
  courierName?: string | null;
  createdAt: string;
  items: { id: string; productName: string; sizeMl: number; quantity: number }[];
}

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<TrackResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const params = new URLSearchParams({ orderNumber: orderNumber.trim() });
      if (email.trim()) params.set("email", email.trim());
      const res = await fetch(`/api/orders/track?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Order not found");
      } else {
        setResult(data.order);
      }
    } finally {
      setLoading(false);
    }
  };

  const currentStageIdx = result ? STAGES.indexOf(result.orderStatus) : -1;

  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container max-w-2xl">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
            Atelier Dispatch
          </p>
          <h1 className="mt-2 font-serif-display text-4xl">Track Your Order</h1>
          <p className="mt-3 text-sm text-charcoal/70">
            Enter your Luxeauric Atelier order number (e.g. <code>LA-2026-1089</code>) to view live fulfillment progress.
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="mt-10 border border-charcoal/10 bg-white p-7 space-y-4"
        >
          <input
            type="text"
            required
            placeholder="Order Number (e.g. LA-2026-1089)"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="w-full border border-charcoal/20 px-4 py-3 text-sm uppercase focus:border-charcoal focus:outline-none"
          />
          <input
            type="email"
            placeholder="Billing Email (Optional for verification)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-charcoal/20 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="btn-luxury-primary w-full"
          >
            <Search className="h-3.5 w-3.5" />
            {loading ? "Locating Shipment..." : "Track Order"}
          </button>
        </form>

        {error && (
          <div className="mt-6 border border-red-300 bg-red-50 p-4 text-center text-xs text-red-800">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8 border border-charcoal/10 bg-white p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-champagne">
                  {result.orderNumber}
                </p>
                <h2 className="mt-1 font-serif-display text-2xl">{result.orderStatus}</h2>
              </div>
              <div className="text-right text-xs">
                <p className="font-semibold">{formatINR(result.totalAmount)}</p>
                <p className="text-charcoal/60">
                  {result.courierName || "BlueDart Express"} ·{" "}
                  {result.trackingNumber || "Preparing AWB"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-6">
              {STAGES.map((stage, idx) => {
                const done = currentStageIdx >= idx;
                return (
                  <div
                    key={stage}
                    className={`border p-2.5 text-center text-[10px] uppercase tracking-[0.1em] ${
                      done
                        ? "border-champagne bg-beige/40 font-semibold text-charcoal"
                        : "border-charcoal/10 text-charcoal/40"
                    }`}
                  >
                    {idx === 5 ? (
                      <CheckCircle2 className="mx-auto mb-1 h-3.5 w-3.5 text-champagne" />
                    ) : idx >= 3 ? (
                      <Truck className="mx-auto mb-1 h-3.5 w-3.5" />
                    ) : (
                      <Package className="mx-auto mb-1 h-3.5 w-3.5" />
                    )}
                    {stage.replace(/_/g, " ")}
                  </div>
                );
              })}
            </div>

            <div className="border-t border-charcoal/10 pt-4 text-xs">
              <p className="font-semibold uppercase tracking-[0.14em] text-charcoal/60">
                Items in Parcel
              </p>
              <ul className="mt-2 space-y-1">
                {result.items.map((item) => (
                  <li key={item.id}>
                    {item.productName} ({item.sizeMl}ml) × {item.quantity}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
