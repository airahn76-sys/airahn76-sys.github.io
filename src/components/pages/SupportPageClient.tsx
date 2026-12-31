"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SeoulShowroomCard } from "@/components/SeoulShowroomCard";
import { COMPANY_INFO } from "@/data/site";
import { useLang } from "@/components/Providers";

export function SupportPageClient() {
  const { lang, t } = useLang();

  const steps = [
    {
      step: "1",
      title: t(
        "Send OEM List, Engine or Photo",
        "Отправьте OEM, двигатель или фото",
        "أرسل قائمة OEM أو المحرك أو الصورة"
      ),
      desc: t(
        "Share part numbers, required sizes (STD / +0.25 / +0.50), or part photos via our Quote List / RFQ.",
        "Укажите номера, нужные размеры (STD / +0.25 / +0.50) или фото деталей через форму запроса.",
        "شارك أرقام القطع والمقاسات المطلوبة (STD / +0.25 / +0.50) أو صور القطع عبر نموذج التسعير."
      ),
    },
    {
      step: "2",
      title: t(
        "Confirm Stock, Sizes & Quote",
        "Подтвердим наличие, размеры и цену",
        "تأكيد التوفر والمقاسات والسعر"
      ),
      desc: t(
        "Our desk verifies availability, MOQ, pricing, and lead time within 24 business hours.",
        "Менеджер проверит наличие, MOQ, цену и сроки в течение 24 рабочих часов.",
        "يتحقق فريقنا من التوفر والحد الأدنى والأسعار ومدة التجهيز خلال 24 ساعة عمل."
      ),
    },
    {
      step: "3",
      title: t(
        "Approve Packaging & Terms",
        "Согласуем упаковку и условия",
        "اعتماد التغليف وشروط الدفع"
      ),
      desc: t(
        "Confirm APC / KPR / HDR branded, neutral, or PB packaging plus T/T or L/C terms and export documents.",
        "Согласуйте упаковку APC / KPR / HDR, нейтральную или PB, условия T/T или L/C и экспортные документы.",
        "اختر التغليف الرسمي (APC / KPR / HDR) أو المحايد أو PB مع شروط T/T أو L/C ومستندات التصدير."
      ),
    },
    {
      step: "4",
      title: t(
        "Check, Pack & Dispatch",
        "Проверка, упаковка и отгрузка",
        "الفحص والتعبئة والشحن"
      ),
      desc: t(
        "Final dimensional/marking check and size-labeled export packing prior to handover or shipment.",
        "Финальная проверка размеров и маркировки, экспортная упаковка с наклейками перед отгрузкой.",
        "فحص نهائي للأبعاد والوسوم وتعبئة منظمة حسب المقاس قبل التسليم أو الشحن."
      ),
    },
  ];

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid pb-12 pt-10 text-white sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: t("Home", "Главная", "الرئيسية"), href: "/" },
              { label: t("Support", "Поддержка", "الدعم") },
            ]}
          />
          <div className="flex min-h-[28px] items-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              {t(
                "B2B Customer Support",
                "Поддержка B2B-клиентов",
                "دعم العملاء التجاريين (B2B)"
              )}
            </p>
          </div>
          <div className="mt-3 flex min-h-[52px] items-center">
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t(
                "Ordering Guide, FAQ & Showroom",
                "Гид по заказу, FAQ и офис",
                "دليل الطلب والأسئلة والمعرض"
              )}
            </h1>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {t(
              "Practical answers covering MOQ, lead times, payment terms, export packaging, samples, documents, warranty/claims, and visiting our Dongdaemun office in Seoul.",
              "Практичные ответы по MOQ, срокам, оплате, экспортной упаковке, образцам, документам, рекламациям и визиту в наш офис в Тондэмуне (Сеул).",
              "إجابات عملية حول الحد الأدنى للطلب ومدة التجهيز وطرق الدفع والتغليف والعينات والمستندات والضمان وزيارة مكتبنا في دونغ ديمون، سيول."
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="mb-4 font-display text-2xl font-extrabold text-slate-900">
              {t(
                "Ordering Guide & FAQ",
                "Гид по заказу и частые вопросы",
                "دليل الطلب والأسئلة الشائعة"
              )}
            </h2>
            <FaqAccordion />

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-slate-900">
                {t(
                  "B2B Order Workflow",
                  "Как проходит оптовый заказ",
                  "خطوات الطلب التجاري"
                )}
              </h3>
              <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {steps.map((s) => (
                  <li
                    key={s.step}
                    className="rounded-lg border border-slate-100 bg-slate-50 p-4"
                  >
                    <div className="tabular-nums inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0F172A] text-xs font-bold text-white">
                      {s.step}
                    </div>
                    <h4 className="mt-2.5 text-sm font-bold text-slate-900">
                      {s.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {s.desc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                {t("Contact Desk", "Контакты", "مكتب التواصل")}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {t(
                  "Consistent business contact details across every page.",
                  "Официальные контакты компании K-MAX Co., Ltd.",
                  "بيانات التواصل الرسمية لشركة K-MAX Co., Ltd."
                )}
              </p>

              <div className="mt-5 space-y-3.5 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
                  <div>
                    <div className="ltr-val font-bold text-slate-900">
                      {COMPANY_INFO.name}
                    </div>
                    <div className="ltr-val text-xs text-slate-600">
                      {COMPANY_INFO.address}
                    </div>
                    <div className="text-xs text-slate-500">
                      {COMPANY_INFO.addressNote[lang]}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-blue-600" />
                  <a
                    href={COMPANY_INFO.telHref}
                    className="ltr-val tabular-nums font-medium hover:text-blue-700"
                  >
                    Tel: {COMPANY_INFO.tel}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Printer className="h-5 w-5 shrink-0 text-slate-400" />
                  <span className="ltr-val tabular-nums">
                    Fax: {COMPANY_INFO.fax}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-blue-600" />
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="ltr-val font-medium hover:text-blue-700"
                  >
                    Email: {COMPANY_INFO.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-slate-400" />
                  <span className="text-xs text-slate-600">
                    {COMPANY_INFO.businessHours[lang]} •{" "}
                    {t("Reply SLA:", "Ответ:", "الرد:")}{" "}
                    {COMPANY_INFO.responseSla[lang]}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t("WhatsApp Chat", "Чат в WhatsApp", "محادثة واتساب")}</span>
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#B91C1C]"
                >
                  <span>{t("Open RFQ Form", "Открыть форму", "نموذج التسعير")}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>

            <div id="showroom">
              <SeoulShowroomCard />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
