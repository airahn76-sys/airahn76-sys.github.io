"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Loader2,
  Mail,
  MessageCircle,
  Plus,
  Send,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { COMPANY_INFO, RFQ_ENDPOINT } from "@/data/site";
import { CopyTextButton } from "@/components/CopyTextButton";
import { useLang, useQuoteList } from "@/components/Providers";

type LineBrand = "APC Pistons" | "KPR Rings" | "HDR Rings" | "Both";
type ReplyLang = "English" | "Russian" | "Arabic";

interface RfqRow {
  id: string;
  brand: LineBrand;
  engineOrModel: string;
  oemNumber: string;
  size: string;
  qty: string;
}

const SIZE_OPTIONS = ["STD", "+0.25 mm", "+0.50 mm", "Mixed / Inquiry"];

function makeRowId() {
  return `row-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function generateRefCode() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `KMX-${y}${m}${d}-${rand}`;
}

export function QuoteFormClient() {
  const searchParams = useSearchParams();
  const { lang, t } = useLang();
  const { items: basketItems, clearItems } = useQuoteList();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [rows, setRows] = useState<RfqRow[]>([
    {
      id: "initial-1",
      brand: "APC Pistons",
      engineOrModel: "",
      oemNumber: "",
      size: "STD",
      qty: "",
    },
  ]);
  const [initializedFromParams, setInitializedFromParams] = useState(false);

  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [buyerType, setBuyerType] = useState("");
  const [preferredLang, setPreferredLang] = useState<ReplyLang>("English");
  const [destinationPort, setDestinationPort] = useState("");
  const [packaging, setPackaging] = useState("");
  const [incoterms, setIncoterms] = useState("");
  const [notes, setNotes] = useState("");
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resultState, setResultState] = useState<null | {
    mode: "sent" | "handoff";
    refCode: string;
    summary: string;
  }>(null);

  useEffect(() => {
    setPreferredLang(
      lang === "ru" ? "Russian" : lang === "ar" ? "Arabic" : "English"
    );
  }, [lang]);

  useEffect(() => {
    if (initializedFromParams) return;
    const oemParam = searchParams.get("oem");
    const engineParam = searchParams.get("engine");
    const makerParam = searchParams.get("maker");
    const fuelParam = searchParams.get("fuel");
    const interestParam = searchParams.get("interest");
    const sizeParam = searchParams.get("size");

    const nextRows: RfqRow[] = [];

    if (basketItems.length > 0) {
      for (const b of basketItems) {
        nextRows.push({
          id: makeRowId(),
          brand:
            b.brand === "KPR"
              ? "KPR Rings"
              : b.brand === "HDR"
              ? "HDR Rings"
              : "APC Pistons",
          engineOrModel: [b.engineCode, b.maker, b.fuelType]
            .filter(Boolean)
            .join(" / "),
          oemNumber: b.oemNumber,
          size: b.size || "STD",
          qty: b.qty || "",
        });
      }
    }

    if (oemParam || engineParam) {
      const normalizedBrand: LineBrand =
        interestParam === "KPR Rings"
          ? "KPR Rings"
          : interestParam === "HDR Rings"
          ? "HDR Rings"
          : "APC Pistons";
      const alreadyExists = nextRows.some(
        (r) =>
          oemParam &&
          r.oemNumber.toLowerCase() === oemParam.toLowerCase() &&
          r.brand === normalizedBrand
      );
      if (!alreadyExists) {
        nextRows.unshift({
          id: makeRowId(),
          brand: normalizedBrand,
          engineOrModel: [engineParam, makerParam, fuelParam]
            .filter(Boolean)
            .join(" / "),
          oemNumber: oemParam ?? "",
          size:
            sizeParam && SIZE_OPTIONS.includes(sizeParam) ? sizeParam : "STD",
          qty: "",
        });
      }
    }

    if (nextRows.length > 0) {
      setRows(nextRows);
    } else if (interestParam === "HDR Rings" || interestParam === "KPR Rings") {
      setRows([
        {
          id: "initial-1",
          brand: interestParam,
          engineOrModel: "",
          oemNumber: "",
          size: "STD",
          qty: "",
        },
      ]);
    }
    setInitializedFromParams(true);
  }, [searchParams, basketItems, initializedFromParams]);

  const updateRow = (id: string, patch: Partial<RfqRow>) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...patch } : row))
    );
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: makeRowId(),
        brand: "APC Pistons",
        engineOrModel: "",
        oemNumber: "",
        size: "STD",
        qty: "",
      },
    ]);
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleDownloadCsvTemplate = () => {
    const csvContent = [
      "OEM Part No,Engine Code,Car Maker,Product Line (APC/KPR),Size (STD/+0.25/+0.50),Quantity (Sets),Notes",
      "23410-4A900,D4CB,Hyundai,APC,STD,50,",
      "23040-4A900,D4CB,Kia,KPR,+0.25 mm,50,",
      "23410-2F000,D4HA,Hyundai,APC,+0.50 mm,30,",
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "K-MAX_RFQ_Template.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const buildSummaryText = (refCode: string) => {
    const itemLines = rows
      .filter((r) => r.oemNumber.trim() || r.engineOrModel.trim() || r.qty.trim())
      .map(
        (r, i) =>
          `${i + 1}. [${r.brand}] OEM: ${r.oemNumber || "-"} | Engine/Model: ${
            r.engineOrModel || "-"
          } | Size: ${r.size} | Qty: ${r.qty || "Inquiry"}`
      );

    return [
      `K-MAX RFQ Reference: ${refCode}`,
      `Company: ${companyName}`,
      `Contact: ${contactPerson}`,
      `Country: ${country}`,
      `Email: ${email || "-"}`,
      `WhatsApp/WeChat: ${whatsapp || "-"}`,
      `Preferred Language: ${preferredLang}`,
      buyerType ? `Buyer Type: ${buyerType}` : null,
      destinationPort ? `Destination Port: ${destinationPort}` : null,
      packaging ? `Packaging: ${packaging}` : null,
      incoterms ? `Incoterms: ${incoterms}` : null,
      "",
      "Requested Items:",
      ...(itemLines.length > 0 ? itemLines : ["- (See notes / attached file)"]),
      selectedFile ? `\nSelected Attachment: ${selectedFile.name}` : null,
      notes ? `\nNotes:\n${notes}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (honeypot.trim() !== "") return;

    if (!email.trim() && !whatsapp.trim()) {
      setErrorMsg(
        t(
          "Please provide at least one reply contact: Business Email or WhatsApp/WeChat.",
          "Укажите хотя бы один контакт для ответа: Email или WhatsApp/WeChat.",
          "يرجى إدخال وسيلة تواصل واحدة على الأقل: البريد الإلكتروني أو واتساب/وي تشات."
        )
      );
      return;
    }

    if (!privacyAgreed) {
      setErrorMsg(
        t(
          "Please agree to the Privacy Policy before submitting your inquiry.",
          "Пожалуйста, подтвердите согласие с Политикой конфиденциальности.",
          "يرجى الموافقة على سياسة الخصوصية قبل الإرسال."
        )
      );
      return;
    }

    const refCode = generateRefCode();
    const summary = buildSummaryText(refCode);

    if (RFQ_ENDPOINT) {
      setSubmitting(true);
      try {
        const fd = new FormData();
        fd.append("refCode", refCode);
        fd.append("companyName", companyName);
        fd.append("contactPerson", contactPerson);
        fd.append("country", country);
        fd.append("email", email);
        fd.append("whatsapp", whatsapp);
        fd.append("buyerType", buyerType);
        fd.append("preferredLang", preferredLang);
        fd.append("destinationPort", destinationPort);
        fd.append("packaging", packaging);
        fd.append("incoterms", incoterms);
        fd.append("items", JSON.stringify(rows));
        fd.append("notes", notes);
        fd.append("summary", summary);
        if (selectedFile) {
          fd.append("attachment", selectedFile);
        }

        const res = await fetch(RFQ_ENDPOINT, {
          method: "POST",
          body: fd,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        clearItems();
        setResultState({ mode: "sent", refCode, summary });
      } catch {
        setErrorMsg(
          t(
            "We could not transmit your RFQ automatically right now. Please retry or send the summary directly via email / WhatsApp below.",
            "Автоматическая отправка временно недоступна. Повторите попытку или отправьте текст запроса по Email / WhatsApp ниже.",
            "تعذّر الإرسال التلقائي حالياً. يرجى المحاولة مجدداً أو الإرسال عبر البريد الإلكتروني / واتساب أدناه."
          )
        );
        setResultState({ mode: "handoff", refCode, summary });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setResultState({ mode: "handoff", refCode, summary });
  };

  const mailtoHref = useMemo(() => {
    if (!resultState) return COMPANY_INFO.emailHref;
    const subject = `[K-MAX RFQ ${resultState.refCode}] ${companyName} (${country})`;
    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(resultState.summary)}`;
  }, [resultState, companyName, country]);

  const whatsappHref = useMemo(() => {
    if (!resultState) return COMPANY_INFO.whatsappHref;
    return `https://wa.me/82222149398?text=${encodeURIComponent(
      resultState.summary.slice(0, 1800)
    )}`;
  }, [resultState]);

  if (resultState) {
    const isSent = resultState.mode === "sent";
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="text-center">
          <div
            className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
              isSent
                ? "bg-emerald-100 text-emerald-600"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {isSent ? (
              <CheckCircle2 className="h-8 w-8" />
            ) : (
              <Mail className="h-7 w-7" />
            )}
          </div>
          <p className="ltr-val tabular-nums mt-3 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
            REF: {resultState.refCode}
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
            {isSent
              ? t(
                  "RFQ Submitted Successfully",
                  "Запрос успешно отправлен",
                  "تم إرسال طلب عرض السعر بنجاح"
                )
              : t(
                  "RFQ Summary Ready — Send to Export Desk",
                  "Запрос готов — отправьте его в отдел экспорта",
                  "ملخص الطلب جاهز — أرسله مباشرة عبر القنوات أدناه"
                )}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {isSent
              ? t(
                  `Our team at ${COMPANY_INFO.email} will review your items and reply within ${COMPANY_INFO.responseSla.en}.`,
                  `Наш отдел (${COMPANY_INFO.email}) рассмотрит позиции и ответит в течение ${COMPANY_INFO.responseSla.ru}.`,
                  `سيراجع فريقنا (${COMPANY_INFO.email}) طلبك ويرد خلال ${COMPANY_INFO.responseSla.ar}.`
                )
              : t(
                  "Click Email or WhatsApp below to send this pre-filled RFQ directly to K-MAX. We reply within 24 business hours.",
                  "Нажмите Email или WhatsApp ниже, чтобы сразу отправить готовый текст запроса в K-MAX. Отвечаем в течение 24 рабочих часов.",
                  "اضغط على البريد الإلكتروني أو واتساب أدناه لإرسال ملخص الطلب الجاهز مباشرة إلى K-MAX. نرد خلال 24 ساعة عمل."
                )}
          </p>
        </div>

        <pre
          dir="ltr"
          className="mt-5 max-h-64 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-left font-mono text-xs leading-relaxed text-slate-800"
        >
          {resultState.summary}
        </pre>

        {!isSent && selectedFile && (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>
              {t(
                `Please attach "${selectedFile.name}" manually in your email or WhatsApp message.`,
                `Пожалуйста, прикрепите файл «${selectedFile.name}» вручную при отправке.`,
                `يرجى إرفاق الملف "${selectedFile.name}" يدوياً داخل رسالة البريد أو واتساب.`
              )}
            </span>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 py-3 text-xs font-bold text-white hover:bg-[#B91C1C]"
          >
            <Mail className="h-4 w-4" />
            <span>{t("Open Email App", "Открыть Email", "فتح البريد")}</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t("Send via WhatsApp", "Отправить в WhatsApp", "إرسال عبر واتساب")}</span>
          </a>
          <CopyTextButton
            value={resultState.summary}
            label={t("Copy Summary", "Копировать текст", "نسخ الملخص")}
            className="!justify-center !py-3 !text-xs"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={() => setResultState(null)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t("Edit RFQ", "Редактировать", "تعديل الطلب")}
          </button>
          <Link
            href="/products"
            className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            {t("Back to Products", "Вернуться в каталог", "العودة للمنتجات")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:col-span-8"
      >
        <input
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div>
          <h2 className="font-display text-xl font-extrabold text-slate-900">
            {t(
              "Request for Quotation (RFQ)",
              "Запрос коммерческого предложения (RFQ)",
              "طلب عرض سعر (RFQ)"
            )}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {t(
              `Required: Company, Contact Person, Country, and Email or WhatsApp. Reply within ${COMPANY_INFO.responseSla.en}.`,
              `Обязательно: компания, имя, страна и Email или WhatsApp. Ответ в течение ${COMPANY_INFO.responseSla.ru}.`,
              `المطلوب فقط: الشركة والاسم والدولة والبريد أو واتساب. الرد خلال ${COMPANY_INFO.responseSla.ar}.`
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="companyName" className="mb-1.5 block text-xs font-semibold text-slate-700">
              {t("Company Name *", "Компания *", "اسم الشركة *")}
            </label>
            <input
              id="companyName"
              required
              type="text"
              autoComplete="organization"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Horizon Auto Parts"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label htmlFor="contactPerson" className="mb-1.5 block text-xs font-semibold text-slate-700">
              {t("Contact Person *", "Контактное лицо *", "اسم المسؤول *")}
            </label>
            <input
              id="contactPerson"
              required
              type="text"
              autoComplete="name"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder="e.g. Alex / Tariq"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label htmlFor="country" className="mb-1.5 block text-xs font-semibold text-slate-700">
              {t("Country *", "Страна *", "الدولة *")}
            </label>
            <input
              id="country"
              required
              type="text"
              autoComplete="country-name"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g. Kazakhstan / UAE"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-700">
              {t("Business Email", "Email", "البريد الإلكتروني")}
            </label>
            <input
              id="email"
              dir="ltr"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="buyer@company.com"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label htmlFor="whatsapp" className="mb-1.5 block text-xs font-semibold text-slate-700">
              {t("WhatsApp / WeChat", "WhatsApp / Telegram", "واتساب / وي تشات")}
            </label>
            <input
              id="whatsapp"
              dir="ltr"
              type="tel"
              autoComplete="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+971 50 000 0000"
              className="tabular-nums w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label htmlFor="preferredLang" className="mb-1.5 block text-xs font-semibold text-slate-700">
              {t("Reply Language", "Язык ответа", "لغة الرد")}
            </label>
            <select
              id="preferredLang"
              value={preferredLang}
              onChange={(e) => setPreferredLang(e.target.value as ReplyLang)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600"
            >
              <option value="English">English</option>
              <option value="Russian">Русский (Russian)</option>
              <option value="Arabic">العربية (Arabic)</option>
            </select>
          </div>
        </div>

        {/* Dynamic Multi-Item Rows */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                {t(
                  "Requested Parts & Sizes",
                  "Список позиций и размеров",
                  "الأصناف والمقاسات المطلوبة"
                )}
              </h3>
              <p className="text-[11px] text-slate-500">
                {t(
                  "Add multiple rows for different OEM numbers or oversize specs (STD / +0.25 / +0.50 mm).",
                  "Добавьте строки для нескольких номеров OEM или ремонтных размеров.",
                  "أضف عدة صفوف لأكثر من رقم OEM أو مقاس زائد (STD / +0.25 / +0.50 مم)."
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={addRow}
              className="inline-flex items-center gap-1 rounded-lg border border-blue-300 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{t("Add Item Row", "Добавить строку", "إضافة صنف")}</span>
            </button>
          </div>

          <div className="space-y-2.5" dir="ltr">
            {rows.map((row, idx) => (
              <div
                key={row.id}
                className="grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-white p-3 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-3">
                  <select
                    value={row.brand}
                    onChange={(e) =>
                      updateRow(row.id, { brand: e.target.value as LineBrand })
                    }
                    aria-label={`Product line row ${idx + 1}`}
                    className="w-full rounded-md border border-slate-300 bg-slate-50 px-2 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600"
                  >
                    <option value="APC Pistons">{t("APC Pistons", "Поршни APC", "مكابس APC")}</option>
                    <option value="KPR Rings">{t("KPR Rings", "Кольца KPR", "حلقات KPR")}</option>
                    <option value="HDR Rings">{t("HDR Rings", "Кольца HDR", "حلقات HDR")}</option>
                    <option value="Both">{t("Multiple", "Несколько", "متعدد")}</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <input
                    type="text"
                    value={row.engineOrModel}
                    onChange={(e) =>
                      updateRow(row.id, { engineOrModel: e.target.value })
                    }
                    placeholder={t("Engine (e.g. D4CB)", "Двигатель (напр. D4CB)", "المحرك (مثال D4CB)")}
                    className="w-full rounded-md border border-slate-300 px-2.5 py-2 text-xs outline-none focus:border-blue-600"
                  />
                </div>
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    value={row.oemNumber}
                    onChange={(e) =>
                      updateRow(row.id, { oemNumber: e.target.value })
                    }
                    placeholder={t("OEM Part No.", "Номер OEM", "رقم OEM")}
                    className="tabular-nums w-full rounded-md border border-slate-300 px-2 py-2 font-mono text-xs outline-none focus:border-blue-600"
                  />
                </div>
                <div className="grid grid-cols-12 gap-2 sm:col-span-4">
                  <div className="col-span-6">
                    <select
                      value={row.size}
                      onChange={(e) =>
                        updateRow(row.id, { size: e.target.value })
                      }
                      aria-label={`Size row ${idx + 1}`}
                      className="tabular-nums w-full rounded-md border border-slate-300 bg-red-50/40 px-2 py-2 text-xs font-bold text-slate-800 outline-none focus:border-red-500"
                    >
                      {SIZE_OPTIONS.map((sz) => (
                        <option key={sz} value={sz}>
                          {sz === "Mixed / Inquiry"
                            ? t("Mixed / Inquiry", "Смешанный / Запрос", "مختلط / استفسار")
                            : sz}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-5">
                    <input
                      type="text"
                      value={row.qty}
                      onChange={(e) =>
                        updateRow(row.id, { qty: e.target.value })
                      }
                      placeholder={t("Qty", "Кол-во", "الكمية")}
                      className="tabular-nums w-full rounded-md border border-slate-300 px-2 py-2 text-xs outline-none focus:border-blue-600"
                    />
                  </div>
                  <div className="col-span-1 flex items-center justify-center">
                    <button
                      type="button"
                      disabled={rows.length === 1}
                      onClick={() => removeRow(row.id)}
                      aria-label="Remove row"
                      className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600 disabled:opacity-30"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="buyerType" className="mb-1 block text-xs font-semibold text-slate-700">
              {t("Buyer Type", "Тип клиента", "نوع النشاط")}
            </label>
            <select
              id="buyerType"
              value={buyerType}
              onChange={(e) => setBuyerType(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs outline-none focus:border-blue-600"
            >
              <option value="">{t("Optional", "Необязательно", "اختياري")}</option>
              <option value="Importer / Wholesaler">{t("Importer / Wholesaler", "Импортер / Оптовик", "مستورد / تاجر جملة")}</option>
              <option value="Korean Exporter">{t("Korean Exporter", "Корейский экспортер", "مصدّر كوري")}</option>
              <option value="Engine Rebuilder">{t("Engine Rebuilder", "Ремонт двигателей", "ورشة تجديد محركات")}</option>
              <option value="Other B2B">{t("Other B2B", "Другой B2B", "نشاط تجاري آخر")}</option>
            </select>
          </div>
          <div>
            <label htmlFor="destinationPort" className="mb-1 block text-xs font-semibold text-slate-700">
              {t("Destination / Port", "Порт / город", "الوجهة / الميناء")}
            </label>
            <input
              id="destinationPort"
              type="text"
              value={destinationPort}
              onChange={(e) => setDestinationPort(e.target.value)}
              placeholder="e.g. Jebel Ali / Almaty"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label htmlFor="packaging" className="mb-1 block text-xs font-semibold text-slate-700">
              {t("Packaging", "Упаковка", "التغليف")}
            </label>
            <select
              id="packaging"
              value={packaging}
              onChange={(e) => setPackaging(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs outline-none focus:border-blue-600"
            >
              <option value="">{t("Optional", "Необязательно", "اختياري")}</option>
              <option value="APC / KPR Branded">{t("APC / KPR / HDR Branded", "Фирменная (APC / KPR / HDR)", "تغليف رسمي APC / KPR / HDR")}</option>
              <option value="Neutral Export Box">{t("Neutral Export Box", "Нейтральная коробка", "علبة تصدير محايدة")}</option>
              <option value="Private Brand (PB)">{t("Private Brand (PB)", "Частный бренд (PB)", "علامة تجارية خاصة (PB)")}</option>
            </select>
          </div>
          <div>
            <label htmlFor="incoterms" className="mb-1 block text-xs font-semibold text-slate-700">
              Incoterms
            </label>
            <select
              id="incoterms"
              value={incoterms}
              onChange={(e) => setIncoterms(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs outline-none focus:border-blue-600"
            >
              <option value="">{t("Optional", "Необязательно", "اختياري")}</option>
              <option value="EXW">EXW</option>
              <option value="FOB">FOB</option>
              <option value="CIF / CFR">CIF / CFR</option>
              <option value="Local Korea Forwarder">{t("Local Forwarder (Korea)", "Экспедитор в Корее", "وكيل شحن داخل كوريا")}</option>
            </select>
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-700">
              {t(
                "Attach Excel / CSV / PDF or Engine Photo (Optional)",
                "Прикрепить Excel / CSV / PDF или фото (необязательно)",
                "إرفاق Excel / CSV / PDF أو صورة القطعة (اختياري)"
              )}
            </span>
            <button
              type="button"
              onClick={handleDownloadCsvTemplate}
              className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-blue-600 hover:underline"
            >
              <Download className="h-3 w-3" />
              <span>{t("Download CSV Template", "Скачать шаблон CSV", "تحميل قالب CSV")}</span>
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv,.pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="hidden"
          />
          {selectedFile ? (
            <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              <div className="flex items-center gap-2.5 truncate">
                <FileSpreadsheet className="h-5 w-5 shrink-0 text-emerald-600" />
                <span className="ltr-val truncate font-semibold">
                  {selectedFile.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                aria-label="Remove attached file"
                className="rounded p-1 text-emerald-700 hover:bg-emerald-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-center transition-colors hover:border-blue-500 hover:bg-blue-50/40"
            >
              <UploadCloud className="h-6 w-6 text-slate-400" />
              <span className="mt-1.5 text-xs font-bold text-slate-800">
                {t(
                  "Click to select Excel, CSV, PDF, or Part Photo (.jpg/.png)",
                  "Выберите Excel, CSV, PDF или фото детали (.jpg/.png)",
                  "اختر ملف Excel أو CSV أو PDF أو صورة القطعة (.jpg/.png)"
                )}
              </span>
            </button>
          )}
        </div>

        <div>
          <label htmlFor="notes" className="mb-1.5 block text-xs font-semibold text-slate-700">
            {t(
              "Additional Notes / Monthly Demand",
              "Комментарий / объем закупки",
              "ملاحظات إضافية / الطلب الشهري"
            )}
          </label>
          <textarea
            id="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t(
              "Monthly volume, vehicle year, special oversize requests, or sample inspection request...",
              "Месячный объем, год выпуска авто, редкие размеры или дата визита в Сеул...",
              "الكمية الشهرية، سنة السيارة، مقاسات خاصة أو موعد زيارة مكتب سيول..."
            )}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs leading-relaxed outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs text-slate-600">
          <input
            type="checkbox"
            checked={privacyAgreed}
            onChange={(e) => setPrivacyAgreed(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span>
            {t("I agree to the ", "Я согласен(на) с ", "أوافق على ")}
            <Link
              href="/privacy"
              target="_blank"
              className="font-semibold text-blue-600 hover:underline"
            >
              {t(
                "Privacy Policy",
                "Политикой конфиденциальности",
                "سياسة الخصوصية"
              )}
            </Link>
            {t(
              " for handling this B2B quotation inquiry.",
              " для обработки запроса.",
              " لمعالجة هذا الطلب التجاري."
            )}
          </span>
        </label>

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span>
            {RFQ_ENDPOINT
              ? t("Submit Quote Request", "Отправить запрос", "إرسال طلب عرض السعر")
              : t(
                  "Prepare RFQ for Email / WhatsApp",
                  "Сформировать запрос для Email / WhatsApp",
                  "تجهيز الطلب للإرسال عبر البريد / واتساب"
                )}
          </span>
        </button>
      </form>

      <aside className="space-y-5 lg:col-span-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display text-sm font-bold text-slate-900">
            {t(
              "For Faster Quotation",
              "Для быстрого расчета",
              "لتسريع عرض السعر"
            )}
          </h3>
          <ul className="mt-3 space-y-2.5 text-xs text-slate-700">
            {[
              t(
                "Include engine code or OEM number when known",
                "Укажите код двигателя или OEM, если известен",
                "أدرج رمز المحرك أو رقم OEM إن توفر"
              ),
              t(
                "Specify required size: STD, +0.25 mm, or +0.50 mm",
                "Укажите нужные размеры: STD, +0.25 или +0.50 мм",
                "حدد المقاسات المطلوبة: STD أو +0.25 أو +0.50 مم"
              ),
              t(
                "Specify qty per size & preferred packaging",
                "Укажите количество и тип упаковки (APC/KPR/PB)",
                "حدد الكمية لكل مقاس ونوع التغليف"
              ),
              t(
                "Visiting Seoul? Mention date to inspect samples",
                "Планируете визит в Сеул? Укажите дату",
                "ستزور سيول؟ اذكر الموعد لفحص العينات"
              ),
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/catalogs"
            className="mt-5 inline-flex text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            {t(
              "Look up OEM numbers in Catalogs →",
              "Поиск номеров OEM в каталоге →",
              "ابحث عن أرقام OEM في الكتالوج →"
            )}
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-5 text-white">
          <h3 className="font-display text-sm font-bold">
            {t("Direct Export Sales Desk", "Прямой контакт", "تواصل مباشر مع المبيعات")}
          </h3>
          <div className="mt-3 space-y-2 text-xs text-slate-200">
            <div className="ltr-val tabular-nums">Tel: {COMPANY_INFO.tel}</div>
            <div className="ltr-val tabular-nums">Fax: {COMPANY_INFO.fax}</div>
            <div>{COMPANY_INFO.businessHours[lang]}</div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <a
                href={COMPANY_INFO.emailHref}
                className="ltr-val font-semibold text-blue-400 hover:text-blue-300"
              >
                {COMPANY_INFO.email}
              </a>
              <CopyTextButton
                value={COMPANY_INFO.email}
                compact
                className="!border-slate-600 !bg-slate-800 !text-slate-200 hover:!border-slate-400 hover:!text-white"
              />
            </div>
          </div>
          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t("Chat on WhatsApp", "Написать в WhatsApp", "محادثة عبر واتساب")}</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
