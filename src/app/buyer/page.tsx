"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  CalendarClock,
  CheckCircle2,
  FileText,
  LogOut,
  MessageSquare,
  PackageCheck,
  ShoppingCart,
  Star,
  Trash2,
  UserCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "@/components/BrandLogo";
import { ZelligeBorder } from "@/components/Patterns";
import { ChatDrawer } from "@/components/ChatDrawer";
import { calculateInstallmentPlan, formatMad, getUnitPriceForQty, tLoc } from "@/lib/utils";

type BuyerTab = "cart" | "drafts" | "orders" | "installments" | "rfq" | "reviews";

export default function BuyerPortalPage() {
  const {
    locale,
    setLocale,
    user,
    logoutUser,
    products,
    cart,
    removeFromCart,
    updateCartQty,
    placeOrderFromCart,
    orders,
    payInstallmentEntry,
    rfqs,
    reviews,
    openChatWith,
  } = useApp();

  const [tab, setTab] = useState<BuyerTab>("cart");
  const [city, setCity] = useState("الدار البيضاء");
  const [checkoutMode, setCheckoutMode] = useState<"cash" | "installment">("installment");
  const [months, setMonths] = useState(6);

  const activeCart = cart.filter((c) => !c.isDraft);
  const drafts = cart.filter((c) => c.isDraft);
  const installmentOrders = orders.filter((o) => o.paymentMode === "installment");

  const cartSubtotal = activeCart.reduce((sum, ci) => {
    const p = products.find((prod) => prod.id === ci.productId);
    if (!p) return sum;
    return sum + getUnitPriceForQty(p.priceTiers, ci.quantity).unitPriceMad * ci.quantity;
  }, 0);
  const shipping = cartSubtotal > 20000 || cartSubtotal === 0 ? 0 : 450;
  const cartTotal = cartSubtotal + shipping;
  const checkoutPlan = calculateInstallmentPlan(cartTotal, 30, months, 0);

  const tabs: { id: BuyerTab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: "cart", label: locale === "ar" ? "سلة الجملة" : "Panier Gros", icon: <ShoppingCart className="h-4 w-4" />, count: activeCart.length },
    { id: "drafts", label: locale === "ar" ? "مسودات الطلبات" : "Brouillons", icon: <Bookmark className="h-4 w-4" />, count: drafts.length },
    { id: "orders", label: locale === "ar" ? "تتبع الطلبات" : "Suivi Commandes", icon: <PackageCheck className="h-4 w-4" />, count: orders.length },
    { id: "installments", label: locale === "ar" ? "محفوظات التقسيط" : "Échéancier Facilité", icon: <CalendarClock className="h-4 w-4" />, count: installmentOrders.length },
    { id: "rfq", label: locale === "ar" ? "عروض الأسعار (RFQ)" : "Mes Devis RFQ", icon: <FileText className="h-4 w-4" />, count: rfqs.length },
    { id: "reviews", label: locale === "ar" ? "تقييماتي" : "Mes Avis", icon: <Star className="h-4 w-4" />, count: reviews.length },
  ];

  return (
    <div className="min-h-screen bg-ivory">
      <ZelligeBorder />
      {/* Distinct Buyer Topbar (Majorelle Blue Accent) */}
      <header className="border-b border-majorelle/20 bg-ivory-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-4">
            <Link href="/"><BrandLogo locale={locale} /></Link>
            <span className="hidden rounded-full bg-majorelle px-3 py-1 text-[11px] font-bold text-white sm:inline-flex items-center gap-1">
              <UserCheck className="h-3.5 w-3.5" />
              {locale === "ar" ? "فضاء الزبون" : "Espace Acheteur"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocale(locale === "ar" ? "fr" : "ar")}
              className="rounded-full border border-ivory-border px-3 py-1 text-xs font-bold text-cedar"
            >
              {locale === "ar" ? "FR" : "AR"}
            </button>
            <Link href="/products" className="rounded-full bg-majorelle-mist px-3 py-1.5 text-xs font-bold text-majorelle hover:bg-majorelle hover:text-white transition">
              {locale === "ar" ? "تصفح السوق" : "Catalogue"}
            </Link>
            {user ? (
              <button type="button" onClick={logoutUser} className="inline-flex items-center gap-1 rounded-full border border-ivory-border px-3 py-1.5 text-xs font-bold text-terracotta">
                <LogOut className="h-3.5 w-3.5" /> {user.fullName.split(" ")[0]}
              </button>
            ) : (
              <Link href="/auth/buyer" className="rounded-full bg-majorelle px-3.5 py-1.5 text-xs font-bold text-white">
                {locale === "ar" ? "تسجيل الدخول" : "Connexion"}
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-gradient-to-r from-majorelle-deep to-majorelle p-6 text-white shadow-morocco">
          <div>
            <p className="text-xs font-bold text-brass-light">
              {user?.companyName || (locale === "ar" ? "حساب تجاري تجريبي — شركة أطلس" : "Compte démo — Atlas Hôtellerie")}
            </p>
            <h1 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
              {locale === "ar" ? `مرحباً، ${user?.fullName || "أمين التازي"}` : `Bienvenue, ${user?.fullName || "Amine Tazi"}`}
            </h1>
          </div>
          <div className="flex gap-3 text-center">
            <div className="rounded-2xl bg-white/15 px-4 py-2 backdrop-blur-sm">
              <p className="text-xl font-extrabold">{orders.length}</p>
              <p className="text-[10px] text-white/80">{locale === "ar" ? "الطلبات" : "Commandes"}</p>
            </div>
            <div className="rounded-2xl bg-white/15 px-4 py-2 backdrop-blur-sm">
              <p className="text-xl font-extrabold">{installmentOrders.length}</p>
              <p className="text-[10px] text-white/80">{locale === "ar" ? "عقود التقسيط" : "Facilités"}</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tb) => (
            <button
              key={tb.id}
              type="button"
              onClick={() => setTab(tb.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                tab === tb.id
                  ? "bg-majorelle text-white shadow-sm"
                  : "border border-ivory-border bg-ivory-surface text-cedar hover:border-majorelle/40"
              }`}
            >
              {tb.icon}
              {tb.label}
              {typeof tb.count === "number" && (
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${tab === tb.id ? "bg-white/25 text-white" : "bg-ivory-sand text-cedar-muted"}`}>
                  {tb.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* CART TAB */}
        {tab === "cart" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              {activeCart.length === 0 ? (
                <div className="rounded-3xl gebs-card p-10 text-center">
                  <p className="font-display text-lg font-bold text-emerald-morocco">
                    {locale === "ar" ? "سلة الجملة فارغة حالياً" : "Votre panier gros est vide"}
                  </p>
                  <Link href="/products" className="mt-4 inline-block rounded-xl bg-majorelle px-5 py-2.5 text-sm font-bold text-white">
                    {locale === "ar" ? "أضف منتجات من السوق" : "Explorer le catalogue"}
                  </Link>
                </div>
              ) : (
                activeCart.map((item) => {
                  const p = products.find((prod) => prod.id === item.productId);
                  if (!p) return null;
                  const tier = getUnitPriceForQty(p.priceTiers, item.quantity);
                  return (
                    <div key={item.id} className="flex flex-wrap items-center gap-4 rounded-2xl gebs-card p-4">
                      <img src={p.image} alt="" className="h-20 w-24 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <Link href={`/products/${p.slug}`} className="font-display text-base font-bold text-cedar hover:text-majorelle">
                          {tLoc(p.name, locale)}
                        </Link>
                        <p className="text-xs text-cedar-muted">
                          {formatMad(tier.unitPriceMad, locale)} / unit · {p.originCity}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <input
                            type="number"
                            min={p.moq}
                            value={item.quantity}
                            onChange={(e) => updateCartQty(item.id, Number(e.target.value))}
                            className="w-24 rounded-lg border border-ivory-border bg-ivory px-2 py-1 text-center text-xs font-bold"
                          />
                          <button type="button" onClick={() => openChatWith(p.sellerId, p.id)} className="inline-flex items-center gap-1 rounded-lg bg-emerald-mist px-2.5 py-1 text-[11px] font-bold text-emerald-morocco">
                            <MessageSquare className="h-3 w-3" /> Chat
                          </button>
                        </div>
                      </div>
                      <div className="text-end">
                        <p className="text-lg font-extrabold text-emerald-morocco">
                          {formatMad(tier.unitPriceMad * item.quantity, locale)}
                        </p>
                        <button type="button" onClick={() => removeFromCart(item.id)} className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-terracotta">
                          <Trash2 className="h-3.5 w-3.5" /> {locale === "ar" ? "حذف" : "Retirer"}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="rounded-3xl gebs-card p-6 lg:col-span-4 h-fit">
              <h2 className="font-display text-lg font-bold text-majorelle-deep">
                {locale === "ar" ? "ملخص الطلب والدفع" : "Récapitulatif & Paiement"}
              </h2>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-cedar-muted">{locale === "ar" ? "المجموع الفرعي" : "Sous-total"}</span>
                  <span className="font-bold">{formatMad(cartSubtotal, locale)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cedar-muted">{locale === "ar" ? "الشحن" : "Livraison"}</span>
                  <span className="font-bold">{shipping === 0 ? (locale === "ar" ? "مجاني" : "Gratuit") : formatMad(shipping, locale)}</span>
                </div>
                <div className="flex justify-between border-t border-ivory-border pt-2 text-base font-extrabold text-emerald-deep">
                  <span>{locale === "ar" ? "الإجمالي" : "Total"}</span>
                  <span>{formatMad(cartTotal, locale)}</span>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-bold text-cedar-muted">{locale === "ar" ? "مدينة التسليم" : "Ville"}</label>
                <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setCheckoutMode("installment")} className={`rounded-xl border py-2 text-xs font-bold ${checkoutMode === "installment" ? "border-majorelle bg-majorelle text-white" : "border-ivory-border bg-ivory"}`}>
                  {locale === "ar" ? "بالتقسيط 30%" : "Facilité 30%"}
                </button>
                <button type="button" onClick={() => setCheckoutMode("cash")} className={`rounded-xl border py-2 text-xs font-bold ${checkoutMode === "cash" ? "border-emerald-morocco bg-emerald-morocco text-ivory" : "border-ivory-border bg-ivory"}`}>
                  {locale === "ar" ? "أداء كلي" : "Comptant"}
                </button>
              </div>

              {checkoutMode === "installment" && cartTotal > 0 && (
                <div className="mt-3 rounded-2xl bg-majorelle-mist p-3 text-xs">
                  <div className="mb-2 flex gap-1.5">
                    {[3, 6, 12].map((m) => (
                      <button key={m} type="button" onClick={() => setMonths(m)} className={`flex-1 rounded-lg py-1 font-bold ${months === m ? "bg-majorelle text-white" : "bg-white text-cedar"}`}>
                        {m}m
                      </button>
                    ))}
                  </div>
                  <p className="flex justify-between"><span>Down (30%):</span><b>{formatMad(checkoutPlan.downPaymentMad, locale)}</b></p>
                  <p className="flex justify-between text-majorelle-deep"><span>Monthly:</span><b>{formatMad(checkoutPlan.monthlyMad, locale)}</b></p>
                </div>
              )}

              <button
                type="button"
                disabled={activeCart.length === 0}
                onClick={() => {
                  const ord = placeOrderFromCart(checkoutMode, city, 30, months);
                  if (ord) setTab(checkoutMode === "installment" ? "installments" : "orders");
                }}
                className="mt-5 w-full rounded-xl bg-majorelle py-3 text-sm font-extrabold text-white transition hover:bg-majorelle-deep disabled:opacity-40"
              >
                {locale === "ar" ? "تأكيد وإرسال الطلبية" : "Confirmer la commande"}
              </button>
            </div>
          </div>
        )}

        {/* DRAFTS TAB */}
        {tab === "drafts" && (
          <div className="space-y-3">
            {drafts.length === 0 ? (
              <div className="rounded-3xl gebs-card p-10 text-center text-sm text-cedar-muted">
                {locale === "ar" ? "لا توجد مسودات طلب محفوظة بعد." : "Aucun brouillon enregistré."}
              </div>
            ) : (
              drafts.map((d) => {
                const p = products.find((prod) => prod.id === d.productId);
                if (!p) return null;
                return (
                  <div key={d.id} className="flex items-center justify-between gap-4 rounded-2xl gebs-card p-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt="" className="h-14 w-16 rounded-xl object-cover" />
                      <div>
                        <p className="font-bold text-cedar">{tLoc(p.name, locale)}</p>
                        <p className="text-xs text-cedar-muted">{d.quantity} {tLoc(p.unit, locale)}</p>
                      </div>
                    </div>
                    <button type="button" onClick={() => removeFromCart(d.id)} className="text-xs font-bold text-terracotta">
                      {locale === "ar" ? "حذف" : "Supprimer"}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* ORDERS TRACKING TAB */}
        {tab === "orders" && (
          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="rounded-3xl gebs-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory-border pb-3">
                  <div>
                    <p className="font-mono text-sm font-extrabold text-emerald-morocco" dir="ltr">{o.orderNumber}</p>
                    <p className="text-xs text-cedar-muted">{o.sellerName} · {o.deliveryCity} · {o.createdAt}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-majorelle-mist px-3 py-1 text-xs font-bold text-majorelle">{o.status}</span>
                    <span className="text-base font-extrabold text-emerald-deep">{formatMad(o.totalMad, locale)}</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-cedar-muted">
                  <span>Tracking: <b className="text-cedar" dir="ltr">{o.trackingCode}</b></span>
                  <span>Payment: <b className="text-terracotta">{o.paymentMode}</b></span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* INSTALLMENT VAULT */}
        {tab === "installments" && (
          <div className="space-y-5">
            {installmentOrders.map((o) => (
              <div key={o.id} className="rounded-3xl gebs-card p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-majorelle-deep">{o.orderNumber} — {o.sellerName}</h3>
                    <p className="text-xs text-cedar-muted">
                      Total: {formatMad(o.totalMad, locale)} · Down paid: {formatMad(o.downPaymentMad, locale)} · {o.installmentMonths} months
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-ivory-sand text-xs text-cedar-muted">
                      <tr>
                        <th className="px-3 py-2 text-start">#</th>
                        <th className="px-3 py-2 text-start">{locale === "ar" ? "تاريخ الاستحقاق" : "Échéance"}</th>
                        <th className="px-3 py-2 text-start">{locale === "ar" ? "المبلغ" : "Montant"}</th>
                        <th className="px-3 py-2 text-start">{locale === "ar" ? "الحالة" : "Statut"}</th>
                        <th className="px-3 py-2 text-end">{locale === "ar" ? "إجراء" : "Action"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ivory-border">
                      {o.installmentSchedule.map((entry) => (
                        <tr key={entry.index}>
                          <td className="px-3 py-2.5 font-bold">{entry.index}</td>
                          <td className="px-3 py-2.5 text-cedar-muted" dir="ltr">{entry.dueDate}</td>
                          <td className="px-3 py-2.5 font-extrabold text-emerald-morocco">{formatMad(entry.amountMad, locale)}</td>
                          <td className="px-3 py-2.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                entry.status === "paid"
                                  ? "bg-emerald-mist text-emerald-morocco"
                                  : entry.status === "due"
                                  ? "bg-terracotta-mist text-terracotta"
                                  : "bg-ivory-sand text-cedar-muted"
                              }`}
                            >
                              {entry.status === "paid" && <CheckCircle2 className="h-3 w-3" />}
                              {entry.status}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-end">
                            {entry.status === "due" && (
                              <button
                                type="button"
                                onClick={() => payInstallmentEntry(o.id, entry.index)}
                                className="rounded-lg bg-majorelle px-3 py-1 text-xs font-bold text-white hover:bg-majorelle-deep"
                              >
                                {locale === "ar" ? "أداء القسط" : "Payer"}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* RFQ TAB */}
        {tab === "rfq" && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <Link href="/rfq" className="rounded-xl bg-majorelle px-4 py-2 text-xs font-bold text-white">
                + {locale === "ar" ? "طلب عرض سعر جديد" : "Nouveau RFQ"}
              </Link>
            </div>
            {rfqs.map((r) => (
              <div key={r.id} className="rounded-2xl gebs-card p-5">
                <div className="flex justify-between gap-2">
                  <h3 className="font-bold text-cedar">{r.title}</h3>
                  <span className="rounded-full bg-brass-mist px-2.5 py-0.5 text-[11px] font-bold text-brass-deep">{r.status}</span>
                </div>
                <p className="mt-1 text-xs text-cedar-muted">Qty: {r.quantity} · Target: {formatMad(r.targetPriceMad, locale)} · Quotes: {r.quotes.length}</p>
              </div>
            ))}
          </div>
        )}

        {/* REVIEWS TAB */}
        {tab === "reviews" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {reviews.map((rev) => (
              <div key={rev.id} className="rounded-2xl gebs-card p-5">
                <div className="flex justify-between">
                  <p className="font-bold text-cedar">{rev.buyerName}</p>
                  <div className="flex">{Array.from({ length: rev.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-brass text-brass" />)}</div>
                </div>
                <p className="mt-2 text-sm text-cedar-muted">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </main>
      <ChatDrawer />
    </div>
  );
}
