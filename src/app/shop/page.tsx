import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Shop All Luxury Fragrances",
  description:
    "Explore Luxeauric Atelier's full archive of Extraits de Parfum — Oud, Woody, Floral, Citrus, Fresh, Oriental, and Luxury Gift Coffrets.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="luxury-container py-20 text-center text-sm">Loading fragrance archive...</div>}>
      <ShopCatalogClient
        title="The Fragrance Archive"
        subtitle="Small-batch Extraits de Parfum crafted with rare absolutes, slow maceration, and unmistakable longevity."
      />
    </Suspense>
  );
}
