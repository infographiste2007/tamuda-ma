"use client";

import React from "react";
import type { Locale } from "@/lib/types";

interface BrandLogoProps {
  locale?: Locale;
  variant?: "auto" | "ar" | "latin" | "icon";
  inverted?: boolean;
  className?: string;
}

export function BrandLogo({ locale = "ar", variant = "auto", inverted = false, className = "" }: BrandLogoProps) {
  const showArabic = variant === "ar" || (variant === "auto" && locale === "ar");
  const showTifinagh = variant === "auto" && locale === "tzm";

  const iconBg = inverted ? "#FBF7F0" : "#0E4D3B";
  const archFill = inverted ? "#0E4D3B" : "#FBF7F0";
  const tStroke = inverted ? "#FBF7F0" : "#0E4D3B";
  const wordColor = inverted ? "text-ivory" : "text-emerald-morocco";
  const subColor = inverted ? "text-brass-light" : "text-brass-deep";

  const archSvg = (
    <svg viewBox="0 0 64 64" className="h-11 w-11 shrink-0" aria-hidden="true">
      <rect x="0" y="0" width="64" height="64" rx="15" fill={iconBg} />
      <rect x="3" y="3" width="58" height="58" rx="13" stroke="#C69749" strokeWidth="1.2" strokeOpacity="0.65" fill="none" />
      {/* Corner zellige accents */}
      <path d="M9 9 H14 L9 14 Z" fill="#C69749" />
      <path d="M55 9 H50 L55 14 Z" fill="#C69749" />
      <path d="M9 55 H14 L9 50 Z" fill="#C69749" />
      <path d="M55 55 H50 L55 50 Z" fill="#C69749" />
      {/* Bab Hawah pointed horseshoe arch */}
      <path
        d="M17 53 L17 34 C17 22.5 23.5 15 32 10 C40.5 15 47 22.5 47 34 L47 53 Z"
        fill={archFill}
        stroke="#C69749"
        strokeWidth="2"
      />
      <path
        d="M21.5 51 L21.5 34.5 C21.5 26 26 20 32 15.8 C38 20 42.5 26 42.5 34.5 L42.5 51"
        stroke="#B84A39"
        strokeWidth="1.2"
        strokeDasharray="2 2"
        fill="none"
      />
      {/* Woven geometric T + Majorelle keystone dot */}
      <path d="M24.5 30 H39.5 M32 30 V47 M27.5 47 H36.5" stroke={tStroke} strokeWidth="3.2" strokeLinecap="square" />
      <circle cx="32" cy="23.5" r="2.2" fill="#1A4EC7" />
    </svg>
  );

  if (variant === "icon") {
    return archSvg;
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {archSvg}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-0.5">
          {showArabic ? (
            <span className={`font-ar-display text-2xl font-bold tracking-tight ${wordColor}`}>تمودة</span>
          ) : showTifinagh ? (
            <span className={`font-tifinagh text-xl font-bold ${wordColor}`}>ⵜⴰⵎⵓⴷⴰ</span>
          ) : (
            <span className={`font-lat-display text-2xl font-bold tracking-tight ${wordColor}`}>Tamuda</span>
          )}
          <span className="font-lat-body text-sm font-extrabold text-terracotta">.ma</span>
        </div>
        <span className={`mt-1 text-[10px] font-semibold tracking-wider ${subColor}`}>
          {showArabic ? "ⵜⴰⵎⵓⴷⴰ · جملة وتقسيط" : showTifinagh ? "ⵣ ⴰⴳⴰⴷⴰⵣ ⵏ ⵜⵓⴳⵜ" : "ⵣ GROS & FACILITÉ"}
        </span>
      </div>
    </div>
  );
}
