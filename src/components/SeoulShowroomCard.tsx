"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO, SHOWROOM_CHECKLIST } from "@/data/site";
import { useLang } from "@/components/Providers";

export function SeoulShowroomCard({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useLang();

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-700">
          <MapPin className="h-3.5 w-3.5" />
          <span>
            {t(
              "Seoul Office & Showroom",
              "Офис и шоурум в Сеуле",
              "مكتب ومعرض سيول"
            )}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          {t(
            "Visit Our Dongdaemun Parts Office",
            "Посетите наш офис в Тондэмуне",
            "زيارة مكتبنا في دونغ ديمون"
          )}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
          <span className="ltr-val font-medium text-slate-800">
            {COMPANY_INFO.address}
          </span>
          <br />
          <span className="text-xs text-slate-500">
            {COMPANY_INFO.addressNote[lang]}
          </span>
        </p>

        <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {t("Business Hours", "Часы работы", "ساعات العمل")}
            </span>
            <span className="tabular-nums font-bold text-slate-900">
              {COMPANY_INFO.businessHours[lang]}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2">
            <span className="font-semibold text-slate-500">
              {t("Sample Inspection", "Осмотр образцов", "فحص العينات")}
            </span>
            <span className="font-bold text-slate-900">
              {COMPANY_INFO.consultationNote[lang]}
            </span>
          </div>
        </div>

        {!compact && (
          <div className="mt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {t(
                "Helpful to Bring for Faster Review",
                "Что взять с собой для быстрого подбора",
                "يفضل إحضار ما يلي لتسريع المراجعة"
              )}
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
              {SHOWROOM_CHECKLIST.map((item) => (
                <li key={item.en} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-5 space-y-2.5">
        <div className="grid grid-cols-3 gap-2" dir="ltr">
          <a
            href={COMPANY_INFO.googleMapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2 py-2 text-[11px] font-bold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-50"
          >
            <span>Google</span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>
          <a
            href={COMPANY_INFO.naverMapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2 py-2 text-[11px] font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
          >
            <span>Naver Map</span>
            <ExternalLink className="h-3 w-3 text-emerald-600" />
          </a>
          <a
            href={COMPANY_INFO.kakaoMapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2 py-2 text-[11px] font-bold text-amber-900 transition-colors hover:bg-amber-100"
          >
            <span>Kakao Map</span>
            <ExternalLink className="h-3 w-3 text-amber-700" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t("Book via WhatsApp", "Запись в WhatsApp", "احجز عبر واتساب")}</span>
          </a>
          <Link
            href="/support#showroom"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-800"
          >
            <span>{t("Directions & Prep", "Маршрут и детали", "الاتجاهات والتفاصيل")}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
