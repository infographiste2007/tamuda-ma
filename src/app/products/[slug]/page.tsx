"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  BadgeCheck,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  FlaskConical,
  MapPin,
  MessageSquare,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatDrawer } from "@/components/ChatDrawer";
import { AmazighDivider, MadeInMoroccoBadge } from "@/components/Patterns";
import {
  calculateInstallmentPlan,
  calculateSavingsPercent,
  formatMad,
  getUnitPriceForQty,
  tLoc,
} from "@/lib/utils";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const {
    locale,
    t,
    products,
    sellers,
    reviews,
    addToCart,
    placeSampleOrder,
    openChatWith,
    addReview,
    user,
  } = useApp();

  const product = products.find((p) => p.slug === params.slug) || products[0];
  const seller = sellers.find((s) => s.id === product.sellerId);
  const productReviews = reviews.filter((r) => r.productId === product.id);

  const [qty, setQty] = useState(product.priceTiers[1]?.minQty || product.moq);
  const [paymentMode, setPaymentMode] = useState<"cash" | "installment">(
    product.installment.enabled ? "installment" : "cash"
  );
  const [downPct, setDownPct] = useState(product.installment.downPaymentPercent || 30);
  const [months, setMonths] = useState(product.installment.allowedMonths[1] || 6);
  const [sampleModalOpen, setSampleModalOpen] = useState(false);
  const [sampleCity, setSampleCity] = useState("الدار البيضاء");
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");

  const activeTier = useMemo(() => getUnitPriceForQty(product.priceTiers, qty), [product.priceTiers, qty]);
  const savingsPct = calculateSavingsPercent(product.priceTiers, activeTier.unitPriceMad);
  const subtotalMad = activeTier.unitPriceMad * qty;
  const plan = useMemo(
    () => calculateInstallmentPlan(subtotalMad, downPct, months, product.installment.annualFeePercent),
    [subtotalMad, downPct, months, product.installment.annualFeePercent]
  );

  const handleAdd = (isDraft = false) => {
    addToCart({
      productId: product.id,
      quantity: qty,
      paymentMode,
      installmentMonths: months,
      downPaymentPercent: downPct,
      isDraft,
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addReview({
      productId: product.id,
      sellerId: product.sellerId,
      buyerId: user?.id || "guest-buyer",
      buyerName: user?.fullName || "تاجر معتمد",
      companyName: user?.companyName || "متجر مغربي",
      rating: newRating,
      comment: newComment.trim(),
      verifiedPurchase: true,
    });
    setNewComment("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="mx-auto max-w-7xl flex-1 px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-cedar-muted">
          <Link href="/" className="hover:text-emerald-morocco">{t.navHome}</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-emerald-morocco">{t.navCatalog}</Link>
          <span>/</span>
          <span className="font-bold text-emerald-morocco">{product.sku}</span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT: Gallery + Specs + Seller */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-ivory-border bg-ivory-surface shadow-morocco">
              <div className="relative aspect-[4/3] bg-ivory-sand">
                <img
                  src={product.image}
                  alt={tLoc(product.name, locale)}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 start-3 flex flex-wrap gap-2">
                  {product.madeInMorocco && <MadeInMoroccoBadge label={t.badgeMadeInMorocco} />}
                  {savingsPct > 0 && (
                    <span className="rounded-full bg-terracotta px-3 py-1 text-xs font-bold text-ivory">
                      {t.savePercent} {savingsPct}%
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-ivory-border p-4">
                {product.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-mist px-2.5 py-1 text-[11px] font-bold text-emerald-morocco"
                  >
                    <ShieldCheck className="h-3 w-3" /> {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Seller Card */}
            {seller && (
              <div className="rounded-3xl gebs-card p-5">
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brass/60 font-display text-xl font-bold text-ivory"
                    style={{ backgroundColor: seller.avatarColor }}
                  >
                    {tLoc(seller.companyName, locale).slice(0, 1)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="truncate font-bold text-cedar">{tLoc(seller.companyName, locale)}</h3>
                      <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-morocco" />
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-cedar-muted">
                      <MapPin className="h-3 w-3 text-terracotta" /> {seller.city} · RC: <span dir="ltr">{seller.rcNumber}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold">
                      <span className="inline-flex items-center gap-1 text-brass-deep">
                        <Star className="h-3.5 w-3.5 fill-brass text-brass" /> {seller.rating} ({seller.reviewCount})
                      </span>
                      <span className="text-emerald-morocco">Response {seller.responseRate}%</span>
                      <span className="text-cedar-muted">{seller.yearsActive} yrs</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openChatWith(seller.id, product.id)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-morocco px-4 py-2.5 text-xs font-bold text-ivory transition hover:bg-emerald-deep"
                  >
                    <MessageSquare className="h-4 w-4 text-brass-light" />
                    {t.contactSeller}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSampleModalOpen(true)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brass bg-brass-mist px-4 py-2.5 text-xs font-bold text-emerald-deep transition hover:bg-brass/30"
                  >
                    <FlaskConical className="h-4 w-4 text-terracotta" />
                    {t.requestSample}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Pricing Tiers + Installment Calculator + Actions */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl gebs-card p-6 sm:p-7">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-terracotta">SKU: {product.sku}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-morocco">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {t.inStock} ({product.stock} {tLoc(product.unit, locale)})
                </span>
              </div>

              <h1 className="font-display text-2xl font-bold leading-snug text-emerald-deep sm:text-3xl">
                {tLoc(product.name, locale)}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-cedar-muted">{tLoc(product.description, locale)}</p>

              {/* Tiered Pricing Selector */}
              <div className="mt-6">
                <h2 className="mb-3 text-sm font-bold text-emerald-morocco">{t.tierPricing}</h2>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {product.priceTiers.map((tier) => {
                    const isActive = activeTier.minQty === tier.minQty;
                    return (
                      <button
                        key={tier.minQty}
                        type="button"
                        onClick={() => setQty(tier.minQty)}
                        className={`rounded-2xl border-2 p-3 text-start transition ${
                          isActive
                            ? "border-emerald-morocco bg-emerald-mist shadow-sm"
                            : "border-ivory-border bg-ivory hover:border-brass"
                        }`}
                      >
                        <p className="text-[11px] font-bold text-cedar-muted">
                          {tier.maxQty ? `${tier.minQty} – ${tier.maxQty}` : `${tier.minQty}+`} {tLoc(product.unit, locale)}
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-emerald-morocco">
                          {formatMad(tier.unitPriceMad, locale)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Total */}
              <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-ivory-border bg-ivory p-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-cedar-muted">
                    {t.quantity} ({t.minOrder}: {product.moq})
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(product.moq, q - 50))}
                      className="h-10 w-10 rounded-xl border border-ivory-border bg-ivory-surface text-lg font-bold text-emerald-morocco"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={product.moq}
                      value={qty}
                      onChange={(e) => setQty(Math.max(product.moq, Number(e.target.value) || product.moq))}
                      className="h-10 w-full rounded-xl border border-ivory-border bg-ivory-surface px-3 text-center text-sm font-extrabold text-cedar outline-none focus:border-majorelle"
                    />
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 50)}
                      className="h-10 w-10 rounded-xl border border-ivory-border bg-ivory-surface text-lg font-bold text-emerald-morocco"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-center sm:items-end">
                  <span className="text-xs font-semibold text-cedar-muted">
                    {formatMad(activeTier.unitPriceMad, locale)} × {qty} {tLoc(product.unit, locale)}
                  </span>
                  <span className="font-display text-3xl font-extrabold text-emerald-deep">
                    {formatMad(subtotalMad, locale)}
                  </span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-cedar-muted">
                    <Truck className="h-3.5 w-3.5 text-terracotta" /> {t.leadTime}: {product.leadTimeDays} {t.days}
                  </span>
                </div>
              </div>

              {/* Payment Mode & Installment Calculator */}
              {product.installment.enabled && (
                <div className="mt-6 rounded-2xl border border-majorelle/25 bg-majorelle-mist/60 p-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 font-display text-base font-bold text-majorelle-deep">
                      <CalendarClock className="h-5 w-5 text-majorelle" />
                      {t.installmentCalculator}
                    </h3>
                    <div className="flex rounded-full bg-ivory-surface p-1 border border-ivory-border">
                      <button
                        type="button"
                        onClick={() => setPaymentMode("installment")}
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          paymentMode === "installment" ? "bg-majorelle text-white" : "text-cedar-muted"
                        }`}
                      >
                        {t.navInstallments}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMode("cash")}
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          paymentMode === "cash" ? "bg-emerald-morocco text-ivory" : "text-cedar-muted"
                        }`}
                      >
                        {locale === "ar" ? "نقداً" : "Comptant"}
                      </button>
                    </div>
                  </div>

                  {paymentMode === "installment" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <span className="mb-1.5 block text-xs font-bold text-cedar-muted">{t.downPayment}</span>
                          <div className="flex gap-2">
                            {[25, 30, 40, 50].map((pct) => (
                              <button
                                key={pct}
                                type="button"
                                onClick={() => setDownPct(pct)}
                                className={`flex-1 rounded-xl border py-1.5 text-xs font-bold ${
                                  downPct === pct
                                    ? "border-majorelle bg-majorelle text-white"
                                    : "border-ivory-border bg-ivory-surface text-cedar"
                                }`}
                              >
                                {pct}%
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="mb-1.5 block text-xs font-bold text-cedar-muted">{t.months}</span>
                          <div className="flex gap-2">
                            {product.installment.allowedMonths.map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => setMonths(m)}
                                className={`flex-1 rounded-xl border py-1.5 text-xs font-bold ${
                                  months === m
                                    ? "border-emerald-morocco bg-emerald-morocco text-ivory"
                                    : "border-ivory-border bg-ivory-surface text-cedar"
                                }`}
                              >
                                {m} {t.months}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 rounded-xl border border-ivory-border bg-ivory-surface p-3.5 text-center">
                        <div>
                          <span className="block text-[10px] font-semibold text-cedar-muted">{t.downPayment}</span>
                          <span className="text-sm font-extrabold text-emerald-morocco">{formatMad(plan.downPaymentMad, locale)}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-semibold text-cedar-muted">{t.monthly}</span>
                          <span className="text-sm font-extrabold text-majorelle">{formatMad(plan.monthlyMad, locale)}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-semibold text-cedar-muted">{t.totalPayable}</span>
                          <span className="text-sm font-extrabold text-terracotta">{formatMad(plan.totalPayableMad, locale)}</span>
                        </div>
                      </div>

                      <div className="max-h-36 overflow-y-auto rounded-xl border border-ivory-border bg-ivory-surface">
                        <table className="w-full text-xs">
                          <thead className="bg-ivory-sand text-cedar-muted">
                            <tr>
                              <th className="px-3 py-1.5 text-start">#</th>
                              <th className="px-3 py-1.5 text-start">{locale === "ar" ? "تاريخ الاستحقاق" : "Échéance"}</th>
                              <th className="px-3 py-1.5 text-end">{locale === "ar" ? "المبلغ" : "Montant"}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {plan.schedule.map((row) => (
                              <tr key={row.index} className="border-t border-ivory-border/60">
                                <td className="px-3 py-1.5 font-bold">{row.index}</td>
                                <td className="px-3 py-1.5 text-cedar-muted" dir="ltr">{row.dueDate}</td>
                                <td className="px-3 py-1.5 text-end font-bold text-emerald-morocco">{formatMad(row.amountMad, locale)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Primary CTAs */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleAdd(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-morocco px-6 py-3.5 text-sm font-extrabold text-ivory shadow-morocco transition hover:bg-emerald-deep"
                >
                  <ShoppingCart className="h-4 w-4 text-brass-light" />
                  {t.addToCart}
                </button>
                <button
                  type="button"
                  onClick={() => handleAdd(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-brass bg-ivory-surface px-5 py-3.5 text-sm font-bold text-emerald-morocco transition hover:bg-brass-mist"
                >
                  <Bookmark className="h-4 w-4 text-brass-deep" />
                  {t.saveDraft}
                </button>
                <Link
                  href="/rfq"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-majorelle/40 bg-majorelle-mist px-5 py-3.5 text-sm font-bold text-majorelle transition hover:bg-majorelle hover:text-white"
                >
                  {t.requestQuote}
                </Link>
              </div>
            </div>

            {/* Specs */}
            <div className="rounded-3xl gebs-card p-6">
              <h2 className="font-display mb-4 text-lg font-bold text-emerald-morocco">{t.specs}</h2>
              <div className="divide-y divide-ivory-border">
                {product.specs.map((sp, i) => (
                  <div key={i} className="flex justify-between gap-4 py-2.5 text-sm">
                    <span className="font-semibold text-cedar-muted">{tLoc(sp.key, locale)}</span>
                    <span className="font-bold text-cedar">{tLoc(sp.value, locale)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <AmazighDivider className="my-10" />

        {/* REVIEWS */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-emerald-morocco">
              {t.reviews} ({productReviews.length})
            </h2>
            {productReviews.length === 0 ? (
              <p className="rounded-2xl border border-ivory-border bg-ivory-surface p-5 text-sm text-cedar-muted">
                {locale === "ar" ? "كن أول من يقيّم هذا المنتج بعد الطلب." : "Soyez le premier à laisser un avis."}
              </p>
            ) : (
              productReviews.map((rev) => (
                <div key={rev.id} className="rounded-2xl gebs-card p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-cedar">{rev.buyerName}</p>
                      <p className="text-xs text-cedar-muted">{rev.companyName}</p>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-brass text-brass" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-cedar">{rev.comment}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleReviewSubmit} className="rounded-3xl gebs-card p-6 lg:col-span-5 h-fit">
            <h3 className="font-display mb-4 text-lg font-bold text-emerald-morocco">
              {locale === "ar" ? "أضف تقييمك للمورد" : "Évaluer ce fournisseur"}
            </h3>
            <div className="mb-3 flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} type="button" onClick={() => setNewRating(s)} aria-label={`${s} stars`}>
                  <Star className={`h-6 w-6 ${s <= newRating ? "fill-brass text-brass" : "text-ivory-border"}`} />
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder={locale === "ar" ? "شارك تجربتك مع الجودة والتسليم..." : "Partagez votre expérience B2B..."}
              className="w-full rounded-xl border border-ivory-border bg-ivory p-3 text-sm outline-none focus:border-majorelle"
            />
            <button
              type="submit"
              className="mt-3 w-full rounded-xl bg-emerald-morocco py-2.5 text-sm font-bold text-ivory hover:bg-emerald-deep"
            >
              {locale === "ar" ? "نشر التقييم" : "Publier l'avis"}
            </button>
          </form>
        </section>
      </main>

      {/* Sample Request Modal */}
      {sampleModalOpen && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-emerald-deep/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-brass/60 bg-ivory-surface p-6 shadow-morocco-lg">
            <h3 className="font-display text-xl font-bold text-emerald-morocco">{t.requestSample}</h3>
            <p className="mt-1 text-xs text-cedar-muted">
              {tLoc(product.name, locale)} — {formatMad(product.samplePriceMad, locale)} (+ 65 MAD)
            </p>
            <div className="mt-4">
              <label className="mb-1 block text-xs font-bold text-cedar-muted">
                {locale === "ar" ? "مدينة التوصيل" : "Ville de livraison"}
              </label>
              <input
                type="text"
                value={sampleCity}
                onChange={(e) => setSampleCity(e.target.value)}
                className="w-full rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none"
              />
            </div>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  placeSampleOrder(product.id, sampleCity);
                  setSampleModalOpen(false);
                }}
                className="flex-1 rounded-xl bg-emerald-morocco py-2.5 text-sm font-bold text-ivory hover:bg-emerald-deep"
              >
                {locale === "ar" ? "تأكيد طلب العينة" : "Confirmer l'échantillon"}
              </button>
              <button
                type="button"
                onClick={() => setSampleModalOpen(false)}
                className="rounded-xl border border-ivory-border px-4 py-2.5 text-sm font-bold text-cedar-muted"
              >
                {locale === "ar" ? "إلغاء" : "Annuler"}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <ChatDrawer />
    </div>
  );
}
