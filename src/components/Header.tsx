"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Globe2,
  Menu,
  ShieldCheck,
  ShoppingBag,
  Store,
  UserCheck,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LOCALES } from "@/lib/i18n";
import { BrandLogo } from "./BrandLogo";
import { ZelligeBorder } from "./Patterns";

export function Header() {
  const { locale, setLocale, t, cart, user } = useApp();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cart.filter((c) => !c.isDraft).length;

  const navLinks = [
    { href: "/", label: t.navHome },
    { href: "/products", label: t.navCatalog },
    { href: "/products?installment=true", label: t.navInstallments },
    { href: "/rfq", label: t.navRfq },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-ivory-border bg-ivory-surface/95 backdrop-blur-md">
      <ZelligeBorder />
      {/* Top authentic Moroccan ribbon + Language Switcher */}
      <div className="bg-emerald-deep text-ivory">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-flex h-5 items-center rounded bg-terracotta px-2 text-[10px] font-bold text-ivory">
              {t.badgeMadeInMorocco}
            </span>
            <span className="hidden text-ivory/85 sm:inline">{t.topRibbon}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Globe2 className="h-3.5 w-3.5 text-brass-light" />
            <div className="flex items-center rounded-full border border-brass/30 bg-emerald-morocco/80 p-0.5">
              {LOCALES.map((loc) => (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => setLocale(loc.code)}
                  title={loc.native}
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold transition ${
                    locale === loc.code
                      ? "bg-brass text-emerald-deep shadow-sm"
                      : "text-ivory/80 hover:text-ivory"
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="shrink-0" aria-label="Tamuda.ma Home">
          <BrandLogo locale={locale} />
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-emerald-mist text-emerald-morocco"
                    : "text-cedar hover:bg-ivory-sand hover:text-emerald-morocco"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Separate Portals Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/buyer"
            className="inline-flex items-center gap-1.5 rounded-full border border-majorelle/25 bg-majorelle-mist px-3.5 py-1.5 text-xs font-bold text-majorelle transition hover:bg-majorelle hover:text-white"
          >
            <UserCheck className="h-3.5 w-3.5" />
            {user?.role === "buyer" ? user.fullName.split(" ")[0] : t.portalBuyer}
            {cartCount > 0 && (
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-terracotta px-1 text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            href="/seller"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-morocco/30 bg-emerald-morocco px-3.5 py-1.5 text-xs font-bold text-ivory transition hover:bg-emerald-deep"
          >
            <Store className="h-3.5 w-3.5 text-brass-light" />
            {t.portalSeller}
          </Link>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1 rounded-full border border-ivory-border bg-ivory-sand px-2.5 py-1.5 text-xs font-semibold text-cedar-muted transition hover:border-brass hover:text-emerald-morocco"
            title={t.portalAdmin}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{t.portalAdmin}</span>
          </Link>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/buyer"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory-border bg-ivory-sand text-emerald-morocco"
            aria-label="Buyer Cart"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -end-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory-border bg-ivory-surface text-emerald-morocco"
            aria-label="Menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-ivory-border bg-ivory-surface px-4 py-4 md:hidden animate-fade-up">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-cedar hover:bg-ivory-sand"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2 border-t border-ivory-border pt-4">
            <Link
              href="/buyer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-majorelle px-4 py-2.5 text-sm font-bold text-white"
            >
              <UserCheck className="h-4 w-4" />
              {t.portalBuyer} ({cartCount})
            </Link>
            <Link
              href="/seller"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-morocco px-4 py-2.5 text-sm font-bold text-ivory"
            >
              <Store className="h-4 w-4 text-brass-light" />
              {t.portalSeller}
            </Link>
            <Link
              href="/admin"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-ivory-border bg-ivory-sand px-4 py-2.5 text-sm font-semibold text-cedar"
            >
              <Building2 className="h-4 w-4 text-terracotta" />
              {t.portalAdmin}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
