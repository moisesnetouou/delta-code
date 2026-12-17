"use client";

import { getCookie, setCookie } from "cookies-next";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/language-context";

const CONSENT_COOKIE = "delta-consent";
export const CONSENT_EVENT = "delta-consent-change";
type ConsentValue = "accepted" | "rejected";

export function hasAnalyticsConsent(): boolean {
  return getCookie(CONSENT_COOKIE) === "accepted";
}

export function CookieConsent() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const current = getCookie(CONSENT_COOKIE);
    if (current !== "accepted" && current !== "rejected") setVisible(true);
  }, []);

  const decide = (value: ConsentValue) => {
    setCookie(CONSENT_COOKIE, value, {
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      secure: window.location.protocol === "https:",
    });
    setVisible(false);
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-[84px] z-50 flex justify-center p-3 md:bottom-0 md:p-4">
      <div className="flex w-full max-w-2xl flex-col items-center gap-3 rounded-2xl border border-line-strong bg-surface/95 p-4 text-sm text-soft shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] backdrop-blur-md sm:flex-row sm:justify-between">
        <p className="text-center sm:text-left">{t.consent.message}</p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => decide("rejected")}
            className="h-10 rounded-[10px] border border-line-strong px-4 text-muted transition-colors hover:text-fg"
          >
            {t.consent.reject}
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="h-10 rounded-[10px] bg-fg px-4 font-medium text-bg transition-colors hover:bg-white"
          >
            {t.consent.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
