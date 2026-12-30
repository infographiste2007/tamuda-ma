import type { InstallmentEntry, Locale, LocalizedText, PriceTier } from "./types";

export function tLoc(text: LocalizedText | undefined, locale: Locale): string {
  if (!text) return "";
  return text[locale] || text.ar || text.fr || text.en || "";
}

export function formatMad(amount: number, locale: Locale = "ar"): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  const formatted = new Intl.NumberFormat(locale === "ar" ? "ar-MA" : locale === "es" ? "es-ES" : locale === "en" ? "en-US" : "fr-MA", {
    maximumFractionDigits: 0,
  }).format(safe);
  if (locale === "ar") return `${formatted} د.م`;
  return `${formatted} MAD`;
}

export function getUnitPriceForQty(tiers: PriceTier[], qty: number): PriceTier {
  const sorted = [...tiers].sort((a, b) => a.minQty - b.minQty);
  let matched = sorted[0];
  for (const tier of sorted) {
    if (qty >= tier.minQty && (tier.maxQty === null || qty <= tier.maxQty)) {
      matched = tier;
    } else if (qty >= tier.minQty) {
      matched = tier;
    }
  }
  return matched;
}

export function calculateSavingsPercent(tiers: PriceTier[], currentUnitPrice: number): number {
  const highest = Math.max(...tiers.map((t) => t.unitPriceMad));
  if (!highest || currentUnitPrice >= highest) return 0;
  return Math.round(((highest - currentUnitPrice) / highest) * 100);
}

export function calculateInstallmentPlan(
  totalMad: number,
  downPaymentPercent: number,
  months: number,
  annualFeePercent = 0,
  startDate?: Date
): {
  downPaymentMad: number;
  financedMad: number;
  feeMad: number;
  monthlyMad: number;
  totalPayableMad: number;
  schedule: InstallmentEntry[];
} {
  const downPaymentMad = Math.round((totalMad * downPaymentPercent) / 100);
  const principal = Math.max(0, totalMad - downPaymentMad);
  const feeMad = Math.round((principal * annualFeePercent * (months / 12)) / 100);
  const financedMad = principal + feeMad;
  const monthlyMad = months > 0 ? Math.ceil(financedMad / months) : financedMad;
  const base = startDate ? new Date(startDate) : new Date("2026-12-30T12:00:00Z");

  const schedule: InstallmentEntry[] = [];
  for (let i = 1; i <= months; i++) {
    const due = new Date(base);
    due.setMonth(due.getMonth() + i);
    const amount = i === months ? Math.max(0, financedMad - monthlyMad * (months - 1)) : monthlyMad;
    schedule.push({
      index: i,
      dueDate: due.toISOString().slice(0, 10),
      amountMad: amount,
      status: i === 1 ? "due" : "upcoming",
    });
  }

  return {
    downPaymentMad,
    financedMad,
    feeMad,
    monthlyMad,
    totalPayableMad: downPaymentMad + financedMad,
    schedule,
  };
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function getLocaleDir(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
