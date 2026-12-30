"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "@/components/BrandLogo";

export default function AdminAuthPage() {
  const { locale, loginUser, showToast } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("admin@tamuda.ma");
  const [password, setPassword] = useState("TamudaAdmin2026!");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "admin" }),
      });
    } catch {}
    loginUser({
      id: "user-admin-1",
      role: "admin",
      fullName: "إدارة تمودة العامة",
      email,
      phone: "+212 539 00 00 01",
      city: "تطوان",
      verified: true,
      createdAt: new Date().toISOString(),
    });
    showToast(locale === "ar" ? "تم تسجيل دخول الإدارة العامة" : "Connexion Admin réussie");
    router.push("/admin");
  };

  return (
    <div className="min-h-screen bg-[#07241B] flex items-center justify-center p-4 text-ivory">
      <div className="w-full max-w-md rounded-3xl border border-terracotta/50 bg-[#0B3327] p-8 shadow-morocco-lg">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-brass-light hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Tamuda.ma
        </Link>
        <div className="mt-5">
          <BrandLogo locale={locale} inverted />
        </div>
        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-terracotta px-3 py-1 text-xs font-bold text-ivory">
          <ShieldCheck className="h-3.5 w-3.5" /> الإدارة العامة / Administration
        </div>
        <h1 className="font-display mt-3 text-2xl font-bold">Console de Gouvernance</h1>
        <p className="mt-1 text-xs text-ivory/70">Accès réservé à l&apos;équipe de validation Tamuda.ma (AR / FR).</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-brass/30 bg-[#07241B] px-3.5 py-2.5 text-sm text-ivory outline-none focus:border-brass"
            dir="ltr"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-brass/30 bg-[#07241B] px-3.5 py-2.5 text-sm text-ivory outline-none focus:border-brass"
            dir="ltr"
          />
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta py-3 text-sm font-extrabold text-ivory transition hover:bg-terracotta-deep"
          >
            <Lock className="h-4 w-4" />
            {locale === "ar" ? "دخول آمن للإدارة" : "Connexion sécurisée"}
          </button>
        </form>
      </div>
    </div>
  );
}
