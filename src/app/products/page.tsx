"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarClock, Filter, SlidersHorizontal, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { SmartSearch } from "@/components/SmartSearch";
import { ChatDrawer } from "@/components/ChatDrawer";
import { tLoc } from "@/lib/utils";

function CatalogContent() {
  const { locale, t, categories, products } = useApp();
  const params = useSearchParams();

  const initialCat = params.get("category") || "all";
  const initialQ = params.get("q") || "";
  const initialInst = params.get("installment") === "true";
  const initialMade = params.get("madeInMorocco") === "true";

  const [category, setCategory] = useState(initialCat);
  const [query, setQuery] = useState(initialQ);
  const [installmentOnly, setInstallmentOnly] = useState(initialInst);
  const [madeInMorocco, setMadeInMorocco] = useState(initialMade);
  const [sort, setSort] = useState<"featured" | "price_asc" | "moq_asc">("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => p.status === "active");
    if (category !== "all") list = list.filter((p) => p.categorySlug === category);
    if (installmentOnly) list = list.filter((p) => p.installment.enabled);
    if (madeInMorocco) list = list.filter((p) => p.madeInMorocco);
    if (q) {
      list = list.filter((p) =>
        [p.name.ar, p.name.fr, p.name.en, p.name.es, p.name.tzm, p.originCity, p.sku, p.categorySlug]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }
    if (sort === "price_asc") {
      list = [...list].sort(
        (a, b) =>
          Math.min(...a.priceTiers.map((pt) => pt.unitPriceMad)) -
          Math.min(...b.priceTiers.map((pt) => pt.unitPriceMad))
      );
    } else if (sort === "moq_asc") {
      list = [...list].sort((a, b) => a.moq - b.moq);
    }
    return list;
  }, [products, category, query, installmentOnly, madeInMorocco, sort]);

  return (
    <main className="mx-auto max-w-7xl flex-1 px-4 py-8">
      <div className="mb-8 rounded-3xl bg-zellige-subtle p-6 text-ivory shadow-morocco sm:p-8">
        <h1 className="font-display text-2xl font-bold text-brass-light sm:text-3xl">
          {t.navCatalog} — Tamuda.ma
        </h1>
        <p className="mt-1 mb-5 text-sm text-ivory/80">{t.sectionsBulkDealsSub}</p>
        <SmartSearch compact />
      </div>

      {/* Filters toolbar */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-ivory-border bg-ivory-surface p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-terracotta" />
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
              category === "all"
                ? "bg-emerald-morocco text-ivory"
                : "bg-ivory-sand text-cedar hover:bg-emerald-mist"
            }`}
          >
            {t.allCategories}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.slug)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                category === cat.slug
                  ? "bg-emerald-morocco text-ivory"
                  : "bg-ivory-sand text-cedar hover:bg-emerald-mist"
              }`}
            >
              {tLoc(cat.name, locale)}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-majorelle/30 bg-majorelle-mist px-3 py-1.5 text-xs font-bold text-majorelle">
            <input
              type="checkbox"
              checked={installmentOnly}
              onChange={(e) => setInstallmentOnly(e.target.checked)}
              className="accent-[#1A4EC7]"
            />
            <CalendarClock className="h-3.5 w-3.5" />
            {t.installmentAvailable}
          </label>

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-morocco/30 bg-emerald-mist px-3 py-1.5 text-xs font-bold text-emerald-morocco">
            <input
              type="checkbox"
              checked={madeInMorocco}
              onChange={(e) => setMadeInMorocco(e.target.checked)}
              className="accent-[#0E4D3B]"
            />
            <Sparkles className="h-3.5 w-3.5" />
            {t.badgeMadeInMorocco}
          </label>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-ivory-border bg-ivory px-3 py-1.5 text-xs">
            <SlidersHorizontal className="h-3.5 w-3.5 text-cedar-muted" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="bg-transparent font-bold text-cedar outline-none"
            >
              <option value="featured">{locale === "ar" ? "الأكثر تميزاً" : "En vedette"}</option>
              <option value="price_asc">{locale === "ar" ? "الأقل سعراً" : "Prix croissant"}</option>
              <option value="moq_asc">{locale === "ar" ? "أقل كمية طلب" : "MOQ le plus bas"}</option>
            </select>
          </div>
        </div>
      </div>

      {query && (
        <div className="mb-4 flex items-center gap-2 text-sm text-cedar-muted">
          <span>{locale === "ar" ? `نتائج البحث عن "${query}":` : `Résultats pour "${query}" :`}</span>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="text-xs font-bold text-terracotta underline"
          >
            {locale === "ar" ? "مسح" : "Effacer"}
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-ivory-border bg-ivory-surface p-12 text-center">
          <p className="font-display text-xl font-bold text-emerald-morocco">
            {locale === "ar" ? "لم يتم العثور على منتجات مطابقة" : "Aucun produit trouvé"}
          </p>
          <p className="mt-2 text-sm text-cedar-muted">
            {locale === "ar" ? "جرّب تغيير الفئة أو أرسل طلب عرض سعر خاص (RFQ)." : "Essayez un autre filtre ou publiez un RFQ."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ProductsCatalogPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Suspense fallback={<div className="flex-1 p-12 text-center text-sm text-cedar-muted">Loading catalog...</div>}>
        <CatalogContent />
      </Suspense>
      <Footer />
      <ChatDrawer />
    </div>
  );
}
