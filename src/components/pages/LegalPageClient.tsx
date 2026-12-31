"use client";

import React from "react";
import { COMPANY_INFO } from "@/data/site";
import { useLang } from "@/components/Providers";

export function LegalPageClient({ kind }: { kind: "terms" | "privacy" }) {
  const { lang, t } = useLang();

  const isTerms = kind === "terms";

  return (
    <div className="bg-[#F8FAFC] py-14">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          {isTerms
            ? t("Terms of Use", "Условия использования", "شروط الاستخدام")
            : t(
                "Privacy Policy",
                "Политика конфиденциальности",
                "سياسة الخصوصية"
              )}
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          {t(
            "Effective Date: January 1, 2026",
            "Дата вступления в силу: 1 января 2026 г.",
            "تاريخ السريان: 1 يناير 2026"
          )}{" "}
          • <span className="ltr-val">{COMPANY_INFO.name}</span>
        </p>

        {isTerms ? (
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
            <section>
              <h2 className="font-display text-base font-bold text-slate-900">
                {t(
                  "1. Informational Purpose",
                  "1. Информационный характер",
                  "1. الغرض المعلوماتي"
                )}
              </h2>
              <p className="mt-1.5">
                {t(
                  `Product specifications, engine codes, and OEM cross-references on this website are provided for B2B reference. Final dimensions, pricing, availability, and MOQ are confirmed in formal written quotations issued by ${COMPANY_INFO.name}`,
                  `Характеристики продукции, коды двигателей и кросс-номера OEM на сайте носят справочный характер. Окончательные размеры, цены, наличие и MOQ подтверждаются в официальном письменном предложении ${COMPANY_INFO.name}.`,
                  `تُعرض مواصفات المنتجات ورموز المحركات وأرقام OEM المرجعية على هذا الموقع للأغراض التجارية المرجعية. يتم تأكيد الأبعاد النهائية والأسعار والتوفر والحد الأدنى للطلب رسمياً في عرض السعر الكتابي الصادر عن ${COMPANY_INFO.name}.`
                )}
              </p>
            </section>
            <section>
              <h2 className="font-display text-base font-bold text-slate-900">
                {t(
                  "2. Vehicle Trademarks & OEM Numbers",
                  "2. Товарные знаки и номера OEM",
                  "2. العلامات التجارية للسيارات وأرقام OEM"
                )}
              </h2>
              <p className="mt-1.5">
                {t(
                  "Vehicle maker names (Hyundai, Kia, GM Daewoo, Chevrolet) and OEM part numbers appear solely for identification and application reference purposes.",
                  "Названия автопроизводителей (Hyundai, Kia, GM Daewoo, Chevrolet) и номера OEM указаны исключительно для идентификации и подбора совместимости.",
                  "تظهر أسماء الشركات المصنّعة (هيونداي، كيا، GM دايو، شيفروليه) وأرقام OEM لأغراض التعريف وتحديد التوافق المرجعي فقط."
                )}
              </p>
            </section>
            <section>
              <h2 className="font-display text-base font-bold text-slate-900">
                {t("3. Contact", "3. Контакты", "3. التواصل")}
              </h2>
              <p className="mt-1.5">
                {lang === "ru" ? (
                  <>
                    По вопросам условий использования обращайтесь на{" "}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="ltr-val font-semibold text-blue-600 hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </>
                ) : lang === "ar" ? (
                  <>
                    للاستفسار حول هذه الشروط، يرجى التواصل عبر{" "}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="ltr-val font-semibold text-blue-600 hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </>
                ) : (
                  <>
                    Questions regarding these terms may be directed to{" "}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="ltr-val font-semibold text-blue-600 hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </>
                )}
              </p>
            </section>
          </div>
        ) : (
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
            <section>
              <h2 className="font-display text-base font-bold text-slate-900">
                {t(
                  "1. Information We Collect",
                  "1. Какие данные мы собираем",
                  "1. المعلومات التي نجمعها"
                )}
              </h2>
              <p className="mt-1.5">
                {t(
                  "When you submit a quotation request (RFQ) or request a PDF catalog, we collect the business contact details you voluntarily provide, such as name, company name, country, business email, WhatsApp number, and target part lists.",
                  "При отправке запроса цены (RFQ) или запроса PDF-каталога мы получаем контактные данные, которые вы указываете добровольно: имя, компанию, страну, рабочий Email, WhatsApp и список позиций.",
                  "عند إرسال طلب عرض سعر (RFQ) أو طلب كتالوج PDF، نجمع بيانات التواصل التجارية التي تقدمها طوعاً مثل الاسم واسم الشركة والدولة والبريد الإلكتروني ورقم واتساب وقائمة القطع."
                )}
              </p>
            </section>
            <section>
              <h2 className="font-display text-base font-bold text-slate-900">
                {t(
                  "2. How We Use Information",
                  "2. Как мы используем данные",
                  "2. كيفية استخدام المعلومات"
                )}
              </h2>
              <p className="mt-1.5">
                {t(
                  "Submitted contact details are used solely to respond to B2B inquiries, prepare product quotations, and share requested technical catalog documentation.",
                  "Переданные контакты используются исключительно для ответа на B2B-запросы, подготовки коммерческих предложений и отправки запрошенных каталогов.",
                  "تُستخدم بيانات التواصل المقدمة فقط للرد على الاستفسارات التجارية وإعداد عروض الأسعار ومشاركة الكتالوجات الفنية المطلوبة."
                )}
              </p>
            </section>
            <section>
              <h2 className="font-display text-base font-bold text-slate-900">
                {t("3. Contact", "3. Контакты", "3. التواصل")}
              </h2>
              <p className="mt-1.5">
                {lang === "ru" ? (
                  <>
                    По вопросам конфиденциальности обращайтесь в{" "}
                    <span className="ltr-val">{COMPANY_INFO.name}</span>:{" "}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="ltr-val font-semibold text-blue-600 hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </>
                ) : lang === "ar" ? (
                  <>
                    لاستفسارات الخصوصية، يرجى مراسلة{" "}
                    <span className="ltr-val">{COMPANY_INFO.name}</span> عبر{" "}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="ltr-val font-semibold text-blue-600 hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </>
                ) : (
                  <>
                    For privacy inquiries, please contact{" "}
                    <span className="ltr-val">{COMPANY_INFO.name}</span> at{" "}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="ltr-val font-semibold text-blue-600 hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </>
                )}
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
