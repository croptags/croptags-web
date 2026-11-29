import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Share2 } from "lucide-react";
import logo from "@/assets/logo.svg";

const LANGUAGE_NAMES = {
  en: "English",
  ms: "Malay",
  zh: "Chinese",
};

async function copyTextFallback(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall back to execCommand in restricted in-app QR WebViews
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  textarea.remove();
  if (!ok) {
    throw new Error("Copy failed");
  }
}

export function PassportHeader({ t, language, onOpenLanguage, sharePayload }) {
  const languageName = LANGUAGE_NAMES[language] || "English";
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerCopiedState = () => {
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (!sharePayload?.url) return;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share(sharePayload);
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    try {
      await copyTextFallback(sharePayload.url);
      triggerCopiedState();
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <header className="sticky top-0 z-20 border-b border-border-default bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <img src={logo} alt="CropTags" className="h-5 w-auto shrink-0 sm:h-6" />
          <span className="h-4 w-px shrink-0 bg-border-default" aria-hidden="true" />
          <span className="truncate label-2-medium text-text-muted">
            {t("durianPassport")}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {sharePayload?.url && (
            <button
              type="button"
              onClick={handleShare}
              aria-label={copied ? t("linkCopied") : t("sharePassport")}
              className={`inline-flex min-h-9 min-w-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand sm:px-3 ${
                copied
                  ? "border-success-border bg-success-bg text-success-text"
                  : "border-border-default bg-surface-subtle text-text-primary hover:border-brand"
              }`}
            >
              {copied ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  <span>{t("linkCopied")}</span>
                </>
              ) : (
                <>
                  <Share2 size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">{t("share")}</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenLanguage}
            aria-label={`${t("language")}: ${languageName}`}
            className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full border border-border-default bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-text-primary transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-brand"
          >
            <span>{language.toUpperCase()}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
