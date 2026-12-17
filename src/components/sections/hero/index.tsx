"use client";

import { CvLink } from "@/components/ui/cv-link";
import { Icon } from "@/components/ui/icons";
import { COLORS, heroLogos, personalInfo } from "@/data/portfolio-data";
import { useLanguage } from "@/i18n/language-context";
import { cn } from "@/lib/utils";
import {
  buttonOutline,
  buttonPrimary,
  container,
  groupedList,
  iconTile,
  monoLabel,
  rowLink,
} from "../shared-styles";
import { styles } from "./styles";
import type { Shortcut } from "./types";

export default function Hero() {
  const { t } = useLanguage();

  const shortcuts: Shortcut[] = [
    { href: "#carreira", color: COLORS.ai, ...t.hero.shortcuts.career },
    {
      href: "#experiencia",
      color: COLORS.back,
      ...t.hero.shortcuts.experience,
    },
    { href: "#stack", color: COLORS.front, ...t.hero.shortcuts.stack },
  ];
  const shortcutIcons = ["grid", "briefcase", "code"] as const;

  return (
    <section id="topo" className={styles.section}>
      <div aria-hidden="true" className={styles.glow} />
      <div aria-hidden="true" className={styles.grid} />

      <div className={cn(container, styles.content)}>
        <a
          href={personalInfo.blog}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.pill}
        >
          <span className={styles.pillBadge}>{t.hero.badge}</span>
          {t.hero.badgeText}
          <Icon name="arrowRight" size={15} />
        </a>

        <h1 className={styles.title}>
          {t.hero.name}
          <br />
          <span className="text-muted">{t.hero.role}</span>
        </h1>

        <p className={styles.subtitle}>
          {t.hero.subtitleBefore}
          <span className="text-fg">{t.hero.subtitleStack}</span>
          {t.hero.subtitleAfter}
        </p>

        <div className={styles.actions}>
          <a href="#carreira" className={cn(buttonPrimary, styles.action)}>
            {t.hero.seeProjects}
            <Icon name="arrowRight" size={16} />
          </a>
          <CvLink className={cn(buttonOutline, styles.action)}>
            <Icon name="download" size={16} />
            <span className="md:hidden">{t.hero.downloadCvShort}</span>
            <span className="hidden md:inline">{t.hero.downloadCv}</span>
          </CvLink>
        </div>

        <ul aria-label={t.hero.alsoLabel} className={styles.chips}>
          {t.hero.also.map((item) => (
            <li key={item} className={styles.chip}>
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.strip}>
        <span className="text-sm text-muted">{t.hero.worksWith}</span>
        <div className={styles.marqueeMask}>
          <div className={styles.marqueeTrack}>
            {[false, true].map((copy) => (
              <ul
                key={String(copy)}
                aria-label={copy ? undefined : t.hero.worksWith}
                aria-hidden={copy || undefined}
                className="flex items-center"
              >
                {heroLogos.map((logo) => (
                  <li
                    key={logo.name}
                    className={styles.logo}
                    style={{ "--brand": logo.color } as React.CSSProperties}
                  >
                    <Icon name={logo.icon} size={30} />
                    {logo.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <div className={cn(container, styles.mobileBlock)}>
        <section aria-labelledby="hero-logos" className="flex flex-col gap-3.5">
          <h2 id="hero-logos" className={monoLabel}>
            {t.hero.worksWith}
          </h2>
          <ul className={styles.mobileLogos}>
            {heroLogos.map((logo) => (
              <li key={logo.name} className={styles.mobileLogo}>
                <span
                  aria-hidden="true"
                  className={styles.appIcon}
                  style={{ color: logo.color }}
                >
                  <Icon name={logo.icon} size={30} />
                </span>
                <span className="text-xs leading-[1.3] text-soft">
                  {logo.name}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="hero-start" className="flex flex-col gap-3.5">
          <h2 id="hero-start" className={monoLabel}>
            {t.hero.startHere}
          </h2>
          <ul className={groupedList}>
            {shortcuts.map((item, index) => (
              <li
                key={item.href}
                className={cn(index > 0 && "border-t border-line")}
              >
                <a href={item.href} className={rowLink}>
                  <span
                    aria-hidden="true"
                    className={iconTile}
                    style={{ color: item.color }}
                  >
                    <Icon name={shortcutIcons[index]} size={20} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-base leading-[1.3] font-semibold">
                      {item.title}
                    </span>
                    <span className="text-sm leading-[1.4] text-muted">
                      {item.description}
                    </span>
                  </span>
                  <Icon
                    name="chevronRight"
                    size={18}
                    className="flex-none text-muted"
                  />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
