"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Star,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  Check,
  ChevronRight,
  ZoomIn,
  Box,
  ImageIcon,
} from "lucide-react";
import type { ProductDTO } from "@/types/store";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductCard } from "@/components/product/ProductCard";
import { formatINR, getDiscountPercent, parseProductImages } from "@/lib/pricing";
import { PerfumeViewerCanvas } from "@/components/3d/PerfumeViewerCanvas";
import { getFragrance3DTheme } from "@/components/3d/fragrance3DThemes";

const RECENTLY_VIEWED_KEY = "luxeauric_recently_viewed";

export function ProductDetailClient({
  product,
  relatedProducts,
  frequentlyBoughtTogether,
}: {
  product: ProductDTO;
  relatedProducts: ProductDTO[];
  frequentlyBoughtTogether: ProductDTO[];
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, user, showToast } = useStore();

  const images = parseProductImages(product.images);
  const theme3D = getFragrance3DTheme(product.fragranceFamily);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [viewerMode, setViewerMode] = useState<"gallery" | "3d">("3d");
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50, active: false });

  const defaultVariant =
    product.variants.find((v) => v.sizeMl === 50) || product.variants[0];
  const [selectedSize, setSelectedSize] = useState<number>(
    defaultVariant?.sizeMl ?? 50
  );
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const [reviews, setReviews] = useState(product.reviews || []);
  const [reviewForm, setReviewForm] = useState({
    customerName: user?.name || "",
    rating: 5,
    title: "",
    comment: "",
  });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  const [recentlyViewed, setRecentlyViewed] = useState<ProductDTO[]>([]);
  const [openAccordion, setOpenAccordion] = useState<string>("notes");

  const activeVariant =
    product.variants.find((v) => v.sizeMl === selectedSize) || defaultVariant;
  const price = activeVariant?.price ?? product.price;
  const salePrice = activeVariant?.salePrice ?? product.salePrice;
  const stock = activeVariant?.stock ?? product.stockQuantity;
  const discount = getDiscountPercent(price, salePrice);
  const wishlisted = isWishlisted(product.id);

  // Persist & read Recently Viewed Products
  useEffect(() => {
    try {
      const raw = localStorage.getItem(RECENTLY_VIEWED_KEY);
      const list: ProductDTO[] = raw ? JSON.parse(raw) : [];
      setRecentlyViewed(list.filter((p) => p.id !== product.id).slice(0, 4));
      const updated = [
        product,
        ...list.filter((p) => p.id !== product.id),
      ].slice(0, 6);
      localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota
    }
  }, [product]);

  const handleAddToCart = async (buyNow = false) => {
    setAdding(true);
    const ok = await addToCart({
      productId: product.id,
      variantId: activeVariant?.id,
      sizeMl: selectedSize,
      quantity,
      openDrawer: !buyNow,
    });
    setAdding(false);
    if (ok && buyNow) {
      router.push("/checkout");
    }
  };

  const handleBundleAdd = async () => {
    await addToCart({
      productId: product.id,
      variantId: activeVariant?.id,
      sizeMl: selectedSize,
      quantity: 1,
      openDrawer: false,
    });
    for (const item of frequentlyBoughtTogether.slice(0, 2)) {
      const v = item.variants?.find((x) => x.sizeMl === 50) || item.variants?.[0];
      await addToCart({
        productId: item.id,
        variantId: v?.id,
        sizeMl: v?.sizeMl ?? 50,
        quantity: 1,
        openDrawer: true,
      });
    }
    showToast("Signature pairing added to your bag");
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitting(true);
    try {
      const res = await fetch(`/api/products/${product.slug}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: user?.name || reviewForm.customerName,
          rating: reviewForm.rating,
          title: reviewForm.title,
          comment: reviewForm.comment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Failed to post review", "error");
      } else {
        setReviews((prev) => [data.review, ...prev]);
        setReviewForm({ customerName: user?.name || "", rating: 5, title: "", comment: "" });
        showToast("Thank you for sharing your review");
      }
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div className="pb-24">
      {/* Breadcrumb */}
      <div className="border-b border-[#210D1D]/10 bg-[#EFE6D4]/40">
        <nav
          aria-label="Breadcrumb"
          className="luxury-container flex items-center gap-2 py-3.5 text-[11px] uppercase tracking-[0.16em] text-charcoal/60"
        >
          <Link href="/" className="hover:text-champagne">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/shop" className="hover:text-champagne">Shop</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href={`/shop?family=${product.fragranceFamily}`} className="hover:text-champagne">
            {product.fragranceFamily}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="truncate text-charcoal">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <div className="luxury-container pt-10 lg:pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Gallery + Interactive 3D Flacon Viewer */}
          <div className="lg:col-span-6">
            <div className="flex flex-col-reverse gap-4 sm:flex-row">
              {/* Thumbnails + 3D Stage Selector */}
              <div className="flex gap-3 sm:w-20 sm:flex-col">
                <button
                  type="button"
                  onClick={() => setViewerMode("3d")}
                  className={`flex aspect-square w-16 flex-col items-center justify-center gap-1 rounded-2xl border text-[10px] font-semibold uppercase tracking-[0.12em] transition-all sm:w-full ${
                    viewerMode === "3d"
                      ? "border-[#210D1D] bg-[#210D1D] text-[#EDE1C9] ring-1 ring-[#210D1D]"
                      : "border-[#210D1D]/20 bg-[#EFE6D4]/50 text-[#210D1D] hover:border-[#210D1D]"
                  }`}
                >
                  <Box className="h-4 w-4" />
                  <span>3D View</span>
                </button>
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setActiveImageIdx(i);
                      setViewerMode("gallery");
                    }}
                    className={`relative aspect-square w-16 overflow-hidden rounded-2xl border transition-all sm:w-full ${
                      viewerMode === "gallery" && activeImageIdx === i
                        ? "border-[#210D1D] ring-1 ring-[#210D1D]"
                        : "border-[#210D1D]/15 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Primary Stage: Interactive 3D Flacon OR Zoomable Photography */}
              <div
                className={`relative aspect-square flex-1 overflow-hidden rounded-3xl border border-[#210D1D]/15 ${
                  viewerMode === "3d" ? "bg-[#210D1D]" : "cursor-zoom-in bg-[#EFE6D4]/50"
                }`}
                onMouseMove={(e) => {
                  if (viewerMode !== "gallery") return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  setZoomOrigin({ x, y, active: true });
                }}
                onMouseLeave={() => setZoomOrigin((prev) => ({ ...prev, active: false }))}
              >
                {viewerMode === "3d" ? (
                  <div
                    className="h-full w-full"
                    style={{ background: theme3D.bgGradient }}
                  >
                    <PerfumeViewerCanvas
                      labelTitle={product.name}
                      labelSubtitle={`${selectedSize}ML · ${product.concentration}`}
                      liquidColor={theme3D.liquidColor}
                      attenuationColor={theme3D.attenuationColor}
                      rimLightColor={theme3D.rimLightColor}
                      particleColor={theme3D.particleColor}
                      bottleScale={
                        selectedSize <= 30
                          ? 0.9
                          : selectedSize >= 100
                          ? 1.12
                          : selectedSize >= 75
                          ? 1.05
                          : 0.98
                      }
                      interactiveOrbit
                      showParticles
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#EDE1C9]/25 bg-[#210D1D]/80 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#EDE1C9] backdrop-blur-md">
                      <Box className="h-3 w-3" /> Drag to Rotate · Scroll to Zoom
                    </span>
                  </div>
                ) : (
                  <>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={images[activeImageIdx]}
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={images[activeImageIdx]}
                          alt={`${product.name} — ${product.subtitle || product.fragranceFamily}`}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-cover transition-transform duration-300"
                          style={{
                            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                            transform: zoomOrigin.active ? "scale(1.65)" : "scale(1)",
                          }}
                        />
                      </motion.div>
                    </AnimatePresence>
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-charcoal backdrop-blur-xs">
                      <ZoomIn className="h-3 w-3" /> Hover to Zoom
                    </span>
                  </>
                )}

                {/* Quick Mode Switch Pill */}
                <div className="absolute left-3 top-3 z-10 inline-flex rounded-full border border-[#210D1D]/20 bg-[#F7F2E5]/90 p-1 shadow-sm backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => setViewerMode("3d")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      viewerMode === "3d"
                        ? "bg-[#210D1D] text-[#EDE1C9]"
                        : "text-[#210D1D]"
                    }`}
                  >
                    <Box className="h-3 w-3" /> 3D Flacon
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewerMode("gallery")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      viewerMode === "gallery"
                        ? "bg-[#210D1D] text-[#EDE1C9]"
                        : "text-[#210D1D]"
                    }`}
                  >
                    <ImageIcon className="h-3 w-3" /> Photos
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Purchase Controls & Olfactory Dossier */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-[#210D1D]/15 bg-[#EFE6D4]/25 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.22em] text-plum-mauve">
                <span>
                  {product.fragranceFamily} · {product.concentration}
                </span>
                <span className="text-charcoal/60">SKU: {activeVariant?.sku || product.sku}</span>
              </div>

              <h1 className="mt-2 font-serif-display text-3xl text-charcoal sm:text-4xl">
                {product.name}
              </h1>
              {product.subtitle && (
                <p className="mt-1 font-serif-editorial text-xl italic text-charcoal/75">
                  {product.subtitle}
                </p>
              )}

              {/* Rating */}
              <div className="mt-4 flex items-center gap-3">
                <div className="flex items-center gap-0.5 text-plum-mauve">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < Math.round(product.rating) ? "fill-plum-royal text-plum-royal" : "text-charcoal/20"
                      }`}
                    />
                  ))}
                </div>
                <a href="#reviews" className="text-xs text-charcoal/70 hover:text-champagne">
                  {product.rating.toFixed(1)} ·{" "}
                  {(() => {
                    const count = reviews.length || product.reviewCount;
                    return `${count} ${count === 1 ? "Review" : "Reviews"}`;
                  })()}
                </a>
              </div>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-3.5">
                <span className="text-2xl font-semibold text-charcoal sm:text-3xl">
                  {formatINR(salePrice)}
                </span>
                {price > salePrice && (
                  <>
                    <span className="text-base text-charcoal/40 line-through">
                      {formatINR(price)}
                    </span>
                    <span className="bg-champagne/20 px-2.5 py-0.5 text-xs font-medium text-charcoal">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1 text-[11px] text-charcoal/55">
                Inclusive of all taxes · Extra 5% off via UPI at checkout
              </p>

              {/* Short Description */}
              <p className="mt-5 text-sm leading-relaxed text-charcoal/80">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="mt-7">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                    Select Bottle Size
                  </span>
                  <span className="text-xs text-charcoal/60">
                    {stock > 0 ? `${stock} bottles in atelier vault` : "Out of Stock"}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-4 gap-2.5">
                  {product.variants.map((v) => {
                    const active = v.sizeMl === selectedSize;
                    return (
                      <motion.button
                        key={v.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setSelectedSize(v.sizeMl)}
                        className={`relative flex flex-col items-center overflow-hidden rounded-2xl border py-3 transition-colors ${
                          active
                            ? "border-[#210D1D] text-[#F7F2E5]"
                            : "border-[#210D1D]/20 bg-[#F7F2E5] text-[#210D1D] hover:border-[#210D1D]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="pdpSizeHighlight"
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            className="absolute inset-0 bg-[#210D1D]"
                          />
                        )}
                        <span className="relative z-10 text-xs font-semibold">{v.sizeMl}ml</span>
                        <span
                          className={`relative z-10 mt-0.5 text-[10px] ${
                            active ? "text-champagne" : "text-charcoal/55"
                          }`}
                        >
                          {formatINR(v.salePrice)}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Action Buttons */}
              <div className="mt-7 space-y-3">
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center rounded-full border border-charcoal/25 bg-white px-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3.5 py-3 text-charcoal/70 hover:text-charcoal"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                      className="px-3.5 py-3 text-charcoal/70 hover:text-charcoal"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={adding || stock <= 0}
                    onClick={() => handleAddToCart(false)}
                    className="btn-luxury-primary flex-1"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {stock <= 0 ? "Sold Out" : adding ? "Adding..." : "Add to Bag"}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Save to wishlist"
                    className="flex w-12 items-center justify-center rounded-full border border-charcoal/25 bg-white text-charcoal hover:border-charcoal"
                  >
                    <Heart
                      className="h-4.5 w-4.5"
                      fill={wishlisted ? "#EDE1C9" : "none"}
                      color={wishlisted ? "#481B35" : "currentColor"}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={adding || stock <= 0}
                  onClick={() => handleAddToCart(true)}
                  className="btn-luxury-outline w-full"
                >
                  Buy Now — Express Checkout
                </button>
              </div>

              {/* Service Guarantees */}
              <div className="mt-7 grid grid-cols-3 gap-3 border-y border-charcoal/10 py-4 text-[11px] text-charcoal/75">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 shrink-0 text-champagne" />
                  <span>Free Shipping ₹1,999+</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-champagne" />
                  <span>COD &amp; Razorpay</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4 shrink-0 text-champagne" />
                  <span>14-Day Sealed Return</span>
                </div>
              </div>

              {/* Accordions: Notes, Details, Ingredients, Shipping */}
              <div className="mt-6 divide-y divide-charcoal/10 border-b border-charcoal/10">
                {[
                  {
                    id: "notes",
                    title: "Olfactory Pyramid & Fragrance Profile",
                    content: (
                      <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                        <div>
                          <p className="font-semibold uppercase tracking-[0.14em] text-plum-royal">Top Notes</p>
                          <p className="mt-1 text-charcoal/80">{product.topNotes}</p>
                        </div>
                        <div>
                          <p className="font-semibold uppercase tracking-[0.14em] text-plum-royal">Heart Notes</p>
                          <p className="mt-1 text-charcoal/80">{product.heartNotes}</p>
                        </div>
                        <div>
                          <p className="font-semibold uppercase tracking-[0.14em] text-plum-royal">Base Notes</p>
                          <p className="mt-1 text-charcoal/80">{product.baseNotes}</p>
                        </div>
                        <div>
                          <p className="font-semibold uppercase tracking-[0.14em] text-plum-royal">Performance</p>
                          <p className="mt-1 text-charcoal/80">
                            {product.longevity} · {product.sillage} · {product.occasion}
                          </p>
                        </div>
                      </div>
                    ),
                  },
                  {
                    id: "ingredients",
                    title: "Ingredients & Craftsmanship",
                    content: (
                      <p className="text-xs leading-relaxed text-charcoal/75">
                        {product.ingredients} Formulated without parabens, phthalates, or artificial colorants. IFRA 51st Amendment compliant.
                      </p>
                    ),
                  },
                  {
                    id: "shipping",
                    title: "Shipping & Return Policy",
                    content: (
                      <p className="text-xs leading-relaxed text-charcoal/75">
                        Dispatched within 24 hours in climate-protected luxury packaging. Complimentary delivery on orders above ₹1,999. Unopened, cellophane-sealed flacons may be returned within 14 days of delivery.
                      </p>
                    ),
                  },
                ].map((acc) => {
                  const open = openAccordion === acc.id;
                  return (
                    <div key={acc.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(open ? "" : acc.id)}
                        className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.16em] text-charcoal"
                      >
                        <span>{acc.title}</span>
                        <span>{open ? "−" : "+"}</span>
                      </button>
                      {open && <div className="mt-3">{acc.content}</div>}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Frequently Bought Together */}
        {frequentlyBoughtTogether.length > 0 && (
          <section className="mt-20 border border-charcoal/10 bg-white p-6 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-champagne">
                  Curated Layering Ritual
                </p>
                <h2 className="mt-1 font-serif-display text-2xl">
                  Frequently Bought Together
                </h2>
              </div>
              <button
                type="button"
                onClick={handleBundleAdd}
                className="btn-luxury-primary"
              >
                <Check className="h-3.5 w-3.5" /> Add Trio to Bag
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {[product, ...frequentlyBoughtTogether.slice(0, 2)].map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${item.slug}`}
                  className="flex items-center gap-4 border border-charcoal/10 bg-ivory/40 p-4 hover:border-champagne"
                >
                  <div className="relative h-20 w-16 shrink-0 bg-beige">
                    <Image
                      src={parseProductImages(item.images)[0]}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-champagne">
                      {item.fragranceFamily}
                    </p>
                    <p className="font-serif-display text-base text-charcoal">{item.name}</p>
                    <p className="mt-1 text-xs font-semibold text-charcoal">
                      {formatINR(item.salePrice)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Customer Reviews */}
        <section id="reviews" className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-plum-mauve">
              Client Impressions
            </p>
            <h2 className="mt-2 font-serif-display text-3xl">
              Customer Reviews
            </h2>
            <p className="mt-2 text-sm text-charcoal/70">
              {(() => {
                const count = reviews.length || product.reviewCount;
                return `Average rating ${product.rating.toFixed(1)} out of 5 based on ${count} ${count === 1 ? "collector" : "collectors"}.`;
              })()}
            </p>

            {/* Write a Review Form */}
            <form
              onSubmit={handleReviewSubmit}
              className="mt-6 space-y-4 border border-charcoal/10 bg-white p-6"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em]">
                Leave Your Impression
              </h3>
              {!user && (
                <input
                  type="text"
                  required
                  value={reviewForm.customerName}
                  onChange={(e) =>
                    setReviewForm((f) => ({ ...f, customerName: e.target.value }))
                  }
                  placeholder="Your Name"
                  className="w-full border border-charcoal/20 px-3.5 py-2.5 text-xs focus:border-charcoal focus:outline-none"
                />
              )}
              <div className="flex items-center gap-2">
                <span className="text-xs text-charcoal/70">Rating:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewForm((f) => ({ ...f, rating: star }))}
                  >
                    <Star
                      className={`h-4 w-4 ${
                        star <= reviewForm.rating
                          ? "fill-champagne text-plum-mauve"
                          : "text-charcoal/25"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                value={reviewForm.title}
                onChange={(e) => setReviewForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="Review headline"
                className="w-full border border-charcoal/20 px-3.5 py-2.5 text-xs focus:border-charcoal focus:outline-none"
              />
              <textarea
                rows={3}
                required
                value={reviewForm.comment}
                onChange={(e) =>
                  setReviewForm((f) => ({ ...f, comment: e.target.value }))
                }
                placeholder="Describe longevity, projection, and notes..."
                className="w-full border border-charcoal/20 px-3.5 py-2.5 text-xs focus:border-charcoal focus:outline-none"
              />
              <button
                type="submit"
                disabled={reviewSubmitting}
                className="btn-luxury-primary w-full py-2.5"
              >
                {reviewSubmitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {reviews.length === 0 ? (
              <div className="border border-charcoal/10 bg-white p-8 text-center text-sm text-charcoal/60">
                Be the first to pen an olfactory review for {product.name}.
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="border border-charcoal/10 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-plum-mauve">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-champagne text-plum-mauve" />
                      ))}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-charcoal/50">
                      {rev.verifiedPurchase ? "Verified Collector" : "Guest Review"}
                    </span>
                  </div>
                  <h4 className="mt-3 font-serif-display text-lg text-charcoal">
                    {rev.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                    {rev.comment}
                  </p>
                  <p className="mt-3 text-xs font-medium text-charcoal/60">
                    — {rev.customerName}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="font-serif-display text-2xl sm:text-3xl">
              You May Also Adore
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed Products */}
        {recentlyViewed.length > 0 && (
          <section className="mt-20">
            <h2 className="font-serif-display text-2xl sm:text-3xl">
              Recently Viewed Creations
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recentlyViewed.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Add to Cart */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-charcoal/15 bg-ivory/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div>
          <p className="font-serif-display text-sm text-charcoal">{product.name}</p>
          <p className="text-xs font-semibold text-charcoal">
            {selectedSize}ml · {formatINR(salePrice)}
          </p>
        </div>
        <button
          type="button"
          disabled={adding || stock <= 0}
          onClick={() => handleAddToCart(false)}
          className="btn-luxury-primary px-5 py-2.5"
        >
          {stock <= 0 ? "Sold Out" : adding ? "Adding..." : "Add to Bag"}
        </button>
      </div>
    </div>
  );
}
