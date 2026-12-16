"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { CartItemDTO, ProductDTO, UserDTO } from "@/types/store";

interface ToastState {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

interface StoreContextValue {
  user: UserDTO | null;
  authLoading: boolean;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
  cartItems: CartItemDTO[];
  cartSubtotal: number;
  cartShipping: number;
  cartTotal: number;
  cartCount: number;
  cartLoading: boolean;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  refreshCart: () => Promise<void>;
  addToCart: (params: {
    productId: string;
    variantId?: string;
    sizeMl?: number;
    quantity?: number;
    openDrawer?: boolean;
  }) => Promise<boolean>;
  updateCartQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeCartItem: (itemId: string) => Promise<void>;
  wishlistIds: string[];
  toggleWishlist: (productId: string) => Promise<void>;
  isWishlisted: (productId: string) => boolean;
  quickViewProduct: ProductDTO | null;
  openQuickView: (product: ProductDTO) => void;
  closeQuickView: () => void;
  showToast: (message: string, type?: "success" | "error" | "info") => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const GUEST_WISHLIST_KEY = "luxeauric_guest_wishlist";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserDTO | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [cartItems, setCartItems] = useState<CartItemDTO[]>([]);
  const [cartSubtotal, setCartSubtotal] = useState(0);
  const [cartShipping, setCartShipping] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [cartLoading, setCartLoading] = useState(false);
  const [isCartOpen, setCartOpen] = useState(false);

  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductDTO | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback(
    (message: string, type: "success" | "error" | "info" = "success") => {
      const id = Date.now();
      setToast({ id, message, type });
      setTimeout(() => {
        setToast((prev) => (prev?.id === id ? null : prev));
      }, 3400);
    },
    []
  );

  const applyCartPayload = (data: {
    items?: CartItemDTO[];
    subtotal?: number;
    shipping?: number;
    total?: number;
    itemCount?: number;
  }) => {
    setCartItems(data.items ?? []);
    setCartSubtotal(data.subtotal ?? 0);
    setCartShipping(data.shipping ?? 0);
    setCartTotal(data.total ?? 0);
    setCartCount(data.itemCount ?? 0);
  };

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        applyCartPayload(data);
      }
    } catch {
      // ignore network glitches on init
    }
  }, []);

  const refreshWishlist = useCallback(async (authenticated: boolean) => {
    if (authenticated) {
      try {
        const res = await fetch("/api/wishlist", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setWishlistIds((data.items || []).map((p: ProductDTO) => p.id));
          return;
        }
      } catch {
        // fallback below
      }
    }
    try {
      const raw = localStorage.getItem(GUEST_WISHLIST_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setWishlistIds(parsed);
      }
    } catch {
      setWishlistIds([]);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      setAuthLoading(true);
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user ?? null);
        await refreshWishlist(Boolean(data.user));
      }
    } catch {
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, [refreshWishlist]);

  useEffect(() => {
    refreshUser();
    refreshCart();
  }, [refreshUser, refreshCart]);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    await refreshCart();
    await refreshWishlist(false);
    showToast("Signed out of Luxeauric Atelier", "info");
  }, [refreshCart, refreshWishlist, showToast]);

  const addToCart = useCallback(
    async ({
      productId,
      variantId,
      sizeMl = 50,
      quantity = 1,
      openDrawer = true,
    }: {
      productId: string;
      variantId?: string;
      sizeMl?: number;
      quantity?: number;
      openDrawer?: boolean;
    }) => {
      try {
        setCartLoading(true);
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId, variantId, sizeMl, quantity }),
        });
        const data = await res.json();
        if (!res.ok) {
          showToast(data.error || "Could not add fragrance to bag", "error");
          return false;
        }
        applyCartPayload(data);
        if (openDrawer) {
          setCartOpen(true);
        } else {
          showToast("Added to your shopping bag");
        }
        return true;
      } catch {
        showToast("Network error while adding to bag", "error");
        return false;
      } finally {
        setCartLoading(false);
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    async (itemId: string, quantity: number) => {
      try {
        const res = await fetch("/api/cart", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemId, quantity }),
        });
        if (res.ok) {
          const data = await res.json();
          applyCartPayload(data);
        }
      } catch {
        showToast("Could not update quantity", "error");
      }
    },
    [showToast]
  );

  const removeCartItem = useCallback(
    async (itemId: string) => {
      try {
        const res = await fetch(`/api/cart?itemId=${encodeURIComponent(itemId)}`, {
          method: "DELETE",
        });
        if (res.ok) {
          const data = await res.json();
          applyCartPayload(data);
          showToast("Removed from your bag", "info");
        }
      } catch {
        showToast("Could not remove item", "error");
      }
    },
    [showToast]
  );

  const toggleWishlist = useCallback(
    async (productId: string) => {
      if (user) {
        try {
          const res = await fetch("/api/wishlist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId }),
          });
          if (res.ok) {
            const data = await res.json();
            setWishlistIds((prev) =>
              data.wishlisted
                ? Array.from(new Set([...prev, productId]))
                : prev.filter((id) => id !== productId)
            );
            showToast(
              data.wishlisted ? "Saved to your Wishlist" : "Removed from Wishlist",
              "info"
            );
          }
        } catch {
          showToast("Could not update wishlist", "error");
        }
        return;
      }

      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
        try {
          localStorage.setItem(GUEST_WISHLIST_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota
        }
        showToast(
          exists ? "Removed from Wishlist" : "Saved to your Wishlist",
          "info"
        );
        return next;
      });
    },
    [user, showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  return (
    <StoreContext.Provider
      value={{
        user,
        authLoading,
        refreshUser,
        logout,
        cartItems,
        cartSubtotal,
        cartShipping,
        cartTotal,
        cartCount,
        cartLoading,
        isCartOpen,
        setCartOpen,
        refreshCart,
        addToCart,
        updateCartQuantity,
        removeCartItem,
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        quickViewProduct,
        openQuickView: (p) => setQuickViewProduct(p),
        closeQuickView: () => setQuickViewProduct(null),
        showToast,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 left-6 z-[100] flex items-center gap-3 border px-5 py-3.5 text-xs uppercase tracking-[0.14em] shadow-lg transition-all ${
            toast.type === "error"
              ? "border-red-800 bg-plum-deep text-red-200"
              : "border-champagne/60 bg-luxe-gradient text-ivory"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
          <span>{toast.message}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
