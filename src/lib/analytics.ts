import Clarity from "@microsoft/clarity";
import { hasAnalyticsConsent } from "@/components/ui/cookie-consent";

/** Sends a custom Clarity event, only after analytics consent. */
export function trackEvent(name: string) {
  if (!hasAnalyticsConsent()) return;
  try {
    Clarity.event(name);
  } catch {}
}
