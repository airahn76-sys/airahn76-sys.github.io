"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, Mail, MessageCircle, X } from "lucide-react";
import { COMPANY_INFO } from "@/data/site";
import { useLang } from "@/components/Providers";

export function FloatingContact() {
  const { t } = useLang();
  const [scrollY, setScrollY] = useState(0);
  const [footerVisible, setFooterVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const footerEl = document.querySelector("footer");
    let observer: IntersectionObserver | null = null;
    if (footerEl && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          setFooterVisible(entries.some((e) => e.isIntersecting));
        },
        { threshold: 0.08 }
      );
      observer.observe(footerEl);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  const showTop = scrollY > 420;
  const hidden = footerVisible || scrollY < 180;

  return (
    <div
      className={`fixed bottom-4 end-4 z-30 flex flex-col items-end gap-2 transition-all duration-200 print:hidden ${
        hidden ? "pointer-events-none translate-y-3 opacity-0" : "opacity-100"
      }`}
      aria-label={t(
        "Quick Contact Actions",
        "Быстрая связь",
        "إجراءات التواصل السريع"
      )}
    >
      {open && (
        <div className="flex flex-col items-end gap-2">
          {showTop && (
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                setOpen(false);
              }}
              aria-label={t("Back to top", "Наверх", "العودة للأعلى")}
              className="flex h-10 items-center gap-2 rounded-full border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 shadow-lg hover:bg-slate-50"
            >
              <ArrowUp className="h-4 w-4" />
              <span>{t("Top", "Наверх", "أعلى")}</span>
            </button>
          )}
          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(
              "Contact K-MAX on WhatsApp",
              "Написать K-MAX в WhatsApp",
              "تواصل مع K-MAX عبر واتساب"
            )}
            className="flex h-10 items-center gap-2 rounded-full bg-emerald-600 px-3.5 text-xs font-semibold text-white shadow-lg hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
          <a
            href={COMPANY_INFO.emailHref}
            aria-label={t(
              "Email K-MAX Export Sales",
              "Написать K-MAX на Email",
              "مراسلة K-MAX عبر البريد الإلكتروني"
            )}
            className="flex h-10 items-center gap-2 rounded-full border border-slate-700 bg-[#0F172A] px-3.5 text-xs font-semibold text-white shadow-lg hover:bg-slate-800"
          >
            <Mail className="h-4 w-4 shrink-0 text-blue-400" />
            <span>{t("Email", "Email", "البريد")}</span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          open
            ? t(
                "Close quick contact menu",
                "Закрыть меню связи",
                "إغلاق قائمة التواصل"
              )
            : t(
                "Open quick contact menu",
                "Открыть меню связи",
                "فتح قائمة التواصل"
              )
        }
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A]/90 text-white shadow-lg ring-1 ring-white/20 backdrop-blur-sm transition-transform hover:scale-105 active:scale-95"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-5 w-5 text-emerald-400" />
        )}
      </button>
    </div>
  );
}
