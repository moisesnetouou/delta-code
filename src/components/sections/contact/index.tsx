"use client";

import { CvLink } from "@/components/ui/cv-link";
import { Icon } from "@/components/ui/icons";
import { personalInfo } from "@/data/portfolio-data";
import { useLanguage } from "@/i18n/language-context";
import { cn } from "@/lib/utils";
import {
  buttonOutline,
  buttonPrimary,
  container,
  groupedList,
  iconTile,
  rowLink,
} from "../shared-styles";
import { styles } from "./styles";
import type { ContactRow } from "./types";

export default function Contact() {
  const { t } = useLanguage();
  const email = `mailto:${personalInfo.email}`;

  const rows: ContactRow[] = [
    {
      href: personalInfo.linkedin,
      icon: "linkedin",
      color: "#7FB0FF",
      ...t.contact.rows.linkedin,
    },
    {
      href: personalInfo.github,
      icon: "github",
      color: "#E6E6E6",
      ...t.contact.rows.github,
    },
    {
      href: personalInfo.blog,
      icon: "book",
      color: "#7DD3C0",
      ...t.contact.rows.blog,
    },
  ];

  return (
    <section
      id="contato"
      aria-labelledby="contato-t"
      className={styles.section}
    >
      <div aria-hidden="true" className={styles.glow} />
      <div className={cn(container, styles.inner)}>
        <h2 id="contato-t" className={styles.title}>
          {t.contact.heading}
        </h2>

        <div className={styles.actions}>
          <a href={email} className={cn(buttonPrimary, styles.action)}>
            <Icon name="mail" size={17} />
            {t.contact.email}
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonOutline, styles.action)}
          >
            {t.contact.linkedin}
          </a>
          <CvLink className={cn(buttonOutline, styles.action)}>
            <Icon name="download" size={16} />
            {t.contact.downloadCv}
          </CvLink>
        </div>

        <div className="flex flex-col gap-6 md:hidden">
          <a
            href={email}
            className={cn(buttonPrimary, "h-[52px] px-6 text-[15px]")}
          >
            <Icon name="mail" size={18} />
            {t.contact.email}
          </a>
          <ul className={groupedList}>
            {rows.map((row, index) => (
              <li
                key={row.href}
                className={cn(index > 0 && "border-t border-line")}
              >
                <a
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowLink}
                >
                  <span
                    aria-hidden="true"
                    className={iconTile}
                    style={{ color: row.color }}
                  >
                    <Icon name={row.icon} size={19} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-base leading-[1.3] font-semibold">
                      {row.title}
                    </span>
                    <span className="text-sm leading-[1.4] text-muted">
                      {row.description}
                    </span>
                  </span>
                  <Icon
                    name="arrowUpRight"
                    size={18}
                    className="flex-none text-muted"
                  />
                </a>
              </li>
            ))}
            <li className="border-t border-line">
              <CvLink className={rowLink}>
                <span aria-hidden="true" className={cn(iconTile, "text-fg")}>
                  <Icon name="download" size={20} />
                </span>
                <span className="flex-1 text-base leading-[1.3] font-semibold">
                  {t.contact.rows.cv}
                </span>
                <Icon
                  name="download"
                  size={18}
                  className="flex-none text-muted"
                />
              </CvLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
