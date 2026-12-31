"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, FileDown, CheckCircle2, Mail, MessageCircle, Loader2 } from "lucide-react";
import { CATALOG_ENDPOINT, COMPANY_INFO } from "@/data/site";
import { useLang } from "@/components/Providers";

interface CatalogDownloadModalProps {
  catalogTitle: string | null;
  onClose: () => void;
}

export function CatalogDownloadModal({
  catalogTitle,
  onClose,
}: CatalogDownloadModalProps) {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<null | "sent" | "handoff">(null);

  if (!catalogTitle) return null;

  const displayCatalogTitle =
    catalogTitle === "APC Piston Catalog (PDF)"
      ? t(
          "APC Piston Catalog (PDF)",
          "Каталог поршней APC (PDF)",
          "كتالوج مكابس APC (PDF)"
        )
      : catalogTitle === "KPR & HDR Ring Catalog / List (PDF)"
      ? t(
          "KPR & HDR Ring Catalog (PDF)",
          "Каталог колец KPR и HDR (PDF)",
          "كتالوج حلقات KPR و HDR (PDF)"
        )
      : catalogTitle;

  const summary = `Catalog Request: ${catalogTitle}\nName: ${name}\nCompany: ${company}\nEmail: ${email}\nCountry: ${country}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;

    if (CATALOG_ENDPOINT) {
      setLoading(true);
      try {
        const res = await fetch(CATALOG_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ catalogTitle, name, company, email, country }),
        });
        setMode(res.ok ? "sent" : "handoff");
      } catch {
        setMode("handoff");
      } finally {
        setLoading(false);
      }
      return;
    }

    setMode("handoff");
  };

  const resetAndClose = () => {
    setMode(null);
    setName("");
    setCompany("");
    setEmail("");
    setCountry("");
    setAgreed(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Request ${catalogTitle}`}
    >
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={resetAndClose}
      />

      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 bg-[#0F172A] px-6 py-4 text-white">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">
              {t("PDF Catalog Request", "Запрос каталога PDF", "طلب كتالوج PDF")}
            </p>
            <h3 className="mt-0.5 font-display text-lg font-bold">
              {displayCatalogTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close download modal"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {mode ? (
            <div className="text-center">
              <div
                className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
                  mode === "sent"
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {mode === "sent" ? (
                  <CheckCircle2 className="h-6 w-6" />
                ) : (
                  <Mail className="h-6 w-6" />
                )}
              </div>
              <h4 className="mt-3 font-display text-lg font-bold text-slate-900">
                {mode === "sent"
                  ? t(
                      "Catalog Request Received",
                      "Запрос получен",
                      "تم استلام طلب الكتالوج"
                    )
                  : t(
                      "Send Request Directly to Receive PDF",
                      "Отправьте запрос на Email / WhatsApp",
                      "أرسل الطلب مباشرة لاستلام PDF"
                    )}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {mode === "sent"
                  ? t(
                      `Our export desk will send the latest ${catalogTitle} edition to ${email}.`,
                      `Мы вышлем актуальную версию ${catalogTitle} на ${email}.`,
                      `سنرسل أحدث نسخة من ${catalogTitle} إلى ${email}.`
                    )
                  : t(
                      "PDF editions are shared directly by our sales desk to ensure you receive the latest size & OEM updates.",
                      "Актуальные версии PDF высылаются менеджером с последними обновлениями OEM и размеров.",
                      "يتم إرسال ملفات PDF مباشرة لضمان حصولك على أحدث المقاسات وأرقام OEM."
                    )}
              </p>

              {mode === "handoff" && (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                      `[K-MAX Catalog Request] ${catalogTitle}`
                    )}&body=${encodeURIComponent(summary)}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{t("Open Email", "Email", "البريد")}</span>
                  </a>
                  <a
                    href={`https://wa.me/82222149398?text=${encodeURIComponent(summary)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              )}

              <button
                type="button"
                onClick={resetAndClose}
                className="mt-4 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t("Close Window", "Закрыть", "إغلاق")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <p className="text-xs leading-relaxed text-slate-600">
                {t(
                  "Enter your details to request the latest reference sheet covering Hyundai, Kia & GM Daewoo engines and oversize options.",
                  "Заполните данные для получения актуального каталога по двигателям Hyundai, Kia и GM Daewoo.",
                  "أدخل بياناتك لطلب أحدث كتالوج لمحركات هيونداي وكيا وGM دايو والمقاسات الزائدة."
                )}
              </p>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t("Full Name *", "Ваше имя *", "الاسم الكامل *")}
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex / Tariq"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t("Company Name *", "Компания *", "اسم الشركة *")}
                </label>
                <input
                  required
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Global Auto Parts Trading"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t("Business Email *", "Email *", "البريد الإلكتروني *")}
                  </label>
                  <input
                    required
                    dir="ltr"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="buyer@company.com"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t("Country *", "Страна *", "الدولة *")}
                  </label>
                  <input
                    required
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="UAE / KZ"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 text-[11px] text-slate-600">
                <input
                  required
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300"
                />
                <span>
                  {t("I agree to the ", "Я согласен(на) с ", "أوافق على ")}
                  <Link href="/privacy" className="font-semibold text-blue-600 hover:underline">
                    {t("Privacy Policy", "Политикой конфиденциальности", "سياسة الخصوصية")}
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FileDown className="h-4 w-4" />
                )}
                <span>{t("Request PDF Catalog", "Запросить PDF", "اطلب كتالوج PDF")}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
