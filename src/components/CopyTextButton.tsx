"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLang } from "@/components/Providers";

interface CopyTextButtonProps {
  value: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function CopyTextButton({
  value,
  label,
  compact = false,
  className = "",
}: CopyTextButtonProps) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const resolvedLabel = label ?? t("Copy", "Копировать", "نسخ");
  const copiedLabel = t("Copied", "Скопировано", "تم النسخ");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? copiedLabel : `${resolvedLabel}: ${value}`}
      aria-label={copied ? `${copiedLabel} ${value}` : `${resolvedLabel} ${value}`}
      className={`inline-flex shrink-0 items-center gap-1 rounded-md border transition-colors ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-1 text-[11px]"
      } font-semibold ${
        copied
          ? "border-emerald-300 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900"
      } ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" />
          {!compact && <span>{resolvedLabel}</span>}
        </>
      )}
    </button>
  );
}
