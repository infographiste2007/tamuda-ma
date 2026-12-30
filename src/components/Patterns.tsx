import React from "react";

export function AmazighDivider({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const line = dark ? "bg-brass/40" : "bg-ivory-border";
  const accent = dark ? "text-brass-light" : "text-terracotta";
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-16 sm:w-28 ${line}`} />
      <span className="flex items-center gap-1.5 text-xs tracking-widest">
        <span className="text-brass">◆</span>
        <span className={`font-tifinagh text-sm font-bold ${accent}`}>ⵣ</span>
        <span className="text-brass">◆</span>
      </span>
      <span className={`h-px w-16 sm:w-28 ${line}`} />
    </div>
  );
}

export function ZelligeBorder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-2 w-full bg-atlas-carpet opacity-90 ${className}`}
      aria-hidden="true"
    />
  );
}

export function MadeInMoroccoBadge({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-emerald-morocco/20 bg-emerald-morocco px-2.5 py-1 text-[11px] font-bold text-ivory shadow-sm ${className}`}
    >
      <span className="inline-block h-2 w-2 rounded-full bg-terracotta ring-2 ring-brass/70" />
      {label}
    </span>
  );
}

export function GebsCorner({ position = "tl" }: { position?: "tl" | "tr" | "bl" | "br" }) {
  const posClass = {
    tl: "top-0 left-0",
    tr: "top-0 right-0 rotate-90",
    bl: "bottom-0 left-0 -rotate-90",
    br: "bottom-0 right-0 rotate-180",
  }[position];
  return (
    <svg
      viewBox="0 0 28 28"
      className={`pointer-events-none absolute h-6 w-6 text-brass/60 ${posClass}`}
      aria-hidden="true"
    >
      <path d="M2 2 H20 L16 6 H6 V16 L2 20 Z" fill="currentColor" opacity="0.55" />
      <rect x="6" y="6" width="5" height="5" transform="rotate(45 8.5 8.5)" fill="#B84A39" opacity="0.6" />
    </svg>
  );
}
