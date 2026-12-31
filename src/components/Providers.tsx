"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CheckCircle2 } from "lucide-react";

export type SiteLang = "en" | "ru" | "ar";

export interface QuoteBasketItem {
  key: string;
  productId?: string;
  brand: "APC" | "KPR" | "HDR";
  engineCode: string;
  maker: string;
  fuelType?: string;
  oemNumber: string;
  size: string;
  qty: string;
}

interface LangContextValue {
  lang: SiteLang;
  setLang: (next: SiteLang) => void;
  t: (en: string, ru: string, ar: string) => string;
}

interface QuoteListContextValue {
  items: QuoteBasketItem[];
  count: number;
  addItem: (item: Omit<QuoteBasketItem, "key" | "qty"> & { qty?: string }) => void;
  removeItem: (key: string) => void;
  updateItem: (key: string, patch: Partial<Pick<QuoteBasketItem, "size" | "qty">>) => void;
  clearItems: () => void;
  hasProductOem: (oemNumber: string, brand: "APC" | "KPR" | "HDR") => boolean;
}

const LangContext = createContext<LangContextValue | null>(null);
const QuoteListContext = createContext<QuoteListContextValue | null>(null);

const LANG_STORAGE_KEY = "kmax-site-lang";
const QUOTE_STORAGE_KEY = "kmax-quote-basket-v1";

function applyHtmlLang(next: SiteLang) {
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SiteLang>("en");
  const [items, setItems] = useState<QuoteBasketItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (savedLang === "en" || savedLang === "ru" || savedLang === "ar") {
        setLangState(savedLang);
        applyHtmlLang(savedLang);
      } else {
        applyHtmlLang("en");
      }
      const savedItems = window.localStorage.getItem(QUOTE_STORAGE_KEY);
      if (savedItems) {
        const parsed = JSON.parse(savedItems);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in private browsing
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, hydrated]);

  const setLang = useCallback((next: SiteLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
      applyHtmlLang(next);
    } catch {
      // Ignore
    }
  }, []);

  const t = useCallback(
    (en: string, ru: string, ar: string) => {
      if (lang === "ru") return ru;
      if (lang === "ar") return ar;
      return en;
    },
    [lang]
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const addItem = useCallback(
    (input: Omit<QuoteBasketItem, "key" | "qty"> & { qty?: string }) => {
      const key = `${input.brand}:${input.oemNumber}:${input.size}`;
      setItems((prev) => {
        if (prev.some((p) => p.key === key)) {
          return prev;
        }
        return [
          ...prev,
          {
            ...input,
            key,
            qty: input.qty ?? "",
          },
        ];
      });
      showToast(
        lang === "ru"
          ? `Добавлено в запрос: ${input.engineCode} (${input.brand} · ${input.size})`
          : lang === "ar"
          ? `تمت الإضافة لقائمة عرض السعر: ${input.engineCode} (${input.brand} · ${input.size})`
          : `Added to Quote List: ${input.engineCode} (${input.brand} · ${input.size})`
      );
    },
    [lang, showToast]
  );

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateItem = useCallback(
    (key: string, patch: Partial<Pick<QuoteBasketItem, "size" | "qty">>) => {
      setItems((prev) =>
        prev.map((item) => (item.key === key ? { ...item, ...patch } : item))
      );
    },
    []
  );

  const clearItems = useCallback(() => {
    setItems([]);
  }, []);

  const hasProductOem = useCallback(
    (oemNumber: string, brand: "APC" | "KPR" | "HDR") =>
      items.some((item) => item.oemNumber === oemNumber && item.brand === brand),
    [items]
  );

  const langValue = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  const quoteValue = useMemo(
    () => ({
      items,
      count: items.length,
      addItem,
      removeItem,
      updateItem,
      clearItems,
      hasProductOem,
    }),
    [items, addItem, removeItem, updateItem, clearItems, hasProductOem]
  );

  return (
    <LangContext.Provider value={langValue}>
      <QuoteListContext.Provider value={quoteValue}>
        {children}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 end-4 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white shadow-2xl print:hidden"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}
      </QuoteListContext.Provider>
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error("useLang must be used within Providers");
  }
  return ctx;
}

export function useQuoteList(): QuoteListContextValue {
  const ctx = useContext(QuoteListContext);
  if (!ctx) {
    throw new Error("useQuoteList must be used within Providers");
  }
  return ctx;
}
