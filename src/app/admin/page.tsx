"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileText, ShieldCheck, Store, Users, XCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "@/components/BrandLogo";
import { formatMad, tLoc } from "@/lib/utils";

export default function AdminPortalPage() {
  const { locale, setLocale, sellers, products, orders, updateSellerStatus } = useApp();
  const [section, setSection] = useState<"sellers" | "products" | "orders">("sellers");

  const pendingCount = sellers.filter((s) => s.verificationStatus === "pending").length;
  const gmv = orders.reduce((sum, o) => sum + o.totalMad, 0);
  const installmentCount = orders.filter((o) => o.paymentMode === "installment").length;

  return (
    <div className="min-h-screen bg-[#07241B] text-ivory">
      <header className="border-b border-brass/25 bg-[#0B3327]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Link href="/"><BrandLogo locale={locale} inverted /></Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-terracotta px-3 py-1 text-[11px] font-bold">
              <ShieldCheck className="h-3.5 w-3.5" /> Admin AR / FR
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocale(locale === "ar" ? "fr" : "ar")}
              className="rounded-full border border-brass/40 px-3 py-1 text-xs font-bold text-brass-light"
            >
              {locale === "ar" ? "Français" : "العربية"}
            </button>
            <Link href="/" className="rounded-full border border-ivory/25 px-3 py-1 text-xs font-bold hover:border-brass">
              {locale === "ar" ? "العودة للسوق" : "Marketplace"}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="font-display text-3xl font-bold text-brass-light">
          {locale === "ar" ? "لوحة الإدارة العامة — تمودة" : "Console d'Administration Générale — Tamuda.ma"}
        </h1>
        <p className="mt-1 text-sm text-ivory/70">
          {locale === "ar" ? "اعتماد البائعين ومراقبة الوثائق الرسمية (RC · ICE · CIN) والطلبيات والتقسيط." : "Validation KYC vendeurs (RC · ICE · CIN), catalogue, commandes et facilités."}
        </p>

        {/* KPIs */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: locale === "ar" ? "حجم التداول GMV" : "Volume GMV", val: formatMad(gmv, locale), icon: <Store className="h-4 w-4 text-brass-light" /> },
            { label: locale === "ar" ? "بائعون قيد المراجعة" : "Vendeurs en attente", val: pendingCount, icon: <FileText className="h-4 w-4 text-terracotta-light" /> },
            { label: locale === "ar" ? "إجمالي البائعين" : "Total vendeurs", val: sellers.length, icon: <Users className="h-4 w-4 text-brass-light" /> },
            { label: locale === "ar" ? "عقود تقسيط نشطة" : "Facilités actives", val: installmentCount, icon: <ShieldCheck className="h-4 w-4 text-brass-light" /> },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-brass/25 bg-[#0B3327] p-5">
              <div className="flex items-center justify-between text-xs text-ivory/70">
                <span>{k.label}</span>
                {k.icon}
              </div>
              <p className="font-display mt-2 text-2xl font-extrabold text-ivory">{k.val}</p>
            </div>
          ))}
        </div>

        {/* Section Tabs */}
        <div className="mt-8 mb-5 flex gap-2">
          {[
            { id: "sellers", label: locale === "ar" ? "البائعون والوثائق (KYC)" : "Vendeurs & KYC" },
            { id: "products", label: locale === "ar" ? "المنتجات" : "Produits" },
            { id: "orders", label: locale === "ar" ? "الطلبات والتقسيط" : "Commandes & Facilités" },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSection(s.id as typeof section)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                section === s.id ? "bg-brass text-emerald-deep" : "border border-brass/25 bg-[#0B3327] text-ivory/80"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {section === "sellers" && (
          <div className="space-y-3">
            {sellers.map((s) => (
              <div key={s.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brass/25 bg-[#0B3327] p-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg font-bold">{tLoc(s.companyName, locale)}</h3>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      s.verificationStatus === "approved"
                        ? "bg-emerald-soft text-ivory"
                        : s.verificationStatus === "pending"
                        ? "bg-brass text-emerald-deep"
                        : "bg-terracotta text-ivory"
                    }`}>
                      {s.verificationStatus}
                    </span>
                  </div>
                  <p className="text-xs text-ivory/70">
                    {s.ownerName} · {s.city} · RC: <b dir="ltr">{s.rcNumber}</b> · ICE: <b dir="ltr">{s.iceNumber}</b> · CIN: <b dir="ltr">{s.cinNumber}</b>
                  </p>
                  <p className="text-[11px] text-brass-light">
                    Docs: {s.rcDocName || "rc.pdf"} · {s.cinDocName || "cin.pdf"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => updateSellerStatus(s.id, "approved")}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-soft px-3.5 py-2 text-xs font-bold text-ivory hover:bg-emerald-morocco"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> {locale === "ar" ? "اعتماد" : "Approuver"}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSellerStatus(s.id, "rejected")}
                    className="inline-flex items-center gap-1 rounded-xl bg-terracotta px-3.5 py-2 text-xs font-bold text-ivory hover:bg-terracotta-deep"
                  >
                    <XCircle className="h-3.5 w-3.5" /> {locale === "ar" ? "رفض" : "Refuser"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {section === "products" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {products.map((p) => (
              <div key={p.id} className="flex items-center gap-3 rounded-2xl border border-brass/25 bg-[#0B3327] p-4">
                <img src={p.image} alt="" className="h-14 w-16 rounded-xl object-cover" />
                <div>
                  <p className="font-bold text-ivory">{tLoc(p.name, locale)}</p>
                  <p className="text-xs text-ivory/70">SKU: {p.sku} · Stock: {p.stock} · MOQ: {p.moq}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {section === "orders" && (
          <div className="space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brass/25 bg-[#0B3327] p-4 text-sm">
                <div>
                  <p className="font-mono font-bold text-brass-light" dir="ltr">{o.orderNumber}</p>
                  <p className="text-xs text-ivory/70">{o.buyerName} → {o.sellerName} ({o.deliveryCity})</p>
                </div>
                <div className="text-end">
                  <p className="font-extrabold">{formatMad(o.totalMad, locale)}</p>
                  <p className="text-[11px] text-brass-light">{o.paymentMode} · {o.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
