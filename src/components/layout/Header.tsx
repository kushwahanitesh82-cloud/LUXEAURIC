"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { LuxeauricLogo } from "@/components/brand/LuxeauricLogo";
import { AnnouncementMarquee } from "@/components/layout/AnnouncementMarquee";

const MEGA_MENU_CATEGORIES = [
  { name: "Perfumes for Him", href: "/shop?gender=MEN", image: "/images/cat-him.jpg", desc: "Smoked woods & noble spice" },
  { name: "Perfumes for Her", href: "/shop?gender=WOMEN", image: "/images/cat-her.jpg", desc: "Grasse florals & warm amber" },
  { name: "Unisex Fragrances", href: "/shop?gender=UNISEX", image: "/images/cat-unisex.jpg", desc: "Genderless skin extraits" },
  { name: "Luxury Gift Sets", href: "/shop?gender=GIFT_SET", image: "/images/cat-gift.jpg", desc: "Linen coffrets & trios" },
];

const MEGA_MENU_COLLECTIONS = [
  { name: "Signature Collection", href: "/collections/signature-collection", image: "/images/bottle-woody.jpg" },
  { name: "Oud Collection", href: "/collections/oud-collection", image: "/images/bottle-oud.jpg" },
  { name: "Floral Collection", href: "/collections/floral-collection", image: "/images/bottle-floral.jpg" },
  { name: "Fresh Collection", href: "/collections/fresh-collection", image: "/images/bottle-fresh.jpg" },
  { name: "Premium Collection", href: "/collections/premium-collection", image: "/images/bottle-oriental.jpg" },
];

