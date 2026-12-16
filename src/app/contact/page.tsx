"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Unable to submit message.");
      } else {
        setStatus("sent");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
            Client Concierge
          </p>
          <h1 className="mt-2 font-serif-display text-4xl">Contact Luxeauric Atelier</h1>
          <p className="mt-3 text-sm text-charcoal/70">
            Bespoke gifting, fragrance consultations, wedding trousseaus, or order assistance—our fragrance sommeliers respond within 24 hours.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-charcoal/10 bg-white p-7 space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 text-champagne" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em]">Flagship Salon</h2>
                  <p className="mt-1 text-sm text-charcoal/70">
                    14 Kala Ghoda Art Precinct, Fort, Mumbai 400001, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 text-champagne" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em]">Telephone</h2>
                  <p className="mt-1 text-sm text-charcoal/70">+91 22 4890 1920 (Mon–Sat, 10am–7pm IST)</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 text-champagne" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em]">Email Concierge</h2>
                  <p className="mt-1 text-sm text-charcoal/70">concierge@luxeauric.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-charcoal/10 bg-white p-7 sm:p-9 lg:col-span-7">
            {status === "sent" ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-champagne" />
                <h2 className="mt-4 font-serif-display text-2xl">Inquiry Received</h2>
                <p className="mt-2 text-sm text-charcoal/70">
                  Thank you for writing to Luxeauric Atelier. A concierge specialist will reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="btn-luxury-outline mt-6"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="border border-charcoal/20 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="border border-charcoal/20 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="border border-charcoal/20 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Subject *"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="border border-charcoal/20 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                  />
                </div>
                <textarea
                  rows={5}
                  required
                  placeholder="How may our atelier assist you?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-charcoal/20 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                />
                {status === "error" && <p className="text-xs text-red-700">{errorMsg}</p>}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-luxury-primary"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
