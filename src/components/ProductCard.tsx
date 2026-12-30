"use client";

import React from "react";
import Link from "next/link";
import { BadgeCheck, CalendarClock, MapPin, Star } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { Product } from "@/lib/types";
import { calculateInstallmentPlan, calculateSavingsPercent, formatMad, tLoc } from "@/lib/utils";
import { MadeInMoroccoBadge } from "./Patterns";

export function ProductCard({ product }: { product: Product }) {
  const { locale, t, sellers } = useApp();
  const seller = sellers.find((s) => s.id === product.sellerId);
  const lowestTier = Math.min(...product.priceTiers.map((pt) => pt.unitPriceMad));
  const highestTier = Math.max(...product.priceTiers.map((pt) => pt.unitPriceMad));
  const savings = calculateSavingsPercent(product.priceTiers, lowestTier);
  const moqTotal = highestTier * product.moq;
  const quickPlan = product.installment.enabled
    ? calculateInstallmentPlan(
        Math.max(moqTotal, product.installment.minOrderMad),
        product.installment.downPaymentPercent,
        product.installment.allowedMonths[1] || 6,
        product.installment.annualFeePercent
      )
    : null;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl gebs-card gebs-card-hover"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-sand">
        <img
          src={product.image}
          alt={tLoc(product.name, locale)}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5">
          {product.madeInMorocco ? (
            <MadeInMoroccoBadge label={t.badgeMadeInMorocco} />
          ) : (
            <span className="rounded-full bg-cedar/80 px-2.5 py-1 text-[11px] font-bold text-ivory">
              {product.originCity}
            </span>
          )}
          {savings > 0 && (
            <span className="rounded-full bg-terracotta px-2.5 py-1 text-[11px] font-bold text-ivory shadow-sm">
              -{savings}%
            </span>
          )}
        </div>
        {product.installment.enabled && (
          <div className="absolute bottom-2.5 start-2.5 inline-flex items-center gap-1 rounded-full border border-brass/50 bg-ivory-surface/95 px-2.5 py-1 text-[11px] font-bold text-emerald-morocco shadow-sm backdrop-blur-sm">
            <CalendarClock className="h-3.5 w-3.5 text-majorelle" />
            {t.installmentAvailable} · {product.installment.downPaymentPercent}%
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] text-cedar-muted">
          <span className="inline-flex items-center gap-1 truncate font-medium">
            <MapPin className="h-3 w-3 shrink-0 text-terracotta" />
            {product.originCity}
          </span>
          <span className="inline-flex items-center gap-0.5 font-bold text-brass-deep">
            <Star className="h-3 w-3 fill-brass text-brass" />
            {product.rating || 4.8}
          </span>
        </div>

        <h3 className="font-display mb-2 line-clamp-2 text-base font-bold leading-snug text-cedar group-hover:text-emerald-morocco">
          {tLoc(product.name, locale)}
        </h3>

        <div className="mb-3 rounded-xl border border-ivory-border bg-ivory p-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="block text-[10px] font-semibold text-cedar-muted">{t.fromPrice}</span>
              <span className="text-lg font-extrabold text-emerald-morocco">{formatMad(lowestTier, locale)}</span>
              <span className="ms-1 text-[11px] text-cedar-muted">{t.perUnit}</span>
            </div>
            <div className="text-end">
              <span className="block text-[10px] font-semibold text-cedar-muted">{t.minOrder}</span>
              <span className="text-xs font-bold text-terracotta">
                {product.moq} {tLoc(product.unit, locale)}
              </span>
            </div>
          </div>
          {quickPlan && (
            <div className="mt-1.5 flex items-center justify-between border-t border-ivory-border/80 pt-1.5 text-[11px] text-majorelle">
              <span>
                {product.installment.allowedMonths[1] || 6} {t.months}
              </span>
              <span className="font-bold">
                ~{formatMad(quickPlan.monthlyMad, locale)} {t.monthly}
              </span>
            </div>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-ivory-border/70 pt-2.5 text-xs">
          <span className="inline-flex items-center gap-1 truncate font-semibold text-cedar-muted">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-emerald-morocco" />
            <span className="truncate">{tLoc(seller?.companyName, locale)}</span>
          </span>
          <span className="shrink-0 font-bold text-majorelle">
            {product.priceTiers.length}{" "}
            {locale === "ar" ? "شرائح" : locale === "fr" ? "paliers" : locale === "es" ? "tramos" : locale === "tzm" ? "ⵉⵙⵡⵉⵔⵏ" : "tiers"}
          </span>
        </div>
      </div>
    </Link>
  );
}
