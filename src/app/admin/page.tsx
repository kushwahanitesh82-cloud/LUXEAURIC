"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tag,
  Layers,
  Image as ImageIcon,
  MessageSquare,
  Plus,
  Trash2,
  Printer,
  Edit3,
  Check,
  X,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR } from "@/lib/pricing";
import type { ProductDTO } from "@/types/store";

type AdminTab =
  | "overview"
  | "products"
  | "orders"
  | "customers"
  | "categories"
  | "coupons"
  | "content"
  | "engagement";

interface AdminOverview {
  metrics: {
    totalSales: number;
    totalOrders: number;
    totalCustomers: number;
    totalProducts: number;
  };
  revenueSeries: { month: string; revenue: number }[];
  recentOrders: AdminOrder[];
  lowStockProducts: { id: string; name: string; sku: string; stockQuantity: number }[];
}

interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  subtotal: number;
  discountAmount: number;
  upiDiscount: number;
  shippingAmount: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  trackingNumber?: string | null;
  createdAt: string;
  items: { id: string; productName: string; sizeMl: number; quantity: number; unitPrice: number; totalPrice: number }[];
}

const IMAGE_PRESETS = [
  "/images/bottle-oud.jpg",
  "/images/bottle-floral.jpg",
  "/images/bottle-citrus.jpg",
  "/images/bottle-woody.jpg",
  "/images/bottle-fresh.jpg",
  "/images/bottle-oriental.jpg",
  "/images/cat-gift.jpg",
];

