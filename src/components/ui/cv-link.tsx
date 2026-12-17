"use client";

import type { AnchorHTMLAttributes } from "react";
import { personalInfo } from "@/data/portfolio-data";
import { trackEvent } from "@/lib/analytics";

export function CvLink({
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={personalInfo.cv}
      download="moises-neto-curriculo.pdf"
      onClick={(event) => {
        trackEvent("cv_downloaded");
        onClick?.(event);
      }}
      {...props}
    />
  );
}
