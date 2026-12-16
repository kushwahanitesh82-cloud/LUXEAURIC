"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Package,
  MapPin,
  Heart,
  Lock,
  LogOut,
  Plus,
  Trash2,
  Shield,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR } from "@/lib/pricing";

interface OrderRecord {
  id: string;
  orderNumber: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  totalAmount: number;
  trackingNumber?: string | null;
  createdAt: string;
  items: { id: string; productName: string; sizeMl: number; quantity: number; totalPrice: number }[];
}

interface AddressRecord {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  isDefault: boolean;
}

export default function AccountPage() {
  const router = useRouter();
  const { user, authLoading, refreshUser, logout, refreshCart, showToast } = useStore();

  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<
    "orders" | "profile" | "addresses" | "password"
  >("orders");

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [addresses, setAddresses] = useState<AddressRecord[]>([]);
  const [profileForm, setProfileForm] = useState({ name: "", phone: "" });
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [newAddress, setNewAddress] = useState({
    label: "Home",
    fullName: "",
    phone: "",
    line1: "",
    city: "",
    state: "",
    postalCode: "",
    isDefault: true,
  });

  const loadAccountData = useCallback(async () => {
    if (!user) return;
    setProfileForm({ name: user.name, phone: user.phone || "" });
    const [ordRes, addrRes] = await Promise.all([
      fetch("/api/orders", { cache: "no-store" }),
      fetch("/api/account/addresses", { cache: "no-store" }),
    ]);
    if (ordRes.ok) {
      const d = await ordRes.json();
      setOrders(d.orders || []);
    }
    if (addrRes.ok) {
      const d = await addrRes.json();
      setAddresses(d.addresses || []);
    }
  }, [user]);

  useEffect(() => {
    loadAccountData();
  }, [loadAccountData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Sign in failed", "error");
      } else {
        await refreshUser();
        await refreshCart();
        showToast(`Welcome back, ${data.user.name}`);
        if (data.user.role === "ADMIN") router.push("/admin");
      }
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerForm),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Registration failed", "error");
      } else {
        await refreshUser();
        await refreshCart();
        showToast("Welcome to Maison Aurelia");
      }
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/account/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profileForm),
    });
    if (res.ok) {
      await refreshUser();
      showToast("Profile updated");
    } else {
      showToast("Failed to update profile", "error");
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/account/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pwForm),
    });
    const data = await res.json();
    if (res.ok) {
      setPwForm({ currentPassword: "", newPassword: "" });
      showToast("Password changed successfully");
    } else {
      showToast(data.error || "Password update failed", "error");
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/account/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newAddress),
    });
    if (res.ok) {
      setNewAddress({
        label: "Home",
        fullName: "",
        phone: "",
        line1: "",
        city: "",
        state: "",
        postalCode: "",
        isDefault: false,
      });
      loadAccountData();
      showToast("Address saved");
    }
  };

  const handleDeleteAddress = async (id: string) => {
    await fetch(`/api/account/addresses?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    loadAccountData();
    showToast("Address removed", "info");
  };

  if (authLoading) {
    return (
      <div className="luxury-container py-24 text-center text-sm text-charcoal/60">
        Loading your Maison Aurelia profile...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-ivory py-16 lg:py-24">
        <div className="luxury-container max-w-lg">
          <div className="border border-charcoal/10 bg-white p-8 sm:p-10">
            <div className="text-center">
              <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
                Private Circle
              </p>
              <h1 className="mt-2 font-serif-display text-3xl">
                {authTab === "login" ? "Welcome Back" : "Create Your Account"}
              </h1>
            </div>

            <div className="mt-6 grid grid-cols-2 border-b border-charcoal/10 text-xs uppercase tracking-[0.18em]">
              <button
                type="button"
                onClick={() => setAuthTab("login")}
                className={`pb-3 ${
                  authTab === "login"
                    ? "border-b-2 border-charcoal font-semibold text-charcoal"
                    : "text-charcoal/50"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthTab("register")}
                className={`pb-3 ${
                  authTab === "register"
                    ? "border-b-2 border-charcoal font-semibold text-charcoal"
                    : "text-charcoal/50"
                }`}
              >
                Register
              </button>
            </div>

            {authTab === "login" ? (
              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={loginForm.email}
                    onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={loginForm.password}
                    onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                    className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="btn-luxury-primary w-full py-3.5"
                >
                  {authSubmitting ? "Signing In..." : "Sign In"}
                </button>

                <div className="border-t border-charcoal/10 pt-4 text-[11px] text-charcoal/65">
                  <p className="font-semibold text-charcoal">Seeded Demo Access:</p>
                  <p className="mt-1">Customer: <code>arjun@maisonaurelia.com</code> / <code>AureliaDemo@2026</code></p>
                  <p>Admin: <code>admin@maisonaurelia.com</code> / <code>AureliaAdmin@2026</code></p>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="mt-6 space-y-4">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full border border-charcoal/20 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full border border-charcoal/20 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  placeholder="Phone Number (Optional)"
                  value={registerForm.phone}
                  onChange={(e) => setRegisterForm((f) => ({ ...f, phone: e.target.value }))}
                  className="w-full border border-charcoal/20 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Password (min. 6 characters)"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm((f) => ({ ...f, password: e.target.value }))}
                  className="w-full border border-charcoal/20 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="btn-luxury-primary w-full py-3.5"
                >
                  {authSubmitting ? "Creating Account..." : "Create Account"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ivory py-12 lg:py-16">
      <div className="luxury-container">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-charcoal/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
              Maison Aurelia Client Sanctuary
            </p>
            <h1 className="mt-1 font-serif-display text-3xl sm:text-4xl">
              Bonjour, {user.name}
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            {user.role === "ADMIN" && (
              <Link href="/admin" className="btn-luxury-gold py-2.5">
                <Shield className="h-3.5 w-3.5" /> Open Admin Dashboard
              </Link>
            )}
            <button onClick={logout} className="btn-luxury-outline py-2.5">
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <aside className="space-y-1.5 lg:col-span-3">
            {[
              { id: "orders" as const, label: "Order History & Tracking", icon: Package },
              { id: "profile" as const, label: "Profile Details", icon: User },
              { id: "addresses" as const, label: "Saved Addresses", icon: MapPin },
              { id: "password" as const, label: "Password & Security", icon: Lock },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left text-xs uppercase tracking-[0.16em] transition-colors ${
                    activeTab === item.id
                      ? "bg-charcoal text-ivory"
                      : "border border-charcoal/10 bg-white text-charcoal hover:border-charcoal"
                  }`}
                >
                  <Icon className="h-4 w-4 text-champagne" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <Link
              href="/wishlist"
              className="flex w-full items-center gap-3 border border-charcoal/10 bg-white px-4 py-3 text-xs uppercase tracking-[0.16em] text-charcoal hover:border-charcoal"
            >
              <Heart className="h-4 w-4 text-champagne" />
              <span>My Wishlist</span>
            </Link>
          </aside>

          {/* Content Area */}
          <div className="lg:col-span-9">
            {activeTab === "orders" && (
              <div className="space-y-5">
                <h2 className="font-serif-display text-2xl">Your Orders</h2>
                {orders.length === 0 ? (
                  <div className="border border-charcoal/10 bg-white p-10 text-center text-sm text-charcoal/65">
                    You haven&apos;t placed an order yet.{" "}
                    <Link href="/shop" className="text-champagne underline">
                      Explore fragrances →
                    </Link>
                  </div>
                ) : (
                  orders.map((ord) => (
                    <div key={ord.id} className="border border-charcoal/10 bg-white p-6">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/10 pb-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
                            Order #{ord.orderNumber}
                          </p>
                          <p className="mt-0.5 text-xs text-charcoal/55">
                            Placed on {new Date(ord.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="bg-beige px-3 py-1 font-medium uppercase tracking-[0.12em]">
                            {ord.orderStatus}
                          </span>
                          <span className="font-semibold">{formatINR(ord.totalAmount)}</span>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2 text-xs">
                        {ord.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-charcoal/80">
                            <span>
                              {item.productName} ({item.sizeMl}ml) × {item.quantity}
                            </span>
                            <span>{formatINR(item.totalPrice)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/10 pt-3 text-xs">
                        <span className="text-charcoal/60">
                          {ord.trackingNumber ? `Tracking: ${ord.trackingNumber}` : "Preparing dispatch"}
                        </span>
                        <Link
                          href={`/order-confirmation/${ord.orderNumber}`}
                          className="text-champagne underline underline-offset-4"
                        >
                          View Receipt →
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === "profile" && (
              <form onSubmit={handleProfileSave} className="border border-charcoal/10 bg-white p-7 space-y-5">
                <h2 className="font-serif-display text-2xl">Profile Information</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/65">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileForm((f) => ({ ...f, name: e.target.value }))}
                      className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/65">
                      Email (Verified)
                    </label>
                    <input
                      type="email"
                      disabled
                      value={user.email}
                      className="mt-1.5 w-full border border-charcoal/10 bg-beige/40 px-3.5 py-2.5 text-sm text-charcoal/60"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/65">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm((f) => ({ ...f, phone: e.target.value }))}
                      className="mt-1.5 w-full border border-charcoal/20 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <button type="submit" className="btn-luxury-primary">
                  Save Profile
                </button>
              </form>
            )}

            {activeTab === "addresses" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {addresses.map((addr) => (
                    <div key={addr.id} className="border border-charcoal/10 bg-white p-5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                          {addr.label} {addr.isDefault && "· Default"}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteAddress(addr.id)}
                          aria-label="Delete address"
                          className="text-charcoal/40 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-2 text-sm font-medium">{addr.fullName}</p>
                      <p className="mt-1 text-xs text-charcoal/70">{addr.line1}</p>
                      <p className="text-xs text-charcoal/70">
                        {addr.city}, {addr.state} — {addr.postalCode}
                      </p>
                      <p className="mt-1 text-xs text-charcoal/60">{addr.phone}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddAddress} className="border border-charcoal/10 bg-white p-6 space-y-4">
                  <h3 className="flex items-center gap-2 font-serif-display text-xl">
                    <Plus className="h-4 w-4 text-champagne" /> Add New Address
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Label (Home / Office)"
                      value={newAddress.label}
                      onChange={(e) => setNewAddress((a) => ({ ...a, label: e.target.value }))}
                      className="border border-charcoal/20 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Recipient Full Name"
                      value={newAddress.fullName}
                      onChange={(e) => setNewAddress((a) => ({ ...a, fullName: e.target.value }))}
                      className="border border-charcoal/20 px-3 py-2 text-xs"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone"
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress((a) => ({ ...a, phone: e.target.value }))}
                      className="border border-charcoal/20 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="PIN Code"
                      value={newAddress.postalCode}
                      onChange={(e) => setNewAddress((a) => ({ ...a, postalCode: e.target.value }))}
                      className="border border-charcoal/20 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Street Address"
                      value={newAddress.line1}
                      onChange={(e) => setNewAddress((a) => ({ ...a, line1: e.target.value }))}
                      className="border border-charcoal/20 px-3 py-2 text-xs sm:col-span-2"
                    />
                    <input
                      type="text"
                      required
                      placeholder="City"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress((a) => ({ ...a, city: e.target.value }))}
                      className="border border-charcoal/20 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="State"
                      value={newAddress.state}
                      onChange={(e) => setNewAddress((a) => ({ ...a, state: e.target.value }))}
                      className="border border-charcoal/20 px-3 py-2 text-xs"
                    />
                  </div>
                  <button type="submit" className="btn-luxury-primary">
                    Save Address
                  </button>
                </form>
              </div>
            )}

            {activeTab === "password" && (
              <form onSubmit={handlePasswordChange} className="border border-charcoal/10 bg-white p-7 space-y-4">
                <h2 className="font-serif-display text-2xl">Update Password</h2>
                <input
                  type="password"
                  required
                  placeholder="Current Password"
                  value={pwForm.currentPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))}
                  className="w-full max-w-md border border-charcoal/20 px-3.5 py-2.5 text-sm block"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="New Password (min 6 characters)"
                  value={pwForm.newPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                  className="w-full max-w-md border border-charcoal/20 px-3.5 py-2.5 text-sm block"
                />
                <button type="submit" className="btn-luxury-primary">
                  Change Password
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
