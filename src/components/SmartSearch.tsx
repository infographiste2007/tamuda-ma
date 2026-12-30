"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { formatMad, tLoc } from "@/lib/utils";

export function SmartSearch({ compact = false }: { compact?: boolean }) {
  const { locale, t, categories, products } = useApp();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => {
        if (category !== "all" && p.categorySlug !== category) return false;
        return [p.name.ar, p.name.fr, p.name.en, p.name.es, p.name.tzm, p.originCity, p.sku]
          .join(" ")
          .toLowerCase()
          .includes(q);
      })
      .slice(0, 5);
  }, [query, category, products]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "all") params.set("category", category);
    router.push(`/products${params.toString() ? `?${params.toString()}` : ""}`);
    setFocused(false);
  };

  return (
    <div className="relative w-full">
      <form
        onSubmit={handleSearch}
        className={`flex flex-col gap-2 rounded-2xl border-2 border-brass/70 bg-ivory-surface p-1.5 shadow-morocco-lg sm:flex-row sm:items-center ${
          compact ? "" : "sm:p-2"
        }`}
      >
        <div className="flex items-center gap-2 border-b border-ivory-border px-2 pb-1.5 sm:w-48 sm:border-b-0 sm:border-e sm:pb-0">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label={t.allCategories}
            className="w-full bg-transparent text-xs font-bold text-emerald-morocco outline-none"
          >
            <option value="all">{t.allCategories}</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {tLoc(cat.name, locale)}
              </option>
            ))}
          </select>
        </div>

        <div className="relative flex flex-1 items-center gap-2 px-2">
          <Search className="h-4 w-4 shrink-0 text-terracotta" />
          <input
            type="text"
            value={query}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full bg-transparent py-2 text-sm text-cedar placeholder:text-cedar-soft outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-morocco px-5 py-2.5 text-sm font-bold text-ivory transition hover:bg-emerald-deep"
        >
          <Sparkles className="h-4 w-4 text-brass-light" />
          {t.searchButton}
        </button>
      </form>

      {/* Instant dropdown */}
      {focused && suggestions.length > 0 && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-ivory-border bg-ivory-surface shadow-morocco-lg">
          {suggestions.map((item) => {
            const minP = Math.min(...item.priceTiers.map((pt) => pt.unitPriceMad));
            return (
              <button
                key={item.id}
                type="button"
                onMouseDown={() => router.push(`/products/${item.slug}`)}
                className="flex w-full items-center gap-3 border-b border-ivory-border/60 px-4 py-2.5 text-start transition last:border-b-0 hover:bg-ivory"
              >
                <img src={item.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-cedar">{tLoc(item.name, locale)}</p>
                  <p className="text-[11px] text-cedar-muted">
                    {item.originCity} · {t.fromPrice} <span className="font-bold text-emerald-morocco">{formatMad(minP, locale)}</span>
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-brass-deep" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
