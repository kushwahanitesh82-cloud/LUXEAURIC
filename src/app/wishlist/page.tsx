"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import type { ProductDTO } from "@/types/store";
import { ProductCard } from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { user, wishlistIds } = useStore();
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        if (user) {
          const res = await fetch("/api/wishlist", { cache: "no-store" });
          if (res.ok) {
            const data = await res.json();
            setProducts(data.items || []);
            return;
          }
        }
        if (wishlistIds.length === 0) {
          setProducts([]);
          return;
        }
        const res = await fetch("/api/products?limit=100", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setProducts(
            (data.products || []).filter((p: ProductDTO) => wishlistIds.includes(p.id))
          );
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user, wishlistIds]);

  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container">
        <div className="border-b border-charcoal/10 pb-6">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
            Personal Curation
          </p>
          <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl">
            Your Saved Wishlist
          </h1>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-charcoal/60">
            Loading your saved creations...
          </div>
        ) : products.length === 0 ? (
          <div className="mt-12 border border-charcoal/10 bg-white px-6 py-20 text-center">
            <Heart className="mx-auto h-10 w-10 text-charcoal/25" strokeWidth={1.2} />
            <h2 className="mt-4 font-serif-display text-2xl">
              Your wishlist is awaiting its first signature
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/65">
              Tap the heart icon on any fragrance to curate your personal collection.
            </p>
            <Link href="/shop" className="btn-luxury-primary mt-7">
              Explore Fragrances
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
