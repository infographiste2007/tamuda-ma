"use client";

import React, { useState } from "react";
import { CalendarClock, CheckCircle2, FileText, MapPin, Send } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatDrawer } from "@/components/ChatDrawer";
import { formatMad, tLoc } from "@/lib/utils";

export default function RfqPage() {
  const { locale, t, categories, rfqs, submitRfq, user } = useApp();

  const [title, setTitle] = useState("");
  const [categorySlug, setCategorySlug] = useState("construction");
  const [quantity, setQuantity] = useState(500);
  const [targetPriceMad, setTargetPriceMad] = useState(200);
  const [deliveryCity, setDeliveryCity] = useState("طنجة");
  const [installmentRequested, setInstallmentRequested] = useState(true);
  const [details, setDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    submitRfq({
      buyerId: user?.id || "user-buyer-1",
      buyerName: user?.fullName || "أمين التازي",
      buyerCompany: user?.companyName || "شركة أطلس للتجهيز الفندقي",
      title: title.trim(),
      categorySlug,
      quantity,
      targetPriceMad,
      deliveryCity,
      installmentRequested,
      details: details.trim(),
    });
    setTitle("");
    setDetails("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="mx-auto max-w-7xl flex-1 px-4 py-10">
        <div className="mb-8 rounded-3xl bg-zellige-subtle p-7 text-ivory shadow-morocco">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brass px-3 py-1 text-xs font-extrabold text-emerald-deep">
            <FileText className="h-3.5 w-3.5" /> Request for Quotation (RFQ)
          </span>
          <h1 className="font-display mt-3 text-3xl font-bold text-ivory">{t.navRfq}</h1>
          <p className="mt-1.5 max-w-2xl text-sm text-ivory/80">
            {locale === "ar"
              ? "انشر مواصفات الكمية التي تحتاجها وسيتنافس الموردون المغاربة المعتمدون لإرسال أفضل العروض مع إمكانية التقسيط."
              : "Publiez votre besoin et recevez des devis compétitifs de nos fournisseurs marocains vérifiés."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl gebs-card p-6 lg:col-span-5 h-fit">
            <h2 className="font-display text-xl font-bold text-emerald-morocco">
              {locale === "ar" ? "نموذج طلب عرض سعر جديد" : "Nouvel appel d'offres"}
            </h2>
            <div>
              <label className="mb-1 block text-xs font-bold text-cedar-muted">
                {locale === "ar" ? "عنوان الطلبية" : "Titre de la demande"}
              </label>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={locale === "ar" ? "مثال: 1000 قارورة زيت أركان للتصدير" : "Ex : 1000 flacons d'huile d'argan"}
                className="w-full rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none focus:border-majorelle"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-cedar-muted">{t.allCategories}</label>
                <select
                  value={categorySlug}
                  onChange={(e) => setCategorySlug(e.target.value)}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>{tLoc(c.name, locale)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-cedar-muted">{locale === "ar" ? "المدينة" : "Ville"}</label>
                <input
                  type="text"
                  value={deliveryCity}
                  onChange={(e) => setDeliveryCity(e.target.value)}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-cedar-muted">{t.quantity}</label>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-cedar-muted">
                  {locale === "ar" ? "السعر المستهدف (د.م)" : "Prix cible (MAD)"}
                </label>
                <input
                  type="number"
                  min={1}
                  value={targetPriceMad}
                  onChange={(e) => setTargetPriceMad(Number(e.target.value))}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 rounded-xl border border-majorelle/25 bg-majorelle-mist/60 px-3 py-2.5 text-xs font-bold text-majorelle">
              <input
                type="checkbox"
                checked={installmentRequested}
                onChange={(e) => setInstallmentRequested(e.target.checked)}
                className="accent-[#1A4EC7]"
              />
              <CalendarClock className="h-4 w-4" />
              {locale === "ar" ? "أطلب إمكانية الدفع بالتقسيط (30% + أقساط)" : "Souhaite une facilité de paiement"}
            </label>

            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={locale === "ar" ? "أضف المواصفات، التغليف أو شهادات التصدير المطلوبة..." : "Précisez vos exigences qualité et délais..."}
              className="w-full rounded-xl border border-ivory-border bg-ivory p-3 text-sm outline-none focus:border-majorelle"
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-morocco py-3 text-sm font-extrabold text-ivory transition hover:bg-emerald-deep"
            >
              <Send className="h-4 w-4 text-brass-light" />
              {locale === "ar" ? "إرسال طلب عرض السعر" : "Publier le RFQ"}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-emerald-morocco">
              {locale === "ar" ? "طلبات عروض الأسعار النشطة" : "Appels d'offres actifs"} ({rfqs.length})
            </h2>
            {rfqs.map((r) => (
              <div key={r.id} className="rounded-3xl gebs-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-cedar">{r.title}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-cedar-muted">
                      <span>{r.buyerCompany}</span>
                      <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3 text-terracotta" /> {r.deliveryCity}</span>
                      <span>{r.createdAt}</span>
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      r.status === "quoted"
                        ? "bg-emerald-mist text-emerald-morocco"
                        : "bg-brass-mist text-brass-deep"
                    }`}
                  >
                    {r.status === "quoted" ? `${r.quotes.length} quotes` : "Open"}
                  </span>
                </div>

                <p className="mt-3 text-sm text-cedar-muted">{r.details}</p>

                <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold">
                  <span className="rounded-xl bg-ivory px-3 py-1.5 text-emerald-morocco">
                    {t.quantity}: {r.quantity}
                  </span>
                  <span className="rounded-xl bg-ivory px-3 py-1.5 text-terracotta">
                    Target: {formatMad(r.targetPriceMad, locale)}
                  </span>
                  {r.installmentRequested && (
                    <span className="rounded-xl bg-majorelle-mist px-3 py-1.5 text-majorelle">
                      {t.installmentAvailable}
                    </span>
                  )}
                </div>

                {r.quotes.length > 0 && (
                  <div className="mt-4 space-y-2 border-t border-ivory-border pt-3">
                    {r.quotes.map((q) => (
                      <div key={q.id} className="rounded-2xl bg-emerald-mist/60 p-3 text-xs">
                        <div className="flex items-center justify-between font-bold text-emerald-deep">
                          <span className="flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {q.sellerName}</span>
                          <span>{formatMad(q.unitPriceMad, locale)} / unit · {q.leadTimeDays}d</span>
                        </div>
                        <p className="mt-1 text-cedar-muted">{q.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <ChatDrawer />
    </div>
  );
}
