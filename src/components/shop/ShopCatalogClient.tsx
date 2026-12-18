"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X, Search, ChevronDown } from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { ProductCard } from "@/components/product/ProductCard";

const GENDERS = [
  { value: "ALL", label: "All Genders" },
  { value: "MEN", label: "Perfumes for Him" },
  { value: "WOMEN", label: "Perfumes for Her" },
  { value: "UNISEX", label: "Unisex Extraits" },
  { value: "GIFT_SET", label: "Luxury Gift Sets" },
];

const FAMILIES = [
  "ALL",
  "OUD",
  "WOODY",
  "FLORAL",
  "CITRUS",
  "FRESH",
  "ORIENTAL",
  "GOURMAND",
];

const SIZES = ["", "30", "50", "75", "100"];

const OCCASIONS = [
  { value: "", label: "All Occasions" },
  { value: "Evening", label: "Evening & Black Tie" },
  { value: "Daytime", label: "Daytime & Resort" },
  { value: "Office", label: "Office & Boardroom" },
  { value: "Signature", label: "Everyday Signature" },
  { value: "Festive", label: "Festive & Wedding" },
  { value: "Gift", label: "Luxury Gifting" },
];

const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: 0 },
  { label: "Under ₹3,200", min: 0, max: 3200 },
  { label: "₹3,200 – ₹4,200", min: 3200, max: 4200 },
  { label: "₹4,200 & Above", min: 4200, max: 50000 },
];

interface ShopCatalogClientProps {
  title: string;
  subtitle: string;
  lockedCollection?: string;
}

