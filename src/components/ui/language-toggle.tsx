"use client";

import { useLanguage } from "@/i18n/language-context";
import { LOCALES } from "@/i18n/types";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <fieldset
      className={cn("flex items-center text-[13px] font-medium", className)}
    >
      <legend className="sr-only">{t.nav.language}</legend>
      {LOCALES.map((option, index) => (
        <span key={option} className="flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className="text-line-strong">
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLocale(option)}
            aria-pressed={locale === option}
            className={cn(
              "h-11 min-w-8 transition-colors md:min-w-9",
              locale === option ? "text-fg" : "text-muted hover:text-fg",
            )}
          >
            {option.toUpperCase()}
          </button>
        </span>
      ))}
    </fieldset>
  );
}