export function Header() {
  const router = useRouter();
  const { user, cartCount, wishlistIds, setCartOpen } = useStore();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Continuous Marquee Announcement Bar */}
      <AnnouncementMarquee />

      {/* Main Navigation */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-plum-royal/15 bg-ivory/95 shadow-sm backdrop-blur-md"
            : "border-plum-royal/10 bg-ivory"
        }`}
        onMouseLeave={() => setMegaMenuOpen(false)}
      >
        <div className="luxury-container flex h-20 items-center justify-between py-3 lg:h-22">
          {/* LEFT: Mobile Menu Button + Desktop Shop & What's New */}
          <div className="flex items-center gap-3 xl:gap-5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex items-center gap-1.5 text-charcoal lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>

            <nav className="hidden items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal lg:flex xl:gap-5">
              <button
                type="button"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className="flex items-center gap-1 uppercase transition-colors hover:text-plum-mauve"
              >
                <span>Shop</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <Link
                href="/shop?sort=newest"
                className="relative inline-flex shrink-0 whitespace-nowrap items-center rounded-full bg-champagne px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-plum-deep transition-transform hover:scale-105"
              >
                <span>What&apos;s New</span>
                <span className="absolute -right-2 -top-2 rounded-full bg-plum-deep px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-champagne">
                  NEW
                </span>
              </Link>

              <Link href="/about" className="hidden transition-colors hover:text-plum-mauve xl:inline">
                Story
              </Link>
            </nav>
          </div>

          {/* CENTER: Brand Logo */}
          <div className="flex shrink-0 justify-center">
            <Link href="/" className="group inline-flex items-center">
              <LuxeauricLogo variant="dark" size="md" />
            </Link>
          </div>

          {/* RIGHT: Promo Pills + Utility Icons */}
          <div className="flex shrink-0 items-center justify-end gap-3.5 sm:gap-4">
            <div className="hidden items-center gap-3 lg:flex">
              <Link
                href="/collections/oud-collection"
                className="shrink-0 whitespace-nowrap rounded-full bg-luxe-gradient px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-champagne transition-transform hover:scale-105"
              >
                Oud Reserve
              </Link>
              <Link
                href="/shop?gender=GIFT_SET"
                className="hidden shrink-0 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:text-plum-mauve xl:inline"
              >
                Gift Sets
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="text-charcoal transition-colors hover:text-plum-mauve"
              aria-label="Search fragrances"
            >
              <Search className="h-4.5 w-4.5" strokeWidth={1.6} />
            </button>

            <Link
              href={user?.role === "ADMIN" ? "/admin" : "/account"}
              className="relative flex items-center gap-1.5 text-charcoal transition-colors hover:text-plum-mauve"
              aria-label="Customer account"
              title={user ? `${user.name} (${user.role})` : "Sign In / Register"}
            >
              <User className="h-4.5 w-4.5" strokeWidth={1.6} />
            </Link>

            <Link
              href="/wishlist"
              className="relative hidden text-charcoal transition-colors hover:text-plum-mauve sm:inline-flex"
              aria-label="Wishlist"
            >
              <Heart className="h-4.5 w-4.5" strokeWidth={1.6} />
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 text-[9px] font-bold text-plum-deep">
                {wishlistIds.length}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative text-charcoal transition-colors hover:text-plum-mauve"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="h-4.5 w-4.5" strokeWidth={1.6} />
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-plum-deep px-1 text-[9px] font-bold text-ivory">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {megaMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 hidden border-b border-charcoal/15 bg-ivory/98 shadow-xl backdrop-blur-md lg:block"
            >
              <div className="luxury-container grid grid-cols-12 gap-8 py-8">
                {/* Categories Column */}
                <div className="col-span-5 border-r border-charcoal/10 pr-6">
                  <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-plum-royal">
                    Shop by Category
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {MEGA_MENU_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.name}
                        href={cat.href}
                        onClick={() => setMegaMenuOpen(false)}
                        className="group flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-beige/70"
                      >
                        <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-beige">
                          <Image
                            src={cat.image}
                            alt={cat.name}
                            fill
                            sizes="48px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-charcoal group-hover:text-plum-royal">
                            {cat.name}
                          </p>
                          <p className="text-[11px] text-charcoal/60">{cat.desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Collections Column */}
                <div className="col-span-5 border-r border-charcoal/10 pr-6">
                  <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-plum-royal">
                    Signature Houses &amp; Collections
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {MEGA_MENU_COLLECTIONS.map((col) => (
                      <Link
                        key={col.name}
                        href={col.href}
                        onClick={() => setMegaMenuOpen(false)}
                        className="group flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-beige/70"
                      >
                        <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-beige">
                          <Image
                            src={col.image}
                            alt={col.name}
                            fill
                            sizes="40px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <span className="text-xs font-semibold text-charcoal group-hover:text-plum-royal">
                          {col.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Olfactory Notes Quick Jump */}
                <div className="col-span-2 flex flex-col justify-between">
                  <div>
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-plum-royal">
                      Olfactory Notes
                    </p>
                    <ul className="space-y-2 text-xs text-charcoal/80">
                      {["OUD", "WOODY", "FLORAL", "CITRUS", "FRESH", "ORIENTAL", "GOURMAND"].map(
                        (fam) => (
                          <li key={fam}>
                            <Link
                              href={`/shop?family=${fam}`}
                              onClick={() => setMegaMenuOpen(false)}
                              className="transition-colors hover:text-plum-royal"
                            >
                              {fam.charAt(0) + fam.slice(1).toLowerCase()}
                            </Link>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                  <Link
                    href="/shop?bestSeller=true"
                    onClick={() => setMegaMenuOpen(false)}
                    className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-royal hover:underline"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Best Sellers
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search Bar Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-charcoal/10 bg-white"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="luxury-container flex items-center gap-4 py-4"
              >
                <Search className="h-4 w-4 text-charcoal/50" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search fragrances by name, note (oud, rose, saffron, cedar) or mood..."
                  className="flex-1 bg-transparent text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-plum-deep px-5 py-2 text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-plum-royal"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="text-charcoal/60 hover:text-charcoal"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85vw] flex-col bg-ivory p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-charcoal/10 pb-4">
                <LuxeauricLogo variant="dark" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 flex-1 space-y-4 overflow-y-auto text-xs uppercase tracking-[0.18em]">
                {[
                  { label: "Home", href: "/" },
                  { label: "What's New", href: "/shop?sort=newest" },
                  { label: "Shop All Fragrances", href: "/shop" },
                  { label: "Perfumes for Him", href: "/shop?gender=MEN" },
                  { label: "Perfumes for Her", href: "/shop?gender=WOMEN" },
                  { label: "Unisex Fragrances", href: "/shop?gender=UNISEX" },
                  { label: "Gift Set for Occasion", href: "/shop?gender=GIFT_SET" },
                  { label: "Oud Reserve Collection", href: "/collections/oud-collection" },
                  { label: "Wishlist", href: "/wishlist" },
                  { label: "About Luxeauric Atelier", href: "/about" },
                  { label: "Journal & Stories", href: "/blog" },
                  { label: "Track Your Order", href: "/track-order" },
                  { label: "Contact Concierge", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block border-b border-charcoal/5 pb-3 text-charcoal hover:text-plum-royal"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="border-t border-charcoal/10 pt-4 text-xs">
                <div className="flex items-center gap-2 text-charcoal/70">
                  <ShieldCheck className="h-4 w-4 text-plum-royal" />
                  <span>{user ? `Signed in as ${user.name}` : "Complimentary Gift Wrapping"}</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <Link
                    href={user?.role === "ADMIN" ? "/admin" : "/account"}
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-luxury-primary flex-1 py-2.5 text-center"
                  >
                    {user ? (user.role === "ADMIN" ? "Admin Panel" : "My Account") : "Sign In"}
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
