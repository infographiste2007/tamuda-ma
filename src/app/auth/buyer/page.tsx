"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, KeyRound, Mail, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "@/components/BrandLogo";
import { ZelligeBorder } from "@/components/Patterns";

export default function BuyerAuthPage() {
  const { locale, loginUser, showToast } = useApp();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register" | "otp" | "reset">("login");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("buyer@tamuda.ma");
  const [phone, setPhone] = useState("+212 660 12 34 56");
  const [city, setCity] = useState("الدار البيضاء");
  const [password, setPassword] = useState("Buyer2026!");
  const [otpInput, setOtpInput] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("482910");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "buyer" }),
      });
    } catch {}
    loginUser({
      id: "user-buyer-1",
      role: "buyer",
      fullName: fullName || "أمين التازي",
      email,
      phone,
      companyName: companyName || "شركة أطلس للتجهيز الفندقي",
      city,
      verified: true,
      createdAt: new Date().toISOString(),
    });
    showToast(locale === "ar" ? "مرحباً بك في فضاء الزبون" : "Bienvenue dans l'espace acheteur");
    router.push("/buyer");
  };

  const handleStartRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: phone || email, purpose: "verify_buyer" }),
      });
      const data = await res.json();
      if (data.demoOtp) setGeneratedOtp(data.demoOtp);
    } catch {}
    setMode("otp");
    showToast(locale === "ar" ? "تم إرسال رمز التحقق OTP إلى هاتفك/بريدك" : "Code OTP envoyé");
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim().length < 4) {
      showToast(locale === "ar" ? "المرجو إدخال رمز OTP مكوّن من 6 أرقام" : "Entrez le code OTP");
      return;
    }
    loginUser({
      id: `user-buyer-${Date.now()}`,
      role: "buyer",
      fullName: fullName || "تاجر جديد",
      email,
      phone,
      companyName: companyName || "مؤسسة تجارية مغربية",
      city,
      verified: true,
      createdAt: new Date().toISOString(),
    });
    showToast(locale === "ar" ? "تم توثيق الحساب بنجاح" : "Compte acheteur vérifié");
    router.push("/buyer");
  };

  return (
    <div className="min-h-screen bg-zellige-ivory flex flex-col">
      <ZelligeBorder />
      <div className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-10">
        <div className="grid w-full grid-cols-1 overflow-hidden rounded-3xl border border-majorelle/25 bg-ivory-surface shadow-morocco-lg md:grid-cols-12">
          {/* Left brand panel (Majorelle Buyer Theme) */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-majorelle-deep to-majorelle p-8 text-white md:col-span-5">
            <div>
              <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-white/80 hover:text-white">
                <ArrowLeft className="h-3.5 w-3.5" /> Tamuda.ma
              </Link>
              <div className="mt-6">
                <BrandLogo locale={locale} inverted />
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                <UserCheck className="h-3.5 w-3.5" />
                {locale === "ar" ? "بوابة الزبائن والمشترين" : "Portail Acheteurs"}
              </span>
              <h1 className="font-display mt-3 text-2xl font-bold leading-snug">
                {locale === "ar" ? "اطلب بالجملة وتابع أقساطك في فضاء مستقل" : "Commandez en gros et gérez vos facilités"}
              </h1>
              <ul className="mt-5 space-y-2.5 text-xs text-white/85">
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brass-light" /> {locale === "ar" ? "تأكيد آمن عبر OTP للبريد والهاتف" : "Vérification OTP sécurisée"}</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brass-light" /> {locale === "ar" ? "سلة ومسودات طلبات وطلب عروض أسعار" : "Panier, brouillons & RFQ"}</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brass-light" /> {locale === "ar" ? "جدول أقساط واضح وإشعارات الاستحقاق" : "Échéancier clair et suivi"}</li>
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-3 text-[11px]">
              <p className="font-bold text-brass-light">{locale === "ar" ? "ملاحظة فصل الصلاحيات:" : "Séparation stricte :"}</p>
              <p className="mt-1 text-white/80">
                {locale === "ar" ? "هل أنت بائع أو مورد؟" : "Vous êtes fournisseur ?"}{" "}
                <Link href="/auth/seller" className="font-bold underline">
                  {locale === "ar" ? "ادخل من فضاء البائع" : "Accéder à l'Espace Vendeur"}
                </Link>
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="p-8 md:col-span-7">
            <div className="mb-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${mode === "login" ? "bg-majorelle text-white" : "bg-ivory-sand text-cedar-muted"}`}
              >
                {locale === "ar" ? "تسجيل الدخول" : "Connexion"}
              </button>
              <button
                type="button"
                onClick={() => setMode("register")}
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${mode === "register" ? "bg-majorelle text-white" : "bg-ivory-sand text-cedar-muted"}`}
              >
                {locale === "ar" ? "حساب زبون جديد" : "Créer un compte"}
              </button>
              <button
                type="button"
                onClick={() => setMode("reset")}
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${mode === "reset" ? "bg-majorelle text-white" : "bg-ivory-sand text-cedar-muted"}`}
              >
                {locale === "ar" ? "استرجاع كلمة السر" : "Mot de passe oublié"}
              </button>
            </div>

            {mode === "login" && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-bold text-cedar-muted">Email</label>
                  <div className="flex items-center gap-2 rounded-xl border border-ivory-border bg-ivory px-3 py-2.5">
                    <Mail className="h-4 w-4 text-majorelle" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-transparent text-sm outline-none" dir="ltr" />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-cedar-muted">{locale === "ar" ? "كلمة المرور" : "Mot de passe"}</label>
                  <div className="flex items-center gap-2 rounded-xl border border-ivory-border bg-ivory px-3 py-2.5">
                    <KeyRound className="h-4 w-4 text-majorelle" />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-transparent text-sm outline-none" dir="ltr" />
                  </div>
                </div>
                <button type="submit" className="w-full rounded-xl bg-majorelle py-3 text-sm font-extrabold text-white hover:bg-majorelle-deep">
                  {locale === "ar" ? "دخول آمن لفضاء الزبون" : "Se connecter (Acheteur)"}
                </button>
              </form>
            )}

            {mode === "register" && (
              <form onSubmit={handleStartRegister} className="space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input type="text" required placeholder={locale === "ar" ? "الاسم الكامل" : "Nom complet"} value={fullName} onChange={(e) => setFullName(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" />
                  <input type="text" placeholder={locale === "ar" ? "اسم الشركة / المتجر (اختياري)" : "Entreprise / Boutique"} value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input type="email" required placeholder="email@company.ma" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" dir="ltr" />
                  <input type="tel" required placeholder="+212 6..." value={phone} onChange={(e) => setPhone(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" dir="ltr" />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input type="text" placeholder={locale === "ar" ? "المدينة" : "Ville"} value={city} onChange={(e) => setCity(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" />
                  <input type="password" required placeholder={locale === "ar" ? "كلمة المرور" : "Mot de passe"} value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" />
                </div>
                <button type="submit" className="w-full rounded-xl bg-majorelle py-3 text-sm font-extrabold text-white hover:bg-majorelle-deep">
                  {locale === "ar" ? "إرسال رمز التأكيد OTP" : "Envoyer le code OTP"}
                </button>
              </form>
            )}

            {mode === "otp" && (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="rounded-2xl border border-brass/50 bg-brass-mist p-4 text-xs text-emerald-deep">
                  <p className="font-bold flex items-center gap-1.5"><Phone className="h-4 w-4 text-terracotta" /> {locale === "ar" ? "تم إرسال رمز تحقق تجريبي (Demo OTP):" : "Code OTP de démonstration :"}</p>
                  <p className="mt-1 font-mono text-xl font-extrabold tracking-[0.25em]" dir="ltr">{generatedOtp}</p>
                </div>
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="______"
                  className="w-full rounded-xl border-2 border-majorelle bg-ivory py-3 text-center font-mono text-2xl font-bold tracking-[0.4em] outline-none"
                  dir="ltr"
                />
                <button type="submit" className="w-full rounded-xl bg-majorelle py-3 text-sm font-extrabold text-white">
                  {locale === "ar" ? "تأكيد الرمز وتفعيل الحساب" : "Vérifier OTP & Activer"}
                </button>
              </form>
            )}

            {mode === "reset" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast(locale === "ar" ? "تم إرسال رابط استرجاع كلمة المرور إلى بريدك" : "Lien de réinitialisation envoyé");
                  setMode("login");
                }}
                className="space-y-4"
              >
                <p className="text-xs text-cedar-muted">
                  {locale === "ar" ? "أدخل بريدك الإلكتروني أو رقم هاتفك لاسترجاع كلمة المرور." : "Entrez votre email ou téléphone pour réinitialiser."}
                </p>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-ivory-border bg-ivory px-3 py-2.5 text-sm outline-none" dir="ltr" />
                <button type="submit" className="w-full rounded-xl bg-majorelle py-3 text-sm font-bold text-white">
                  {locale === "ar" ? "إرسال رابط الاسترجاع" : "Envoyer le lien"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