export default function AdminDashboardPage() {
  const { user, authLoading, showToast } = useStore();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [customers, setCustomers] = useState<
    { id: string; name: string; email: string; phone?: string; orderCount: number; totalSpent: number; createdAt: string }[]
  >([]);
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string; _count: { products: number } }[]>([]);
  const [collections, setCollections] = useState<{ id: string; name: string; slug: string; _count: { products: number } }[]>([]);
  const [coupons, setCoupons] = useState<
    { id: string; code: string; description: string; discountType: string; discountValue: number; minOrderAmount: number; isActive: boolean; usedCount: number }[]
  >([]);
  const [banners, setBanners] = useState<
    { id: string; title: string; subtitle?: string; placement: string; isActive: boolean; image: string }[]
  >([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [reviews, setReviews] = useState<
    { id: string; customerName: string; rating: number; title: string; comment: string; isApproved: boolean; isFeatured: boolean; product: { name: string } }[]
  >([]);
  const [subscribers, setSubscribers] = useState<{ id: string; email: string; source: string; createdAt: string }[]>([]);
  const [contactMessages, setContactMessages] = useState<
    { id: string; name: string; email: string; subject: string; message: string; createdAt: string }[]
  >([]);

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductDTO | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<AdminOrder | null>(null);
  const [productSearch, setProductSearch] = useState("");

  const [newProduct, setNewProduct] = useState({
    name: "",
    subtitle: "",
    description: "",
    price: 4200,
    salePrice: 3490,
    gender: "UNISEX",
    fragranceFamily: "OUD",
    topNotes: "Bergamot, Saffron",
    heartNotes: "Assam Oud, Turkish Rose",
    baseNotes: "Sandalwood, Amber",
    sku: `MA-${Math.floor(100 + Math.random() * 899)}`,
    stockQuantity: 40,
    images: ["/images/bottle-oud.jpg", "/images/story-atelier.jpg"],
    isBestSeller: false,
    isNewArrival: true,
  });

  const [newCoupon, setNewCoupon] = useState({
    code: "",
    description: "",
    discountType: "PERCENT",
    discountValue: 15,
    minOrderAmount: 2000,
  });

  const [newCat, setNewCat] = useState({ name: "", type: "category", description: "" });
  const [newBanner, setNewBanner] = useState({
    title: "",
    subtitle: "",
    placement: "PROMO",
    image: "/images/hero-luxury.jpg",
  });

  const loadAll = useCallback(async () => {
    if (!user || user.role !== "ADMIN") return;
    const [ov, pr, or, cu, ca, cp, bn, st, rv, nw] = await Promise.all([
      fetch("/api/admin/overview").then((r) => r.json()),
      fetch("/api/products?limit=100&includeInactive=true").then((r) => r.json()),
      fetch("/api/orders?scope=admin").then((r) => r.json()),
      fetch("/api/admin/customers").then((r) => r.json()),
      fetch("/api/admin/categories").then((r) => r.json()),
      fetch("/api/admin/coupons").then((r) => r.json()),
      fetch("/api/admin/banners").then((r) => r.json()),
      fetch("/api/admin/settings").then((r) => r.json()),
      fetch("/api/admin/reviews").then((r) => r.json()),
      fetch("/api/admin/newsletter").then((r) => r.json()),
    ]);

    if (ov.metrics) setOverview(ov);
    if (pr.products) setProducts(pr.products);
    if (or.orders) setOrders(or.orders);
    if (cu.customers) setCustomers(cu.customers);
    if (ca.categories) setCategories(ca.categories);
    if (ca.collections) setCollections(ca.collections);
    if (cp.coupons) setCoupons(cp.coupons);
    if (bn.banners) setBanners(bn.banners);
    if (st.settings) setSettings(st.settings);
    if (rv.reviews) setReviews(rv.reviews);
    if (nw.subscribers) setSubscribers(nw.subscribers);
    if (nw.messages) setContactMessages(nw.messages);
  }, [user]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  if (authLoading) {
    return <div className="luxury-container py-24 text-center text-sm">Verifying atelier access...</div>;
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="luxury-container max-w-lg py-24 text-center">
        <div className="border border-charcoal/15 bg-white p-10">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
            Protected Area
          </p>
          <h1 className="mt-2 font-serif-display text-3xl">Administrator Access Required</h1>
          <p className="mt-3 text-sm text-charcoal/65">
            Please sign in with an administrator account (<code>admin@maisonaurelia.com</code> / <code>AureliaAdmin@2026</code>) to manage inventory, orders, and site content.
          </p>
          <Link href="/account" className="btn-luxury-primary mt-6">
            Sign In as Admin
          </Link>
        </div>
      </div>
    );
  }

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newProduct,
        price: Number(newProduct.price),
        salePrice: Number(newProduct.salePrice),
        stockQuantity: Number(newProduct.stockQuantity),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Failed to add product", "error");
    } else {
      setShowAddProduct(false);
      showToast(`${data.product.name} added to catalog`);
      loadAll();
    }
  };

  const handleSaveEditProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const res = await fetch(`/api/products/${editingProduct.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editingProduct.name,
        price: editingProduct.price,
        salePrice: editingProduct.salePrice,
        stockQuantity: editingProduct.stockQuantity,
        isBestSeller: editingProduct.isBestSeller,
        isNewArrival: editingProduct.isNewArrival,
        isActive: editingProduct.isActive,
      }),
    });
    if (res.ok) {
      setEditingProduct(null);
      showToast("Product updated");
      loadAll();
    } else {
      showToast("Update failed", "error");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok) {
      showToast("Product deleted", "info");
      loadAll();
    } else {
      showToast(data.error || "Cannot delete product", "error");
    }
  };

  const handleUpdateOrder = async (
    orderId: string,
    payload: { orderStatus?: string; paymentStatus?: string; trackingNumber?: string }
  ) => {
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      showToast("Order updated");
      loadAll();
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.fragranceFamily.toLowerCase().includes(productSearch.toLowerCase())
  );

  const maxRevenue = Math.max(
    1,
    ...(overview?.revenueSeries.map((r) => r.revenue) || [1])
  );

  return (
    <div className="min-h-screen bg-ivory py-10 lg:py-14">
      <div className="luxury-container">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-charcoal/10 pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
              Maison Aurelia Executive Suite
            </p>
            <h1 className="mt-1 font-serif-display text-3xl sm:text-4xl">
              Atelier Admin Dashboard
            </h1>
          </div>
          <Link href="/" className="btn-luxury-outline py-2">
            View Live Storefront
          </Link>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-charcoal/10 pb-4">
          {[
            { id: "overview" as const, label: "Overview", icon: LayoutDashboard },
            { id: "products" as const, label: `Products (${products.length})`, icon: Package },
            { id: "orders" as const, label: `Orders (${orders.length})`, icon: ShoppingCart },
            { id: "customers" as const, label: "Customers", icon: Users },
            { id: "categories" as const, label: "Categories", icon: Layers },
            { id: "coupons" as const, label: "Coupons", icon: Tag },
            { id: "content" as const, label: "Banners & Content", icon: ImageIcon },
            { id: "engagement" as const, label: "Reviews & Subscribers", icon: MessageSquare },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  tab === t.id
                    ? "bg-charcoal text-ivory"
                    : "border border-charcoal/15 bg-white text-charcoal hover:border-charcoal"
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-champagne" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && overview && (
          <div className="mt-8 space-y-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total Revenue", value: formatINR(overview.metrics.totalSales) },
                { label: "Total Orders", value: overview.metrics.totalOrders },
                { label: "Registered Clients", value: overview.metrics.totalCustomers },
                { label: "Active Fragrances", value: overview.metrics.totalProducts },
              ].map((stat) => (
                <div key={stat.label} className="border border-charcoal/10 bg-white p-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-champagne">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-serif-display text-3xl text-charcoal">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Revenue Bar Chart */}
              <div className="border border-charcoal/10 bg-white p-6 lg:col-span-7">
                <h2 className="font-serif-display text-xl">6-Month Revenue Overview</h2>
                <div className="mt-8 flex h-56 items-end justify-between gap-4 border-b border-charcoal/15 pb-3">
                  {overview.revenueSeries.map((pt) => {
                    const heightPct = Math.max(8, Math.round((pt.revenue / maxRevenue) * 100));
                    return (
                      <div key={pt.month} className="flex flex-1 flex-col items-center gap-2">
                        <span className="text-[10px] font-medium text-charcoal/70">
                          {pt.revenue > 0 ? formatINR(pt.revenue) : "₹0"}
                        </span>
                        <div className="flex h-40 w-full items-end justify-center">
                          <div
                            className="w-full max-w-12 bg-champagne transition-all duration-500"
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.12em] text-charcoal/60">
                          {pt.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Low Stock Alerts */}
              <div className="border border-charcoal/10 bg-white p-6 lg:col-span-5">
                <h2 className="font-serif-display text-xl">Recent Orders</h2>
                <div className="mt-4 space-y-3 text-xs">
                  {overview.recentOrders.slice(0, 5).map((o) => (
                    <div
                      key={o.id}
                      className="flex items-center justify-between border-b border-charcoal/10 pb-2.5"
                    >
                      <div>
                        <p className="font-semibold text-charcoal">{o.orderNumber}</p>
                        <p className="text-charcoal/60">{o.customerName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatINR(o.totalAmount)}</p>
                        <p className="text-[10px] uppercase text-champagne">{o.orderStatus}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <input
                type="text"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Search by fragrance name, SKU, or family..."
                className="w-full max-w-sm border border-charcoal/20 bg-white px-4 py-2.5 text-xs focus:border-charcoal focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowAddProduct((s) => !s)}
                className="btn-luxury-primary py-2.5"
              >
                <Plus className="h-3.5 w-3.5" /> Add Fragrance
              </button>
            </div>

            {showAddProduct && (
              <form
                onSubmit={handleCreateProduct}
                className="border border-charcoal/15 bg-white p-6 space-y-4"
              >
                <h3 className="font-serif-display text-xl">Create New Fragrance</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    placeholder="Product Name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Subtitle (e.g. Aged Oud & Saffron)"
                    value={newProduct.subtitle}
                    onChange={(e) => setNewProduct({ ...newProduct, subtitle: e.target.value })}
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Base SKU"
                    value={newProduct.sku}
                    onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <select
                    value={newProduct.gender}
                    onChange={(e) => setNewProduct({ ...newProduct, gender: e.target.value })}
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  >
                    <option value="MEN">Men</option>
                    <option value="WOMEN">Women</option>
                    <option value="UNISEX">Unisex</option>
                    <option value="GIFT_SET">Gift Set</option>
                  </select>
                  <select
                    value={newProduct.fragranceFamily}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, fragranceFamily: e.target.value })
                    }
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  >
                    {["OUD", "WOODY", "FLORAL", "CITRUS", "FRESH", "ORIENTAL", "GOURMAND"].map(
                      (f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      )
                    )}
                  </select>
                  <select
                    value={newProduct.images[0]}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, images: [e.target.value, "/images/story-atelier.jpg"] })
                    }
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  >
                    {IMAGE_PRESETS.map((img) => (
                      <option key={img} value={img}>
                        Studio Asset: {img.split("/").pop()}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    required
                    placeholder="MRP (INR)"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Sale Price (INR)"
                    value={newProduct.salePrice}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, salePrice: Number(e.target.value) })
                    }
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Stock Quantity"
                    value={newProduct.stockQuantity}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, stockQuantity: Number(e.target.value) })
                    }
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Top Notes"
                    value={newProduct.topNotes}
                    onChange={(e) => setNewProduct({ ...newProduct, topNotes: e.target.value })}
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Heart Notes"
                    value={newProduct.heartNotes}
                    onChange={(e) => setNewProduct({ ...newProduct, heartNotes: e.target.value })}
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Base Notes"
                    value={newProduct.baseNotes}
                    onChange={(e) => setNewProduct({ ...newProduct, baseNotes: e.target.value })}
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <textarea
                    rows={2}
                    required
                    placeholder="Editorial Fragrance Description"
                    value={newProduct.description}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, description: e.target.value })
                    }
                    className="border border-charcoal/20 px-3 py-2 text-xs sm:col-span-3"
                  />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="btn-luxury-primary py-2.5">
                    Save Product &amp; Generate 4 Sizes
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddProduct(false)}
                    className="btn-luxury-outline py-2.5"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Edit Modal */}
            {editingProduct && (
              <form
                onSubmit={handleSaveEditProduct}
                className="border border-champagne bg-white p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-display text-xl">
                    Editing: {editingProduct.name}
                  </h3>
                  <button type="button" onClick={() => setEditingProduct(null)}>
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, name: e.target.value })
                    }
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, price: Number(e.target.value) })
                    }
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    value={editingProduct.salePrice}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, salePrice: Number(e.target.value) })
                    }
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    value={editingProduct.stockQuantity}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        stockQuantity: Number(e.target.value),
                      })
                    }
                    className="border border-charcoal/20 px-3 py-2 text-xs"
                  />
                </div>
                <div className="flex flex-wrap gap-6 text-xs">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editingProduct.isBestSeller}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          isBestSeller: e.target.checked,
                        })
                      }
                    />{" "}
                    Best Seller
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editingProduct.isNewArrival}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          isNewArrival: e.target.checked,
                        })
                      }
                    />{" "}
                    New Arrival
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editingProduct.isActive}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          isActive: e.target.checked,
                        })
                      }
                    />{" "}
                    Visible in Store
                  </label>
                </div>
                <button type="submit" className="btn-luxury-primary py-2">
                  Save Changes
                </button>
              </form>
            )}

            <div className="overflow-x-auto border border-charcoal/10 bg-white">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-charcoal/10 bg-beige/40 text-[10px] uppercase tracking-[0.16em] text-charcoal/70">
                  <tr>
                    <th className="p-4">Fragrance</th>
                    <th className="p-4">SKU</th>
                    <th className="p-4">Family / Gender</th>
                    <th className="p-4">MRP / Sale</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/10">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-ivory/60">
                      <td className="p-4 font-medium">{p.name}</td>
                      <td className="p-4 text-charcoal/65">{p.sku}</td>
                      <td className="p-4">
                        {p.fragranceFamily} · {p.gender}
                      </td>
                      <td className="p-4">
                        <span className="font-semibold">{formatINR(p.salePrice)}</span>{" "}
                        <span className="text-charcoal/40 line-through">{formatINR(p.price)}</span>
                      </td>
                      <td className="p-4">{p.stockQuantity}</td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-0.5 text-[10px] uppercase ${
                            p.isActive ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"
                          }`}
                        >
                          {p.isActive ? "Active" : "Hidden"}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => setEditingProduct(p)}
                          aria-label={`Edit ${p.name}`}
                          className="p-1 text-charcoal/70 hover:text-champagne"
                        >
                          <Edit3 className="inline h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id)}
                          aria-label={`Delete ${p.name}`}
                          className="p-1 text-charcoal/70 hover:text-red-700"
                        >
                          <Trash2 className="inline h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {tab === "orders" && (
          <div className="mt-8 overflow-x-auto border border-charcoal/10 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-charcoal/10 bg-beige/40 text-[10px] uppercase tracking-[0.16em] text-charcoal/70">
                <tr>
                  <th className="p-4">Order #</th>
                  <th className="p-4">Client</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Payment</th>
                  <th className="p-4">Fulfillment Status</th>
                  <th className="p-4">Tracking #</th>
                  <th className="p-4 text-right">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10">
                {orders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="p-4 font-semibold">{ord.orderNumber}</td>
                    <td className="p-4">
                      <p>{ord.customerName}</p>
                      <p className="text-[11px] text-charcoal/55">{ord.customerEmail}</p>
                    </td>
                    <td className="p-4 font-semibold">{formatINR(ord.totalAmount)}</td>
                    <td className="p-4">
                      <select
                        value={ord.paymentStatus}
                        onChange={(e) =>
                          handleUpdateOrder(ord.id, { paymentStatus: e.target.value })
                        }
                        className="border border-charcoal/20 px-2 py-1 text-xs"
                      >
                        {["PENDING", "PAID", "FAILED", "REFUNDED"].map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4">
                      <select
                        value={ord.orderStatus}
                        onChange={(e) =>
                          handleUpdateOrder(ord.id, { orderStatus: e.target.value })
                        }
                        className="border border-charcoal/20 px-2 py-1 text-xs"
                      >
                        {[
                          "PLACED",
                          "CONFIRMED",
                          "PACKED",
                          "SHIPPED",
                          "OUT_FOR_DELIVERY",
                          "DELIVERED",
                          "CANCELLED",
                          "REFUNDED",
                        ].map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4">
                      <input
                        type="text"
                        defaultValue={ord.trackingNumber || ""}
                        placeholder="AWB #"
                        onBlur={(e) => {
                          if (e.target.value !== (ord.trackingNumber || "")) {
                            handleUpdateOrder(ord.id, { trackingNumber: e.target.value });
                          }
                        }}
                        className="w-28 border border-charcoal/20 px-2 py-1 text-xs"
                      />
                    </td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => setInvoiceOrder(ord)}
                        className="inline-flex items-center gap-1 border border-charcoal/20 px-2.5 py-1 hover:bg-charcoal hover:text-ivory"
                      >
                        <Printer className="h-3.5 w-3.5" /> Invoice
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {tab === "customers" && (
          <div className="mt-8 overflow-x-auto border border-charcoal/10 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-charcoal/10 bg-beige/40 text-[10px] uppercase tracking-[0.16em]">
                <tr>
                  <th className="p-4">Client Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Orders</th>
                  <th className="p-4">Lifetime Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10">
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td className="p-4 font-medium">{c.name}</td>
                    <td className="p-4">{c.email}</td>
                    <td className="p-4">{c.phone || "—"}</td>
                    <td className="p-4">{c.orderCount}</td>
                    <td className="p-4 font-semibold">{formatINR(c.totalSpent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CATEGORIES & COLLECTIONS TAB */}
        {tab === "categories" && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await fetch("/api/admin/categories", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(newCat),
                });
                if (res.ok) {
                  setNewCat({ name: "", type: "category", description: "" });
                  showToast("Created successfully");
                  loadAll();
                }
              }}
              className="border border-charcoal/10 bg-white p-6 space-y-4 lg:col-span-4"
            >
              <h2 className="font-serif-display text-xl">Add Category or Collection</h2>
              <select
                value={newCat.type}
                onChange={(e) => setNewCat({ ...newCat, type: e.target.value })}
                className="w-full border border-charcoal/20 px-3 py-2 text-xs"
              >
                <option value="category">Shop Category</option>
                <option value="collection">House Collection</option>
              </select>
              <input
                type="text"
                required
                placeholder="Name"
                value={newCat.name}
                onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                className="w-full border border-charcoal/20 px-3 py-2 text-xs"
              />
              <textarea
                rows={2}
                placeholder="Description"
                value={newCat.description}
                onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
                className="w-full border border-charcoal/20 px-3 py-2 text-xs"
              />
              <button type="submit" className="btn-luxury-primary w-full py-2.5">
                Save
              </button>
            </form>

            <div className="space-y-6 lg:col-span-8">
              <div className="border border-charcoal/10 bg-white p-6">
                <h3 className="font-serif-display text-lg">Categories</h3>
                <div className="mt-3 divide-y divide-charcoal/10 text-xs">
                  {categories.map((c) => (
                    <div key={c.id} className="flex items-center justify-between py-2.5">
                      <span>
                        <strong>{c.name}</strong> ({c._count.products} fragrances)
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(`/api/admin/categories?id=${c.id}&type=category`, {
                            method: "DELETE",
                          });
                          loadAll();
                        }}
                        className="text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border border-charcoal/10 bg-white p-6">
                <h3 className="font-serif-display text-lg">Collections</h3>
                <div className="mt-3 divide-y divide-charcoal/10 text-xs">
                  {collections.map((c) => (
                    <div key={c.id} className="flex items-center justify-between py-2.5">
                      <span>
                        <strong>{c.name}</strong> ({c._count.products} fragrances)
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(`/api/admin/categories?id=${c.id}&type=collection`, {
                            method: "DELETE",
                          });
                          loadAll();
                        }}
                        className="text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* COUPONS TAB */}
        {tab === "coupons" && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await fetch("/api/admin/coupons", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(newCoupon),
                });
                if (res.ok) {
                  setNewCoupon({
                    code: "",
                    description: "",
                    discountType: "PERCENT",
                    discountValue: 15,
                    minOrderAmount: 2000,
                  });
                  showToast("Privilege code created");
                  loadAll();
                }
              }}
              className="border border-charcoal/10 bg-white p-6 space-y-4 lg:col-span-4"
            >
              <h2 className="font-serif-display text-xl">Create Coupon</h2>
              <input
                type="text"
                required
                placeholder="CODE (e.g. LUXURY20)"
                value={newCoupon.code}
                onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                className="w-full border border-charcoal/20 px-3 py-2 text-xs uppercase"
              />
              <input
                type="text"
                required
                placeholder="Description"
                value={newCoupon.description}
                onChange={(e) => setNewCoupon({ ...newCoupon, description: e.target.value })}
                className="w-full border border-charcoal/20 px-3 py-2 text-xs"
              />
              <select
                value={newCoupon.discountType}
                onChange={(e) => setNewCoupon({ ...newCoupon, discountType: e.target.value })}
                className="w-full border border-charcoal/20 px-3 py-2 text-xs"
              >
                <option value="PERCENT">Percentage (%)</option>
                <option value="FLAT">Flat INR (₹)</option>
              </select>
              <input
                type="number"
                required
                placeholder="Discount Value"
                value={newCoupon.discountValue}
                onChange={(e) =>
                  setNewCoupon({ ...newCoupon, discountValue: Number(e.target.value) })
                }
                className="w-full border border-charcoal/20 px-3 py-2 text-xs"
              />
              <input
                type="number"
                required
                placeholder="Minimum Order Amount (INR)"
                value={newCoupon.minOrderAmount}
                onChange={(e) =>
                  setNewCoupon({ ...newCoupon, minOrderAmount: Number(e.target.value) })
                }
                className="w-full border border-charcoal/20 px-3 py-2 text-xs"
              />
              <button type="submit" className="btn-luxury-primary w-full py-2.5">
                Create Privilege Code
              </button>
            </form>

            <div className="border border-charcoal/10 bg-white p-6 lg:col-span-8">
              <h2 className="font-serif-display text-xl">Active Coupons</h2>
              <div className="mt-4 divide-y divide-charcoal/10 text-xs">
                {coupons.map((c) => (
                  <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div>
                      <p className="font-semibold text-charcoal">{c.code}</p>
                      <p className="text-charcoal/60">{c.description} · Used {c.usedCount} times</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch("/api/admin/coupons", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: c.id, isActive: !c.isActive }),
                          });
                          loadAll();
                        }}
                        className={`px-2.5 py-1 text-[10px] uppercase ${
                          c.isActive ? "bg-emerald-50 text-emerald-800" : "bg-beige text-charcoal/60"
                        }`}
                      >
                        {c.isActive ? "Active" : "Paused"}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(`/api/admin/coupons?id=${c.id}`, { method: "DELETE" });
                          loadAll();
                        }}
                        className="text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BANNERS & CONTENT TAB */}
        {tab === "content" && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await fetch("/api/admin/settings", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(settings),
                });
                if (res.ok) showToast("Website editorial copy updated");
              }}
              className="border border-charcoal/10 bg-white p-6 space-y-4 lg:col-span-6"
            >
              <h2 className="font-serif-display text-xl">Website Content Management</h2>
              <div>
                <label className="text-[10px] uppercase tracking-[0.16em] text-charcoal/65">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={settings.heroHeadline || ""}
                  onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })}
                  className="mt-1 w-full border border-charcoal/20 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.16em] text-charcoal/65">
                  Hero Subheadline
                </label>
                <textarea
                  rows={2}
                  value={settings.heroSubheadline || ""}
                  onChange={(e) => setSettings({ ...settings, heroSubheadline: e.target.value })}
                  className="mt-1 w-full border border-charcoal/20 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.16em] text-charcoal/65">
                  Brand Story Headline
                </label>
                <input
                  type="text"
                  value={settings.storyHeadline || ""}
                  onChange={(e) => setSettings({ ...settings, storyHeadline: e.target.value })}
                  className="mt-1 w-full border border-charcoal/20 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.16em] text-charcoal/65">
                  Brand Story Narrative
                </label>
                <textarea
                  rows={3}
                  value={settings.storyBody || ""}
                  onChange={(e) => setSettings({ ...settings, storyBody: e.target.value })}
                  className="mt-1 w-full border border-charcoal/20 px-3 py-2 text-xs"
                />
              </div>
              <button type="submit" className="btn-luxury-primary">
                Publish Content Changes
              </button>
            </form>

            <div className="border border-charcoal/10 bg-white p-6 space-y-5 lg:col-span-6">
              <h2 className="font-serif-display text-xl">Campaign Banners</h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await fetch("/api/admin/banners", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newBanner),
                  });
                  setNewBanner({
                    title: "",
                    subtitle: "",
                    placement: "PROMO",
                    image: "/images/hero-luxury.jpg",
                  });
                  loadAll();
                }}
                className="space-y-3 border-b border-charcoal/10 pb-5"
              >
                <input
                  type="text"
                  required
                  placeholder="Banner Title"
                  value={newBanner.title}
                  onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                  className="w-full border border-charcoal/20 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Subtitle"
                  value={newBanner.subtitle}
                  onChange={(e) => setNewBanner({ ...newBanner, subtitle: e.target.value })}
                  className="w-full border border-charcoal/20 px-3 py-2 text-xs"
                />
                <button type="submit" className="btn-luxury-outline py-2">
                  Add Banner
                </button>
              </form>

              <div className="space-y-3 text-xs">
                {banners.map((b) => (
                  <div key={b.id} className="flex items-center justify-between border-b border-charcoal/10 pb-2">
                    <div>
                      <p className="font-semibold">{b.title}</p>
                      <p className="text-charcoal/55">{b.placement}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/banners?id=${b.id}`, { method: "DELETE" });
                        loadAll();
                      }}
                      className="text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ENGAGEMENT TAB */}
        {tab === "engagement" && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="border border-charcoal/10 bg-white p-6 lg:col-span-7">
              <h2 className="font-serif-display text-xl">Reviews Moderation</h2>
              <div className="mt-4 space-y-4 text-xs">
                {reviews.map((r) => (
                  <div key={r.id} className="border-b border-charcoal/10 pb-3">
                    <div className="flex items-center justify-between">
                      <strong>
                        {r.customerName} on {r.product.name} ({r.rating}★)
                      </strong>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch("/api/admin/reviews", {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ id: r.id, isApproved: !r.isApproved }),
                            });
                            loadAll();
                          }}
                          className="inline-flex items-center gap-1 border border-charcoal/20 px-2 py-0.5"
                        >
                          <Check className="h-3 w-3" /> {r.isApproved ? "Approved" : "Approve"}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/admin/reviews?id=${r.id}`, { method: "DELETE" });
                            loadAll();
                          }}
                          className="text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="mt-1 text-charcoal/70">{r.comment}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="border border-charcoal/10 bg-white p-6">
                <h2 className="font-serif-display text-xl">
                  Newsletter Subscribers ({subscribers.length})
                </h2>
                <ul className="mt-3 max-h-56 space-y-2 overflow-y-auto text-xs">
                  {subscribers.map((s) => (
                    <li key={s.id} className="flex justify-between border-b border-charcoal/10 pb-1.5">
                      <span>{s.email}</span>
                      <span className="text-charcoal/50">{s.source}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-charcoal/10 bg-white p-6">
                <h2 className="font-serif-display text-xl">
                  Concierge Inquiries ({contactMessages.length})
                </h2>
                <div className="mt-3 max-h-56 space-y-3 overflow-y-auto text-xs">
                  {contactMessages.map((m) => (
                    <div key={m.id} className="border-b border-charcoal/10 pb-2">
                      <p className="font-semibold">
                        {m.name} ({m.email})
                      </p>
                      <p className="text-champagne">{m.subject}</p>
                      <p className="mt-1 text-charcoal/70">{m.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PRINTABLE INVOICE MODAL */}
      {invoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4">
          <div className="w-full max-w-2xl bg-white p-8 shadow-2xl">
            <div className="flex items-start justify-between border-b border-charcoal/15 pb-4">
              <div>
                <p className="font-serif-display text-2xl tracking-[0.18em]">MAISON AURELIA</p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                  Tax Invoice · {invoiceOrder.orderNumber}
                </p>
              </div>
              <button type="button" onClick={() => setInvoiceOrder(null)} className="print:hidden">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 text-xs">
              <div>
                <p className="font-semibold uppercase text-charcoal/60">Billed To</p>
                <p className="mt-1 font-medium">{invoiceOrder.customerName}</p>
                <p>{invoiceOrder.customerEmail}</p>
                <p>{invoiceOrder.customerPhone}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold uppercase text-charcoal/60">Payment &amp; Status</p>
                <p className="mt-1">
                  {invoiceOrder.paymentMethod} ({invoiceOrder.paymentStatus})
                </p>
                <p>Status: {invoiceOrder.orderStatus}</p>
              </div>
            </div>

            <table className="mt-6 w-full border-t border-charcoal/15 text-xs">
              <thead>
                <tr className="border-b border-charcoal/15 text-left uppercase text-charcoal/60">
                  <th className="py-2">Item</th>
                  <th className="py-2">Size</th>
                  <th className="py-2">Qty</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoiceOrder.items.map((item) => (
                  <tr key={item.id} className="border-b border-charcoal/10">
                    <td className="py-2">{item.productName}</td>
                    <td className="py-2">{item.sizeMl}ml</td>
                    <td className="py-2">{item.quantity}</td>
                    <td className="py-2 text-right">{formatINR(item.totalPrice)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 flex justify-end text-sm font-semibold">
              Total Paid / Payable: {formatINR(invoiceOrder.totalAmount)}
            </div>

            <div className="mt-6 flex justify-end gap-3 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-luxury-primary py-2"
              >
                <Printer className="h-3.5 w-3.5" /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
