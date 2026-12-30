"use client";

import React, { useState } from "react";
import { MessageSquare, Send, ShieldCheck, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { tLoc } from "@/lib/utils";

export function ChatDrawer() {
  const {
    locale,
    chatOpen,
    closeChat,
    activeSellerIdForChat,
    activeProductIdForChat,
    sellers,
    conversations,
    sendMessage,
  } = useApp();
  const [text, setText] = useState("");

  if (!chatOpen || !activeSellerIdForChat) return null;

  const seller = sellers.find((s) => s.id === activeSellerIdForChat);
  const conv = conversations.find((c) => c.sellerId === activeSellerIdForChat);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(activeSellerIdForChat, text, "buyer", activeProductIdForChat || undefined);
    setText("");
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-end bg-emerald-deep/40 backdrop-blur-[2px] sm:p-5">
      <div className="flex h-[520px] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-brass/50 bg-ivory-surface shadow-morocco-lg sm:rounded-3xl animate-fade-up">
        {/* Header */}
        <div className="flex items-center justify-between bg-emerald-morocco px-4 py-3 text-ivory">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brass/60 bg-emerald-deep text-brass-light">
              <MessageSquare className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{tLoc(seller?.companyName, locale) || "مورد تمودة"}</p>
              <p className="flex items-center gap-1 text-[11px] text-brass-light">
                <ShieldCheck className="h-3 w-3" />
                {seller?.city} · {seller?.responseRate}% response
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeChat}
            className="rounded-full p-1.5 text-ivory/80 transition hover:bg-emerald-deep hover:text-ivory"
            aria-label="Close chat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-3 overflow-y-auto bg-zellige-ivory p-4">
          {!conv || conv.messages.length === 0 ? (
            <div className="rounded-2xl border border-ivory-border bg-ivory-surface p-4 text-center text-xs text-cedar-muted">
              {locale === "ar"
                ? "ابدأ المحادثة المباشرة مع البائع للاستفسار عن الأسعار، العينات، أو خطة التقسيط."
                : "Démarrez la discussion directe avec le fournisseur pour négocier les tarifs ou facilités."}
            </div>
          ) : (
            conv.messages.map((m) => {
              const isBuyer = m.senderRole === "buyer";
              return (
                <div key={m.id} className={`flex flex-col ${isBuyer ? "items-end" : "items-start"}`}>
                  <span className="mb-1 text-[10px] font-semibold text-cedar-soft">{m.senderName}</span>
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm shadow-sm ${
                      isBuyer
                        ? "bg-emerald-morocco text-ivory rounded-ee-sm"
                        : "border border-ivory-border bg-ivory-surface text-cedar rounded-es-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Quick prompts */}
        <div className="flex gap-1.5 overflow-x-auto border-t border-ivory-border bg-ivory px-3 py-2">
          {(locale === "ar"
            ? ["هل يتوفر التقسيط على 6 أشهر؟", "أريد عرض سعر لـ 500 قطعة", "هل يمكن طلب عينة؟"]
            : ["Facilité 6 mois possible ?", "Devis pour 500 unités", "Commander un échantillon ?"]
          ).map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setText(chip)}
              className="shrink-0 rounded-full border border-ivory-border bg-ivory-surface px-2.5 py-1 text-[11px] font-semibold text-emerald-morocco hover:border-brass"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-ivory-border bg-ivory-surface p-3">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={locale === "ar" ? "اكتب رسالتك للمورد..." : "Écrire au fournisseur..."}
            className="flex-1 rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none focus:border-majorelle"
          />
          <button
            type="submit"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-majorelle text-white transition hover:bg-majorelle-deep"
            aria-label="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
