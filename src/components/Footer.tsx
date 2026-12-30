"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LOCALES } from "@/lib/i18n";
import { BrandLogo } from "./BrandLogo";
import { AmazighDivider, ZelligeBorder } from "./Patterns";

export function Footer() {
  const { locale, setLocale, t } = useApp();

  return (
    <footer className="mt-16 bg-zellige-subtle text-ivory">
      <ZelligeBorder />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo locale={locale} inverted />
            <p className="text-sm leading-relaxed text-ivory/80">{t.footerTagline}</p>
            <div className="flex flex-wrap gap-1.5">
              {LOCALES.map((loc) => (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => setLocale(loc.code)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                    locale === loc.code
                      ? "border-brass bg-brass text-emerald-deep"
                      : "border-brass/35 text-ivory/80 hover:border-brass"
                  }`}
                >
                  {loc.native}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display mb-4 text-lg font-bold text-brass-light">{t.footerLinksPlatform}</h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/products" className="hover:text-brass-light">{t.navCatalog}</Link></li>
              <li><Link href="/products?installment=true" className="hover:text-brass-light">{t.navInstallments}</Link></li>
              <li><Link href="/rfq" className="hover:text-brass-light">{t.navRfq}</Link></li>
              <li><Link href="/products?madeInMorocco=true" className="hover:text-brass-light">{t.badgeMadeInMorocco}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display mb-4 text-lg font-bold text-brass-light">{t.footerLinksPortals}</h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/buyer" className="hover:text-brass-light">{t.portalBuyer}</Link></li>
              <li><Link href="/auth/buyer" className="hover:text-brass-light">Login / OTP — Buyer</Link></li>
              <li><Link href="/seller" className="hover:text-brass-light">{t.portalSeller}</Link></li>
              <li><Link href="/auth/seller" className="hover:text-brass-light">KYC / RC — Seller</Link></li>
              <li><Link href="/admin" className="hover:text-brass-light">{t.portalAdmin}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display mb-4 text-lg font-bold text-brass-light">{t.footerLinksLegal}</h3>
            <div className="space-y-3 text-sm text-ivory/80">
              <p className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" />
                <span>{t.separatePortalNotice}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-brass-light" />
                <span>Tanger · Tétouan · Casablanca · Maroc</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brass-light" />
                <span dir="ltr">contact@tamuda.ma</span>
              </p>
            </div>
          </div>
        </div>

        <AmazighDivider dark className="my-8" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-ivory/70 sm:flex-row">
          <p>{t.footerRights}</p>
          <p className="font-tifinagh text-brass-light">ⵜⴰⵎⵓⴷⴰ · ⵣ · ⵟⴰⵏⵊⴰ · ⵜⵉⵟⵟⴰⵡⵉⵏ</p>
        </div>
      </div>
    </footer>
  );
}
