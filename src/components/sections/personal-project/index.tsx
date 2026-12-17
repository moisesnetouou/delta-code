"use client";

import Image from "next/image";
import { Icon } from "@/components/ui/icons";
import { personalProject } from "@/data/portfolio-data";
import { useLanguage } from "@/i18n/language-context";
import { cn } from "@/lib/utils";
import {
  buttonPrimary,
  heading,
  sectionInner,
  sectionShell,
  subtitle,
  tag,
} from "../shared-styles";
import { styles } from "./styles";
import type { PersonalProject as Project } from "./types";

export default function PersonalProject({
  project = personalProject,
}: {
  project?: Project;
}) {
  const { t } = useLanguage();

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-t"
      className={sectionShell}
    >
      <div className={sectionInner}>
        <div className="flex max-w-[640px] flex-col gap-2.5 md:gap-3.5">
          <h2 id="projetos-t" className={heading}>
            {t.personal.heading}
          </h2>
          <p className={subtitle}>{t.personal.subtitle}</p>
        </div>

        <article className={styles.card}>
          <div className={styles.body}>
            <div className="flex items-center gap-2.5 font-mono text-xs text-muted">
              <span
                aria-hidden="true"
                className="size-[7px] rounded-full bg-teal"
              />
              {t.personal.status}
            </div>
            <h3 className={styles.title}>deltalog</h3>
            <p className="m-0 text-[15px] leading-[1.55] text-muted md:text-[17px]">
              {t.personal.description}
            </p>
            <ul className="m-0 flex list-disc flex-col gap-1.5 pl-[18px] text-sm leading-[1.5] text-soft md:gap-2 md:pl-5 md:text-[15px]">
              {t.personal.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((item) => (
                <span key={item} className={tag}>
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-auto pt-1 md:pt-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonPrimary,
                  "h-12 w-full rounded-[11px] px-5 text-[15px] md:w-auto",
                )}
              >
                {t.personal.openSite}
                <Icon name="arrowUpRight" size={15} />
              </a>
            </div>
          </div>

          <div className={styles.shotArea}>
            <div className={styles.frame}>
              <div className={styles.frameBar}>
                <span aria-hidden="true" className="flex gap-1.5">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="size-[7px] rounded-full bg-line-strong md:size-[9px]"
                    />
                  ))}
                </span>
                <span className="font-mono text-[11px] text-muted md:text-xs">
                  {project.host}
                </span>
              </div>
              <div className="relative min-h-[190px] flex-1 md:min-h-[400px] lg:min-h-[360px]">
                <Image
                  src={project.screenshot}
                  alt={t.personal.screenshotAlt}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover object-top-left"
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
