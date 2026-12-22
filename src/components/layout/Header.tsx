"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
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
  const pathname = usePathname();
  const isHomeHero = pathname === "/";
  const { user, cartCount, wishlistIds, setCartOpen } = useStore();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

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

  const isTransparent = isHomeHero && !scrolled && !megaMenuOpen;

  return (
    <header className={isHomeHero ? "fixed left-0 right-0 top-0 z-50 w-full" : "sticky top-0 z-50 w-full"}>
      {/* Continuous Atelier Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: progressScaleX }}
        className="bg-luxe-gradient pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2.5px] origin-left"
      />
      {/* Main Luxury Navigation (Transparent Over 3D Hero -> Frosted Ivory on Scroll) */}
      <div
        className={`border-b transition-all duration-300 ${
          isTransparent
            ? "border-[#EDE1C9]/15 bg-[#210D1D]/25 text-[#F7F2E5] backdrop-blur-xs"
            : scrolled
            ? "border-[#210D1D]/15 bg-[#F7F2E5]/95 text-[#210D1D] shadow-sm backdrop-blur-md"
            : "border-[#210D1D]/10 bg-[#F7F2E5] text-[#210D1D]"
        }`}
        onMouseLeave={() => setMegaMenuOpen(false)}
      >
        <div className="luxury-container flex min-h-[88px] items-center justify-between gap-4 py-2">
          {/* LEFT: Mobile Menu Toggle + Editorial Nav Links */}
          <div className="flex flex-1 items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen(true)}
              className={`flex items-center gap-1.5 lg:hidden ${
                isTransparent ? "text-[#F7F2E5]" : "text-[#210D1D]"
              }`}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </motion.button>

            <motion.nav
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`hidden items-center gap-4 text-[11px] font-medium uppercase tracking-[0.16em] lg:flex xl:gap-5 ${
                isTransparent ? "text-[#F7F2E5]" : "text-[#210D1D]"
              }`}
            >
              <Link
                href="/"
                className={`group relative shrink-0 whitespace-nowrap py-1 transition-colors ${
                  isTransparent ? "hover:text-[#EDE1C9]" : "hover:text-[#89546F]"
                }`}
              >
                <span>Home</span>
                <span className={`absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full ${isTransparent ? "bg-[#EDE1C9]" : "bg-[#481B35]"}`} />
              </Link>

              <Link
                href="/about"
                className={`group relative shrink-0 whitespace-nowrap py-1 transition-colors ${
                  isTransparent ? "hover:text-[#EDE1C9]" : "hover:text-[#89546F]"
                }`}
              >
                <span>About</span>
                <span className={`absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full ${isTransparent ? "bg-[#EDE1C9]" : "bg-[#481B35]"}`} />
              </Link>

              <button
                type="button"
                aria-expanded={megaMenuOpen}
                onMouseEnter={() => setMegaMenuOpen(true)}
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className={`group relative flex shrink-0 items-center gap-1 uppercase whitespace-nowrap py-1 transition-colors ${
                  isTransparent ? "hover:text-[#EDE1C9]" : "hover:text-[#89546F]"
                }`}
              >
                <span>Collections</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    megaMenuOpen ? "rotate-180" : ""
                  }`}
                />
                <span className={`absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full ${isTransparent ? "bg-[#EDE1C9]" : "bg-[#481B35]"}`} />
              </button>

              <Link
                href="/shop"
                className={`group relative shrink-0 whitespace-nowrap py-1 transition-colors ${
                  isTransparent ? "hover:text-[#EDE1C9]" : "hover:text-[#89546F]"
                }`}
              >
                <span>Shop</span>
                <span className={`absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full ${isTransparent ? "bg-[#EDE1C9]" : "bg-[#481B35]"}`} />
              </Link>

              <Link
                href="/contact"
                className={`group relative shrink-0 whitespace-nowrap py-1 transition-colors ${
                  isTransparent ? "hover:text-[#EDE1C9]" : "hover:text-[#89546F]"
                }`}
              >
                <span>Contact</span>
                <span className={`absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full ${isTransparent ? "bg-[#EDE1C9]" : "bg-[#481B35]"}`} />
              </Link>
            </motion.nav>
          </div>

          {/* CENTER: Stacked Monogram Crest Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex shrink-0 justify-center"
          >
            <Link href="/" className="group inline-flex items-center">
              <LuxeauricLogo variant={isTransparent ? "light" : "dark"} size="sm" layout="stacked" />
            </Link>
          </motion.div>

          {/* RIGHT: Pill Search Input + Utility Icons + Plum Pill Cart Button */}
          <div className="flex flex-1 items-center justify-end gap-2.5 sm:gap-3">
            <motion.form
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              onSubmit={handleSearchSubmit}
              className={`hidden items-center gap-2 rounded-full border px-4 py-2 shadow-xs transition-all duration-300 xl:flex ${
                isTransparent
                  ? "border-[#EDE1C9]/30 bg-[#210D1D]/55 text-[#F7F2E5] focus-within:border-[#EDE1C9]"
                  : "border-[#210D1D]/15 bg-white text-[#210D1D] focus-within:border-[#481B35] focus-within:shadow-md"
              }`}
            >
              <Search
                className={`h-3.5 w-3.5 ${isTransparent ? "text-[#EDE1C9]/75" : "text-[#210D1D]/55"}`}
                strokeWidth={1.6}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fragrance"
                className={`w-36 bg-transparent text-xs transition-all duration-300 focus:w-44 focus:outline-none ${
                  isTransparent
                    ? "text-[#F7F2E5] placeholder:text-[#EDE1C9]/65"
                    : "text-[#210D1D] placeholder:text-[#210D1D]/45"
                }`}
              />
            </motion.form>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setSearchOpen((prev) => !prev)}
              className={`xl:hidden ${isTransparent ? "text-[#F7F2E5]" : "text-[#210D1D]"}`}
              aria-label="Search fragrances"
            >
              <Search className="h-4.5 w-4.5" strokeWidth={1.6} />
            </motion.button>

            <motion.div whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.93 }}>
              <Link
                href={user?.role === "ADMIN" ? "/admin" : "/account"}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  isTransparent
                    ? "border-[#EDE1C9]/35 bg-[#210D1D]/55 text-[#F7F2E5] hover:border-[#EDE1C9]"
                    : "border-[#210D1D]/15 bg-white text-[#210D1D] hover:border-[#210D1D]"
                }`}
                aria-label="Customer account"
                title={user ? `${user.name} (${user.role})` : "Sign In / Register"}
              >
                <User className="h-4 w-4" strokeWidth={1.6} />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.93 }} className="hidden sm:block">
              <Link
                href="/wishlist"
                className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  isTransparent
                    ? "border-[#EDE1C9]/35 bg-[#210D1D]/55 text-[#F7F2E5] hover:border-[#EDE1C9]"
                    : "border-[#210D1D]/15 bg-white text-[#210D1D] hover:border-[#210D1D]"
                }`}
                aria-label="Wishlist"
              >
                <Heart className="h-4 w-4" strokeWidth={1.6} />
                <AnimatePresence>
                  {wishlistIds.length > 0 && (
                    <motion.span
                      key={wishlistIds.length}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 450, damping: 20 }}
                      className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EDE1C9] px-1 text-[9px] font-bold text-[#210D1D]"
                    >
                      {wishlistIds.length}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCartOpen(true)}
              className="bg-luxe-gradient inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.08em] text-[#F7F2E5] shadow-sm transition-shadow hover:shadow-md"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Cart</span>
              <motion.span
                key={cartCount}
                initial={{ scale: 1.35 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 18 }}
                className="inline-block"
              >
                {cartCount}
              </motion.span>
            </motion.button>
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
              className="absolute left-0 right-0 top-full z-[60] hidden rounded-b-3xl border-b border-[#210D1D]/15 bg-[#F7F2E5] shadow-xl lg:block"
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
                        className="group flex items-center gap-3 rounded-2xl p-1.5 transition-colors hover:bg-[#EFE6D4]"
                      >
                        <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-xl bg-beige">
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
                        className="group flex items-center gap-3 rounded-2xl p-1.5 transition-colors hover:bg-[#EFE6D4]"
                      >
                        <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-xl bg-beige">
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
                  className="rounded-full bg-plum-deep px-6 py-2 text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-plum-royal"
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