export function ShopCatalogClient({
  title,
  subtitle,
  lockedCollection,
}: ShopCatalogClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [gender, setGender] = useState(searchParams.get("gender") || "ALL");
  const [family, setFamily] = useState(searchParams.get("family") || "ALL");
  const [size, setSize] = useState(searchParams.get("size") || "");
  const [occasion, setOccasion] = useState(searchParams.get("occasion") || "");
  const [minPrice, setMinPrice] = useState(Number(searchParams.get("minPrice") || 0));
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get("maxPrice") || 0));
  const [sort, setSort] = useState(searchParams.get("sort") || "popular");
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [category] = useState(searchParams.get("category") || "");
  const [bestSeller] = useState(searchParams.get("bestSeller") || "");

  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query params when navigated from header links
  useEffect(() => {
    setGender(searchParams.get("gender") || "ALL");
    setFamily(searchParams.get("family") || "ALL");
    setSort(searchParams.get("sort") || "popular");
    setQ(searchParams.get("q") || "");
    setPage(1);
  }, [searchParams]);

  const fetchProducts = useCallback(
    async (targetPage: number, append: boolean) => {
      setLoading(true);
      const params = new URLSearchParams();
      if (gender !== "ALL") params.set("gender", gender);
      if (family !== "ALL") params.set("family", family);
      if (lockedCollection) params.set("collection", lockedCollection);
      if (category) params.set("category", category);
      if (bestSeller === "true") params.set("bestSeller", "true");
      if (size) params.set("size", size);
      if (occasion) params.set("occasion", occasion);
      if (minPrice > 0) params.set("minPrice", String(minPrice));
      if (maxPrice > 0) params.set("maxPrice", String(maxPrice));
      if (q.trim()) params.set("q", q.trim());
      params.set("sort", sort);
      params.set("page", String(targetPage));
      params.set("limit", "12");

      try {
        const res = await fetch(`/api/products?${params.toString()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const data = await res.json();
          setProducts((prev) =>
            append ? [...prev, ...data.products] : data.products
          );
          setTotal(data.pagination.total);
          setTotalPages(data.pagination.totalPages);
        }
      } finally {
        setLoading(false);
      }
    },
    [
      gender,
      family,
      lockedCollection,
      category,
      bestSeller,
      size,
      occasion,
      minPrice,
      maxPrice,
      q,
      sort,
    ]
  );

  useEffect(() => {
    fetchProducts(1, false);
  }, [fetchProducts]);

  const clearAllFilters = () => {
    setGender("ALL");
    setFamily("ALL");
    setSize("");
    setOccasion("");
    setMinPrice(0);
    setMaxPrice(0);
    setQ("");
    setSort("popular");
    if (!lockedCollection) router.push("/shop");
  };

  const FilterPanel = () => (
    <div className="space-y-7 text-xs">
      {/* Search inside catalog */}
      <div>
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum-royal">
          Search Archive
        </p>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-charcoal/40" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Name, note, accord..."
            className="w-full rounded-full border border-[#210D1D]/20 bg-[#F7F2E5] py-2.5 pl-9 pr-4 text-xs focus:border-[#210D1D] focus:outline-none"
          />
        </div>
      </div>

      {/* Gender */}
      <div>
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum-royal">
          Category / Gender
        </p>
        <div className="space-y-1.5">
          {GENDERS.map((g) => (
            <button
              key={g.value}
              type="button"
              onClick={() => setGender(g.value)}
              className={`block w-full py-1.5 text-left transition-colors ${
                gender === g.value
                  ? "font-semibold text-charcoal underline underline-offset-4"
                  : "text-charcoal/70 hover:text-charcoal"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Fragrance Family */}
      <div>
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum-royal">
          Fragrance Family
        </p>
        <div className="flex flex-wrap gap-1.5">
          {FAMILIES.map((fam) => (
            <button
              key={fam}
              type="button"
              onClick={() => setFamily(fam)}
              className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                family === fam
                  ? "border-[#210D1D] bg-[#210D1D] text-[#F7F2E5]"
                  : "border-[#210D1D]/20 bg-[#F7F2E5] text-[#210D1D] hover:border-[#210D1D]"
              }`}
            >
              {fam === "ALL" ? "All" : fam}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum-royal">
          Price Tier
        </p>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => {
            const active = minPrice === range.min && maxPrice === range.max;
            return (
              <button
                key={range.label}
                type="button"
                onClick={() => {
                  setMinPrice(range.min);
                  setMaxPrice(range.max);
                }}
                className={`block w-full py-1.5 text-left transition-colors ${
                  active
                    ? "font-semibold text-charcoal underline underline-offset-4"
                    : "text-charcoal/70 hover:text-charcoal"
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Volume Size */}
      <div>
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum-royal">
          Bottle Volume
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s || "all"}
              type="button"
              onClick={() => setSize(s)}
              className={`rounded-full border py-1.5 text-[10px] uppercase tracking-[0.12em] ${
                size === s
                  ? "border-[#210D1D] bg-[#210D1D] text-[#F7F2E5]"
                  : "border-[#210D1D]/20 bg-[#F7F2E5] text-[#210D1D] hover:border-[#210D1D]"
              }`}
            >
              {s ? `${s}ml` : "All"}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum-royal">
          Occasion
        </p>
        <select
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          className="w-full rounded-full border border-[#210D1D]/20 bg-[#F7F2E5] px-4 py-2 text-xs text-[#210D1D] focus:border-[#210D1D] focus:outline-none"
        >
          {OCCASIONS.map((occ) => (
            <option key={occ.value} value={occ.value}>
              {occ.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="w-full rounded-full border border-[#210D1D]/25 py-2.5 text-[10px] uppercase tracking-[0.18em] text-[#210D1D] transition-colors hover:bg-[#210D1D] hover:text-[#F7F2E5]"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="bg-transparent">
      {/* Page Banner */}
      <div className="border-b border-[#210D1D]/10 bg-[#210D1D] py-16 text-center text-[#F7F2E5]">
        <div className="luxury-container">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#EDE1C9]/80">
            LUXEAURIC ATELIER CATALOGUE
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-normal italic tracking-[0.04em] sm:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#F7F2E5]/75">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="luxury-container py-12 lg:py-16">
        {/* Toolbar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-full border border-[#210D1D]/15 bg-[#EFE6D4]/40 px-6 py-3.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#210D1D]/25 bg-[#F7F2E5] px-4 py-2 text-xs uppercase tracking-[0.16em] lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </button>
            <p className="text-xs text-[#210D1D]/70">
              Showing <strong>{products.length}</strong> of <strong>{total}</strong> fragrances
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="text-[11px] uppercase tracking-[0.16em] text-[#210D1D]/65">
              Sort By:
            </label>
            <div className="relative">
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none rounded-full border border-[#210D1D]/20 bg-[#F7F2E5] py-2 pl-4 pr-9 text-xs uppercase tracking-[0.12em] text-[#210D1D] focus:border-[#210D1D] focus:outline-none"
              >
                <option value="popular">Popularity</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#210D1D]/60" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="sticky top-32 rounded-3xl border border-[#210D1D]/15 bg-[#EFE6D4]/30 p-6"
            >
              <FilterPanel />
            </motion.div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {loading && products.length === 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[4/5] animate-pulse rounded-t-[999px] rounded-b-[28px] bg-[#EFE6D4]/60" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl border border-[#210D1D]/15 bg-[#EFE6D4]/30 px-6 py-16 text-center"
              >
                <p className="font-serif-display text-2xl text-charcoal">
                  No fragrances match these criteria
                </p>
                <p className="mt-2 text-sm text-charcoal/65">
                  Try widening your olfactory family or price filter.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="btn-luxury-primary mt-6"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {products.map((product, idx) => (
                    <ProductCard key={product.id} product={product} index={idx} />
                  ))}
                </div>

                {page < totalPages && (
                  <div className="mt-12 text-center">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      disabled={loading}
                      onClick={() => {
                        const next = page + 1;
                        setPage(next);
                        fetchProducts(next, true);
                      }}
                      className="btn-luxury-outline"
                    >
                      {loading ? "Loading..." : `Load More Fragrances (${total - products.length} remaining)`}
                    </motion.button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] overflow-y-auto bg-ivory p-6 shadow-2xl lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between border-b border-charcoal/10 pb-4">
                <h2 className="font-serif-display text-lg">Refine Fragrances</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterPanel />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
