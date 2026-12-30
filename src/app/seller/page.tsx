"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  BarChart3,
  FileBadge2,
  LogOut,
  Package,
  PlusCircle,
  Send,
  Store,
  Wallet,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "@/components/BrandLogo";
import { ZelligeBorder } from "@/components/Patterns";
import { formatMad, tLoc } from "@/lib/utils";
import type { Order } from "@/lib/types";

type SellerTab = "overview" | "products" | "publish" | "orders" | "rfq" | "wallet";

export default function SellerPortalPage() {
  const {
    locale,
    setLocale,
    user,
    logoutUser,
    sellers,
    products,
    categories,
    orders,
    rfqs,
    walletTxns,
    addProduct,
    updateProductStock,
    updateOrderStatus,
    submitRfqQuote,
    requestSellerPayout,
  } = useApp();

  const activeSeller = sellers.find((s) => s.id === user?.sellerId) || sellers[0];
  const myProducts = products.filter((p) => p.sellerId === activeSeller.id);
  const myOrders = orders.filter((o) => o.sellerId === activeSeller.id);
  const myTxns = walletTxns.filter((tx) => tx.sellerId === activeSeller.id);

  const [tab, setTab] = useState<SellerTab>("overview");

  // New Product form
  const [nameAr, setNameAr] = useState("");
  const [nameFr, setNameFr] = useState("");
  const [catSlug, setCatSlug] = useState("construction");
  const [moq, setMoq] = useState(100);
  const [stock, setStock] = useState(1500);
  const [price1, setPrice1] = useState(250);
  const [price2, setPrice2] = useState(210);
  const [price3, setPrice3] = useState(180);
  const [instEnabled, setInstEnabled] = useState(true);
  const [payoutAmount, setPayoutAmount] = useState(10000);
  const [quoteText, setQuoteText] = useState("");
  const [quotePrice, setQuotePrice] = useState(310);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr.trim()) return;
    const cat = categories.find((c) => c.slug === catSlug) || categories[0];
    addProduct({
      slug: `tamuda-${Date.now()}`,
      sellerId: activeSeller.id,
      categorySlug: catSlug,
      sku: `TM-${Math.floor(1000 + Math.random() * 8999)}`,
      image: cat.image,
      gallery: [cat.image],
      moq,
      stock,
      leadTimeDays: 5,
      samplePriceMad: price1,
      madeInMorocco: true,
      featured: false,
      originCity: activeSeller.city,
      certifications: ["Label Maroc"],
      name: {
        ar: nameAr,
        fr: nameFr || nameAr,
        tzm: nameAr,
        en: nameFr || nameAr,
        es: nameFr || nameAr,
      },
      shortDesc: { ar: "منتج جملة جديد من مورد معتمد", fr: "Nouveau lot gros vérifié", tzm: nameAr, en: "Verified wholesale lot", es: "Lote mayorista verificado" },
      description: { ar: "منتج مغربي جاهز للطلب بالجملة والتقسيط.", fr: "Produit marocain disponible en gros et facilité.", tzm: nameAr, en: "Moroccan wholesale product ready for bulk orders.", es: "Producto marroquí listo para pedido mayorista." },
      unit: { ar: "قطعة", fr: "unité", tzm: "ⵢⴰⵏ", en: "unit", es: "unidad" },
      priceTiers: [
        { minQty: moq, maxQty: moq * 5 - 1, unitPriceMad: price1 },
        { minQty: moq * 5, maxQty: moq * 10 - 1, unitPriceMad: price2 },
        { minQty: moq * 10, maxQty: null, unitPriceMad: price3 },
      ],
      installment: {
        enabled: instEnabled,
        minOrderMad: 10000,
        downPaymentPercent: 30,
        allowedMonths: [3, 6, 12],
        annualFeePercent: 0,
      },
      specs: [],
      status: "active",
    });
    setNameAr("");
    setNameFr("");
    setTab("products");
  };

  const chartBars = [
    { label: locale === "ar" ? "يوليوز" : "Juil", val: 48, amount: "112k" },
    { label: locale === "ar" ? "غشت" : "Août", val: 65, amount: "148k" },
    { label: locale === "ar" ? "شتنبر" : "Sep", val: 58, amount: "136k" },
    { label: locale === "ar" ? "أكتوبر" : "Oct", val: 82, amount: "194k" },
    { label: locale === "ar" ? "نونبر" : "Nov", val: 76, amount: "179k" },
    { label: locale === "ar" ? "دجنبر" : "Déc", val: 96, amount: "229k" },
  ];

  const tabs: { id: SellerTab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: locale === "ar" ? "لوحة الإحصائيات" : "Analytics", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "products", label: locale === "ar" ? "المنتجات والمخزون" : "Produits & Stock", icon: <Package className="h-4 w-4" /> },
    { id: "publish", label: locale === "ar" ? "نشر منتج بالجملة" : "Publier un lot", icon: <PlusCircle className="h-4 w-4" /> },
    { id: "orders", label: locale === "ar" ? "الطلبات الواردة" : "Commandes", icon: <Store className="h-4 w-4" /> },
    { id: "rfq", label: locale === "ar" ? "عروض RFQ" : "Appels d'offres", icon: <Send className="h-4 w-4" /> },
    { id: "wallet", label: locale === "ar" ? "المحفظة والأداءات" : "Portefeuille", icon: <Wallet className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F3EFE6]">
      <ZelligeBorder />
      {/* Distinct Dark Emerald Seller Header */}
      <header className="bg-emerald-deep text-ivory border-b border-brass/30">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-4">
            <Link href="/"><BrandLogo locale={locale} inverted /></Link>
            <span className="hidden rounded-full bg-brass px-3 py-1 text-[11px] font-extrabold text-emerald-deep sm:inline-flex items-center gap-1">
              <Store className="h-3.5 w-3.5" />
              {locale === "ar" ? "فضاء البائع والمورد" : "Cockpit Vendeur B2B"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setLocale(locale === "ar" ? "fr" : "ar")} className="rounded-full border border-brass/40 px-3 py-1 text-xs font-bold text-brass-light">
              {locale === "ar" ? "FR" : "AR"}
            </button>
            <Link href="/auth/seller" className="rounded-full border border-ivory/25 px-3 py-1.5 text-xs font-bold text-ivory hover:border-brass">
              KYC / RC
            </Link>
            {user && (
              <button type="button" onClick={logoutUser} className="inline-flex items-center gap-1 rounded-full bg-terracotta px-3 py-1.5 text-xs font-bold text-ivory">
                <LogOut className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Seller Banner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-zellige-subtle p-6 text-ivory shadow-morocco">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-bold">{tLoc(activeSeller.companyName, locale)}</h1>
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${activeSeller.verified ? "bg-brass text-emerald-deep" : "bg-terracotta text-ivory"}`}>
                <BadgeCheck className="h-3.5 w-3.5" />
                {activeSeller.verified ? (locale === "ar" ? "موثّق" : "Vérifié") : (locale === "ar" ? "قيد المراجعة" : "En attente")}
              </span>
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ivory/75">
              <span className="inline-flex items-center gap-1"><FileBadge2 className="h-3.5 w-3.5 text-brass-light" /> RC: {activeSeller.rcNumber}</span>
              <span>ICE: {activeSeller.iceNumber}</span>
              <span>{activeSeller.city}</span>
            </p>
          </div>
          <div className="rounded-2xl border border-brass/40 bg-emerald-deep/70 px-5 py-3 text-end">
            <span className="block text-[11px] text-brass-light">{locale === "ar" ? "رصيد المحفظة المتاح" : "Solde disponible"}</span>
            <span className="font-display text-2xl font-extrabold text-ivory">{formatMad(activeSeller.walletBalanceMad, locale)}</span>
          </div>
        </div>

        {/* Navigation */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tb) => (
            <button
              key={tb.id}
              type="button"
              onClick={() => setTab(tb.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                tab === tb.id
                  ? "bg-emerald-morocco text-brass-light shadow-sm"
                  : "border border-ivory-border bg-ivory-surface text-cedar hover:border-brass"
              }`}
            >
              {tb.icon} {tb.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW / ANALYTICS */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { label: locale === "ar" ? "إجمالي المبيعات (د.م)" : "CA Mensuel", val: formatMad(228750, locale), color: "text-emerald-morocco" },
                { label: locale === "ar" ? "المنتجات النشطة" : "Produits actifs", val: myProducts.length, color: "text-terracotta" },
                { label: locale === "ar" ? "الطلبات الجارية" : "Commandes", val: myOrders.length, color: "text-majorelle" },
                { label: locale === "ar" ? "أقساط قيد الضمان" : "Escrow facilités", val: formatMad(activeSeller.pendingPayoutMad, locale), color: "text-brass-deep" },
              ].map((kpi) => (
                <div key={kpi.label} className="rounded-2xl gebs-card p-5">
                  <p className="text-xs font-semibold text-cedar-muted">{kpi.label}</p>
                  <p className={`font-display mt-2 text-2xl font-extrabold ${kpi.color}`}>{kpi.val}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl gebs-card p-6">
              <h2 className="font-display mb-5 text-lg font-bold text-emerald-morocco">
                {locale === "ar" ? "نمو مبيعات الجملة (آخر 6 أشهر)" : "Croissance des ventes gros (6 mois)"}
              </h2>
              <div className="flex h-56 items-end justify-around gap-3 border-b border-ivory-border pb-2 pt-6">
                {chartBars.map((b) => (
                  <div key={b.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <span className="text-[11px] font-bold text-emerald-morocco" dir="ltr">{b.amount}</span>
                    <div
                      className="w-full max-w-[56px] rounded-t-xl bg-gradient-to-t from-emerald-morocco via-emerald-soft to-brass shadow-sm transition-all"
                      style={{ height: `${b.val}%` }}
                    />
                    <span className="text-xs font-bold text-cedar-muted">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS & STOCK */}
        {tab === "products" && (
          <div className="space-y-3">
            {myProducts.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl gebs-card p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={p.image} alt="" className="h-16 w-20 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-cedar">{tLoc(p.name, locale)}</h3>
                    <p className="text-xs text-cedar-muted">
                      SKU: {p.sku} · MOQ: {p.moq} · {p.priceTiers.length} tiers
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-xs">
                    <span className="block text-[10px] text-cedar-muted">Stock</span>
                    <input
                      type="number"
                      value={p.stock}
                      onChange={(e) => updateProductStock(p.id, Number(e.target.value))}
                      className="w-24 rounded-lg border border-ivory-border bg-ivory px-2 py-1 text-center font-bold"
                    />
                  </div>
                  <Link href={`/products/${p.slug}`} className="rounded-xl border border-emerald-morocco/30 px-3 py-1.5 text-xs font-bold text-emerald-morocco">
                    {locale === "ar" ? "عرض" : "Voir"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PUBLISH PRODUCT */}
        {tab === "publish" && (
          <form onSubmit={handlePublish} className="max-w-3xl space-y-4 rounded-3xl gebs-card p-6">
            <h2 className="font-display text-xl font-bold text-emerald-morocco">
              {locale === "ar" ? "إضافة منتج جديد بالجملة والتقسيط" : "Publier un nouveau produit gros"}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input required type="text" placeholder={locale === "ar" ? "اسم المنتج بالعربية" : "Nom produit (AR)"} value={nameAr} onChange={(e) => setNameAr(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" />
              <input type="text" placeholder={locale === "ar" ? "اسم المنتج بالفرنسية" : "Nom produit (FR)"} value={nameFr} onChange={(e) => setNameFr(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <select value={catSlug} onChange={(e) => setCatSlug(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none">
                {categories.map((c) => <option key={c.id} value={c.slug}>{tLoc(c.name, locale)}</option>)}
              </select>
              <input type="number" placeholder="MOQ" value={moq} onChange={(e) => setMoq(Number(e.target.value))} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" />
              <input type="number" placeholder="Stock" value={stock} onChange={(e) => setStock(Number(e.target.value))} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" />
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-2xl bg-ivory p-4 border border-ivory-border">
              <div>
                <label className="text-[11px] font-bold text-cedar-muted">Tier 1 ({moq}+)</label>
                <input type="number" value={price1} onChange={(e) => setPrice1(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-ivory-border bg-white px-2 py-1.5 text-sm font-bold" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-cedar-muted">Tier 2 ({moq * 5}+)</label>
                <input type="number" value={price2} onChange={(e) => setPrice2(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-ivory-border bg-white px-2 py-1.5 text-sm font-bold" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-cedar-muted">Tier 3 ({moq * 10}+)</label>
                <input type="number" value={price3} onChange={(e) => setPrice3(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-ivory-border bg-white px-2 py-1.5 text-sm font-bold" />
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs font-bold text-majorelle">
              <input type="checkbox" checked={instEnabled} onChange={(e) => setInstEnabled(e.target.checked)} className="accent-[#1A4EC7]" />
              {locale === "ar" ? "تفعيل البيع بالتقسيط (30% دفعة أولى + 3/6/12 شهراً)" : "Activer facilité 30% + 3/6/12 mois"}
            </label>
            <button type="submit" className="rounded-xl bg-emerald-morocco px-6 py-3 text-sm font-extrabold text-ivory hover:bg-emerald-deep">
              {locale === "ar" ? "نشر في سوق تمودة" : "Publier sur Tamuda.ma"}
            </button>
          </form>
        )}

        {/* ORDERS */}
        {tab === "orders" && (
          <div className="space-y-3">
            {myOrders.map((o) => (
              <div key={o.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl gebs-card p-5">
                <div>
                  <p className="font-mono text-sm font-extrabold text-emerald-morocco" dir="ltr">{o.orderNumber}</p>
                  <p className="text-xs text-cedar-muted">{o.buyerName} · {o.deliveryCity} · {formatMad(o.totalMad, locale)}</p>
                </div>
                <select
                  value={o.status}
                  onChange={(e) => updateOrderStatus(o.id, e.target.value as Order["status"])}
                  className="rounded-xl border border-brass bg-brass-mist px-3 py-1.5 text-xs font-bold text-emerald-deep outline-none"
                >
                  <option value="confirmed">confirmed</option>
                  <option value="processing">processing</option>
                  <option value="shipped">shipped</option>
                  <option value="delivered">delivered</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {/* RFQ RESPONSE */}
        {tab === "rfq" && (
          <div className="space-y-4">
            {rfqs.map((r) => (
              <div key={r.id} className="rounded-2xl gebs-card p-5">
                <h3 className="font-bold text-cedar">{r.title}</h3>
                <p className="text-xs text-cedar-muted">{r.buyerCompany} · Qty: {r.quantity} · Target: {formatMad(r.targetPriceMad, locale)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <input type="number" value={quotePrice} onChange={(e) => setQuotePrice(Number(e.target.value))} className="w-28 rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-xs font-bold" placeholder="MAD/u" />
                  <input type="text" value={quoteText} onChange={(e) => setQuoteText(e.target.value)} className="flex-1 rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-xs" placeholder={locale === "ar" ? "عرضك وموعد التسليم..." : "Votre devis et délai..."} />
                  <button
                    type="button"
                    onClick={() => {
                      submitRfqQuote(r.id, {
                        sellerId: activeSeller.id,
                        sellerName: tLoc(activeSeller.companyName, locale),
                        unitPriceMad: quotePrice,
                        leadTimeDays: 7,
                        installmentOffered: true,
                        message: quoteText || "متوفر بالتقسيط والتغليف التصديري.",
                      });
                      setQuoteText("");
                    }}
                    className="rounded-xl bg-emerald-morocco px-4 py-2 text-xs font-bold text-ivory"
                  >
                    {locale === "ar" ? "إرسال عرض" : "Envoyer devis"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* WALLET */}
        {tab === "wallet" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-3xl bg-emerald-deep p-6 text-ivory lg:col-span-5 h-fit">
              <p className="text-xs text-brass-light">{locale === "ar" ? "طلب تحويل الأرباح إلى حسابك البنكي" : "Demander un virement bancaire"}</p>
              <p className="font-display mt-2 text-3xl font-extrabold">{formatMad(activeSeller.walletBalanceMad, locale)}</p>
              <div className="mt-4 flex gap-2">
                <input type="number" value={payoutAmount} onChange={(e) => setPayoutAmount(Number(e.target.value))} className="flex-1 rounded-xl border border-brass/40 bg-emerald-morocco px-3 py-2 text-sm text-ivory outline-none" />
                <button
                  type="button"
                  onClick={() => requestSellerPayout(activeSeller.id, payoutAmount)}
                  className="rounded-xl bg-brass px-4 py-2 text-xs font-extrabold text-emerald-deep"
                >
                  {locale === "ar" ? "تحويل" : "Retirer"}
                </button>
              </div>
            </div>

            <div className="space-y-2 lg:col-span-7">
              {myTxns.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between rounded-2xl gebs-card p-4 text-sm">
                  <div>
                    <p className="font-bold text-cedar">{tx.description}</p>
                    <p className="text-xs text-cedar-muted">{tx.reference} · {tx.createdAt}</p>
                  </div>
                  <span className={`font-extrabold ${tx.amountMad >= 0 ? "text-emerald-morocco" : "text-terracotta"}`} dir="ltr">
                    {tx.amountMad >= 0 ? "+" : ""}{formatMad(tx.amountMad, locale)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
