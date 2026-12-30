"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Globe2,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Star,
  Store,
  Truck,
  UserCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmartSearch } from "@/components/SmartSearch";
import { ProductCard } from "@/components/ProductCard";
import { ChatDrawer } from "@/components/ChatDrawer";
import { AmazighDivider, GebsCorner, MadeInMoroccoBadge, ZelligeBorder } from "@/components/Patterns";
import { calculateInstallmentPlan, formatMad, tLoc } from "@/lib/utils";

export default function HomePage() {
  const { locale, dir, t, categories, products, sellers, openChatWith } = useApp();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  // Quick interactive installment preview on Home
  const [simAmount, setSimAmount] = useState(30000);
  const [simMonths, setSimMonths] = useState(6);
  const simPlan = calculateInstallmentPlan(simAmount, 30, simMonths, 0);

  const approvedSellers = sellers.filter((s) => s.verificationStatus === "approved");
  const featuredProducts = products.filter((p) => p.status === "active");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION — Tangier / Tetouan Bab Hawah Showcase */}
        <section className="relative overflow-hidden bg-emerald-deep text-ivory">
          <div className="absolute inset-0">
            <img
              src="/images/hero-tangier.jpg"
              alt="Tamuda Moroccan B2B Showroom"
              className="h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-emerald-deep/80 to-emerald-deep/55" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:py-20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8 animate-fade-up">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brass/50 bg-emerald-deep/70 px-4 py-1.5 text-xs font-bold text-brass-light backdrop-blur-sm">
                  <span className="font-tifinagh text-sm">ⵣ</span>
                  <span>{t.heroEyebrow}</span>
                </div>

                <h1 className="font-display mb-4 text-3xl font-bold leading-tight text-ivory sm:text-5xl lg:text-[52px]">
                  {t.heroTitle}
                </h1>

                <p className="mb-7 max-w-2xl text-sm leading-relaxed text-ivory/85 sm:text-base">
                  {t.heroSubtitle}
                </p>

                {/* Smart Search Prominent */}
                <SmartSearch />

                {/* Trending pills */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-brass-light">{t.popularSearches}</span>
                  {[
                    { ar: "زليج فاسي", fr: "Zellige Fès", q: "zellige" },
                    { ar: "زيت زيتون", fr: "Huile d'olive", q: "olive" },
                    { ar: "طاقة شمسية", fr: "Solaire 550W", q: "solar" },
                    { ar: "أركان للتصدير", fr: "Argan bio", q: "argan" },
                  ].map((tag) => (
                    <Link
                      key={tag.q}
                      href={`/products?q=${tag.q}`}
                      className="rounded-full border border-ivory/25 bg-ivory/10 px-3 py-1 font-medium text-ivory transition hover:border-brass hover:bg-brass hover:text-emerald-deep"
                    >
                      {locale === "ar" ? tag.ar : tag.fr}
                    </Link>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-extrabold text-emerald-deep shadow-brass transition hover:bg-brass-light"
                  >
                    {t.heroCtaPrimary}
                    <ArrowIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/rfq"
                    className="inline-flex items-center gap-2 rounded-xl border border-ivory/40 bg-ivory/10 px-6 py-3 text-sm font-bold text-ivory backdrop-blur-sm transition hover:border-brass hover:bg-ivory/20"
                  >
                    {t.heroCtaSecondary}
                  </Link>
                </div>
              </div>

              {/* Bab Hawah Framed Highlight Card */}
              <div className="hidden lg:col-span-4 lg:block">
                <div className="relative overflow-hidden morocco-arch border-2 border-brass/80 bg-ivory p-2 shadow-morocco-lg">
                  <img
                    src="/images/hero-tangier.jpg"
                    alt="Bab Hawah Arch"
                    className="morocco-arch h-[360px] w-full object-cover"
                  />
                  <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-brass/50 bg-emerald-deep/90 p-3.5 text-ivory backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <MadeInMoroccoBadge label={t.badgeMadeInMorocco} />
                      <span className="font-tifinagh text-sm text-brass-light">ⵜⴰⵎⵓⴷⴰ</span>
                    </div>
                    <p className="mt-2 text-xs text-ivory/85">
                      {locale === "ar"
                        ? "دفع مرن: 30% دفعة أولى + 6 أشهر بدون فوائد على الطلبيات المعتمدة."
                        : "Facilité B2B : 30% d'acompte + 6 mois sans frais sur sélection."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-brass/25 pt-7 sm:grid-cols-4">
              {[
                { val: "1,240+", label: t.heroStatSuppliers },
                { val: "3,019+", label: t.heroStatProducts },
                { val: "12 / 75", label: t.heroStatCities },
                { val: "30%", label: t.heroStatInstallment },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-ivory/15 bg-ivory/5 p-3.5 backdrop-blur-sm">
                  <p className="font-display text-2xl font-bold text-brass-light sm:text-3xl">{stat.val}</p>
                  <p className="mt-1 text-xs text-ivory/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <ZelligeBorder />
        </section>

        {/* MADE IN MOROCCO RIBBON */}
        <section className="border-b border-ivory-border bg-ivory-surface py-4">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-xs font-bold text-emerald-morocco">
            <span className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-terracotta" />
              {locale === "ar" ? "موثوق بالسجل التجاري والبطاقة الوطنية (RC · ICE · CIN)" : "Vendeurs vérifiés (RC · ICE · CIN)"}
            </span>
            <span className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-majorelle" />
              {locale === "ar" ? "تقسيط واضح بعقد رقمي وجدول أقساط" : "Facilité transparente avec échéancier"}
            </span>
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-brass-deep" />
              {locale === "ar" ? "شحن وطني وتصدير من طنجة المتوسط" : "Livraison Maroc & Export Tanger Med"}
            </span>
            <span className="flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-emerald-morocco" />
              <span>AR · FR · ⵜⴰⵎⴰⵣⵉⵖⵜ · EN · ES</span>
            </span>
          </div>
        </section>

        {/* WHOLESALE CATEGORIES */}
        <section className="mx-auto max-w-7xl px-4 py-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-emerald-morocco sm:text-3xl">
                {t.sectionsCategories}
              </h2>
              <p className="mt-1 text-sm text-cedar-muted">{t.sectionsCategoriesSub}</p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-majorelle hover:underline"
            >
              {t.viewAll}
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl gebs-card gebs-card-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ivory-sand">
                  <img
                    src={cat.image}
                    alt={tLoc(cat.name, locale)}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/75 via-transparent to-transparent" />
                  <span
                    className="absolute bottom-2.5 start-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-ivory"
                    style={{ backgroundColor: cat.accentColor }}
                  >
                    {cat.productCount} {locale === "ar" ? "منتج" : "SKUs"}
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="font-display text-sm font-bold text-cedar group-hover:text-emerald-morocco sm:text-base">
                    {tLoc(cat.name, locale)}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] text-cedar-muted">{tLoc(cat.description, locale)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <AmazighDivider className="py-2" />

        {/* BULK DEALS GRID */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-emerald-morocco sm:text-3xl">
                {t.sectionsBulkDeals}
              </h2>
              <p className="mt-1 text-sm text-cedar-muted">{t.sectionsBulkDealsSub}</p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-morocco/20 bg-emerald-mist px-4 py-2 text-xs font-bold text-emerald-morocco hover:bg-emerald-morocco hover:text-ivory transition"
            >
              {t.viewAll}
              <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featuredProducts.slice(0, 7).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* INSTALLMENT SPOTLIGHT SECTION */}
        <section className="bg-zellige-ivory py-14 border-y border-ivory-border">
          <div className="mx-auto max-w-7xl px-4">
            <div className="relative overflow-hidden rounded-3xl border border-brass/50 bg-ivory-surface p-6 shadow-morocco sm:p-10">
              <GebsCorner position="tl" />
              <GebsCorner position="tr" />
              <GebsCorner position="bl" />
              <GebsCorner position="br" />

              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-majorelle-mist px-3 py-1 text-xs font-bold text-majorelle">
                    <CalendarClock className="h-3.5 w-3.5" />
                    {t.installmentAvailable}
                  </span>
                  <h2 className="font-display mt-3 text-2xl font-bold text-emerald-morocco sm:text-3xl">
                    {t.sectionsInstallment}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-cedar-muted">
                    {t.sectionsInstallmentSub}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                    {[
                      { num: "30%", label: t.downPayment },
                      { num: "3 / 6 / 12", label: t.months },
                      { num: "0%", label: locale === "ar" ? "فوائد على المختار" : "Frais sélection" },
                    ].map((b) => (
                      <div key={b.label} className="rounded-2xl border border-ivory-border bg-ivory p-3">
                        <p className="font-display text-xl font-bold text-terracotta">{b.num}</p>
                        <p className="mt-1 text-[11px] font-semibold text-cedar-muted">{b.label}</p>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/products?installment=true"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-majorelle px-5 py-3 text-sm font-bold text-white transition hover:bg-majorelle-deep"
                  >
                    {t.viewAll}
                    <ArrowIcon className="h-4 w-4" />
                  </Link>
                </div>

                {/* Live quick simulator */}
                <div className="lg:col-span-6">
                  <div className="rounded-2xl border border-emerald-morocco/20 bg-emerald-deep p-6 text-ivory shadow-morocco">
                    <h3 className="font-display mb-4 text-lg font-bold text-brass-light">
                      {t.installmentCalculator}
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <div className="mb-1.5 flex justify-between text-xs">
                          <span className="text-ivory/80">{locale === "ar" ? "قيمة الطلبية:" : "Montant commande:"}</span>
                          <span className="font-bold text-brass-light">{formatMad(simAmount, locale)}</span>
                        </div>
                        <input
                          type="range"
                          min={10000}
                          max={200000}
                          step={5000}
                          value={simAmount}
                          onChange={(e) => setSimAmount(Number(e.target.value))}
                          className="w-full accent-[#C69749]"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        {[3, 6, 12].map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setSimMonths(m)}
                            className={`flex-1 rounded-xl border py-2 text-xs font-bold transition ${
                              simMonths === m
                                ? "border-brass bg-brass text-emerald-deep"
                                : "border-ivory/25 bg-ivory/10 text-ivory hover:border-brass/70"
                            }`}
                          >
                            {m} {t.months}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-3 rounded-xl bg-emerald-morocco/80 p-4 border border-brass/25">
                        <div>
                          <span className="text-[11px] text-ivory/75">{t.downPayment} (30%)</span>
                          <p className="text-lg font-extrabold text-ivory">{formatMad(simPlan.downPaymentMad, locale)}</p>
                        </div>
                        <div className="text-end">
                          <span className="text-[11px] text-brass-light">{t.monthly}</span>
                          <p className="text-xl font-extrabold text-brass-light">{formatMad(simPlan.monthlyMad, locale)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED MOROCCAN SELLERS */}
        <section className="mx-auto max-w-7xl px-4 py-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-emerald-morocco sm:text-3xl">
                {t.sectionsSellers}
              </h2>
              <p className="mt-1 text-sm text-cedar-muted">{t.sectionsSellersSub}</p>
            </div>
            <Link href="/auth/seller" className="text-sm font-bold text-terracotta hover:underline">
              {locale === "ar" ? "سجّل كمورد معتمد ←" : "Devenir vendeur vérifié →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {approvedSellers.map((seller) => (
              <div key={seller.id} className="flex flex-col rounded-2xl gebs-card gebs-card-hover p-5">
                <div className="mb-3 flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brass/60 text-lg font-bold text-ivory shadow-sm"
                    style={{ backgroundColor: seller.avatarColor }}
                  >
                    <span className="font-display">{tLoc(seller.companyName, locale).slice(0, 1)}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-cedar">{tLoc(seller.companyName, locale)}</h3>
                    <p className="flex items-center gap-1 text-xs text-cedar-muted">
                      <MapPin className="h-3 w-3 text-terracotta" />
                      {seller.city}
                    </p>
                  </div>
                </div>

                <div className="mb-3 flex flex-wrap gap-1.5 text-[10px] font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-mist px-2 py-0.5 text-emerald-morocco">
                    <BadgeCheck className="h-3 w-3" /> {t.verifiedSupplier}
                  </span>
                  {seller.exportReady && (
                    <span className="rounded-full bg-majorelle-mist px-2 py-0.5 text-majorelle">
                      {t.exportReady}
                    </span>
                  )}
                </div>

                <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-ivory p-2.5 text-xs">
                  <div>
                    <span className="block text-[10px] text-cedar-soft">
                      {locale === "ar" ? "التقييم" : locale === "fr" ? "Note" : locale === "es" ? "Nota" : "Rating"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-brass-deep">
                      <Star className="h-3 w-3 fill-brass text-brass" /> {seller.rating} ({seller.reviewCount})
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-cedar-soft">
                      {locale === "ar" ? "الاستجابة" : locale === "fr" ? "Réponse" : locale === "es" ? "Respuesta" : "Response"}
                    </span>
                    <span className="font-bold text-emerald-morocco">{seller.responseRate}%</span>
                  </div>
                </div>

                <div className="mt-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openChatWith(seller.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-morocco px-3 py-2 text-xs font-bold text-ivory transition hover:bg-emerald-deep"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-brass-light" />
                    {t.contactSeller}
                  </button>
                  <span className="rounded-xl border border-ivory-border px-2.5 py-2 text-[10px] font-bold text-cedar-muted">
                    {seller.yearsActive} {locale === "ar" ? "س" : locale === "fr" ? "ans" : "y"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEPARATE PORTALS SHOWCASE */}
        <section className="mx-auto max-w-7xl px-4 pb-6">
          <div className="mb-6 text-center">
            <span className="font-tifinagh text-sm text-brass-deep">ⵣ ⵜⴰⵎⵓⴷⴰ</span>
            <h2 className="font-display mt-1 text-2xl font-bold text-emerald-morocco">
              {locale === "ar" ? "ثلاث بوابات منفصلة بصلاحيات مستقلة" : "Trois portails totalement indépendants"}
            </h2>
            <p className="mt-1 text-sm text-cedar-muted">{t.separatePortalNotice}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Link
              href="/buyer"
              className="group rounded-2xl border border-majorelle/25 bg-majorelle-mist/70 p-6 transition hover:border-majorelle hover:shadow-morocco"
            >
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-majorelle text-white">
                <UserCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-majorelle-deep">{t.portalBuyer}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-cedar-muted">
                {locale === "ar"
                  ? "سلة وسلافات الطلبات، طلب عرض سعر (RFQ)، تتبع الشحن، محفوظات التقسيط وجدول الأقساط وتقييم الموردين."
                  : "Panier, brouillons, devis RFQ, suivi livraison, échéancier facilité et avis vendeurs."}
              </p>
            </Link>

            <Link
              href="/seller"
              className="group rounded-2xl border border-emerald-morocco/25 bg-emerald-mist/80 p-6 transition hover:border-emerald-morocco hover:shadow-morocco"
            >
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-morocco text-brass-light">
                <Store className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-emerald-deep">{t.portalSeller}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-cedar-muted">
                {locale === "ar"
                  ? "تسجيل بالسجل التجاري والبطاقة الوطنية، نشر منتجات بالجملة، إدارة المخزون والأسعار المتدرجة، إحصائيات ومحفظة مالية."
                  : "Onboarding RC/CIN, publication gros, gestion stock & paliers, analytics et portefeuille."}
              </p>
            </Link>

            <Link
              href="/admin"
              className="group rounded-2xl border border-terracotta/25 bg-terracotta-mist/70 p-6 transition hover:border-terracotta hover:shadow-morocco"
            >
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta text-ivory">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-terracotta-deep">{t.portalAdmin}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-cedar-muted">
                {locale === "ar"
                  ? "لوحة إدارة عامة بالعربية والفرنسية لمراجعة وثائق البائعين واعتماد الحسابات والإشراف على التقسيط."
                  : "Console d'administration AR/FR : validation KYC vendeurs, supervision commandes et facilités."}
              </p>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <ChatDrawer />
    </div>
  );
}
