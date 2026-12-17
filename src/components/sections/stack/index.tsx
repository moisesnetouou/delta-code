"use client";

import { Icon } from "@/components/ui/icons";
import { stackGroups, tools } from "@/data/portfolio-data";
import { useLanguage } from "@/i18n/language-context";
import { cn } from "@/lib/utils";
import {
  heading,
  monoLabel,
  sectionInner,
  sectionShell,
  subtitle,
} from "../shared-styles";
import { styles } from "./styles";
import type { ToolGroupProps } from "./types";

function ToolGroup({ title, items, t }: ToolGroupProps) {
  return (
    <div className="flex flex-col gap-4 md:gap-3">
      <h4 className={monoLabel}>{title}</h4>

      <ul className="hidden grid-cols-2 gap-3 md:grid lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] [&>li:last-child:nth-child(odd)]:col-span-full lg:[&>li:last-child:nth-child(odd)]:col-auto">
        {items.map((tool) => (
          <li
            key={tool.id}
            className={cn(
              styles.tile,
              tool.current ? "border-accent/40" : "border-line",
            )}
          >
            <span
              aria-hidden="true"
              className={styles.tileIcon}
              style={{
                color: tool.color,
                boxShadow: `0 0 70px -12px ${tool.glow}`,
              }}
            >
              <Icon name={tool.id} size={70} />
            </span>
            <span aria-hidden="true" className={styles.tileShade} />
            <div className="relative flex h-full flex-col gap-1.5">
              <span className="text-lg font-semibold">{tool.name}</span>
              <span className="font-mono text-xs text-muted">
                {t.tools[tool.id]}
              </span>
              {tool.current && (
                <span className="mt-auto inline-flex h-6 w-fit items-center gap-1.5 rounded-[7px] bg-accent/12 px-2.5 font-mono text-[11px] text-accent">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent"
                  />
                  {t.current}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>

      <ul className="grid grid-cols-4 gap-x-2 gap-y-[18px] md:hidden">
        {items.map((tool) => (
          <li
            key={tool.id}
            className="flex flex-col items-center gap-2 text-center"
          >
            <span
              aria-hidden="true"
              className={styles.appIcon}
              style={{
                color: tool.color,
                boxShadow: `0 12px 32px -14px ${tool.glow}`,
              }}
            >
              <Icon name={tool.id} size={32} />
              {tool.current && (
                <span className="absolute -top-1 -right-1 size-4 rounded-full border-[3px] border-bg bg-accent" />
              )}
            </span>
            <span className="text-xs leading-[1.3] text-soft">
              {tool.name}
              {tool.current && <span className="sr-only">, {t.current}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Stack() {
  const { t } = useLanguage();

  return (
    <section id="stack" aria-labelledby="stack-t" className={sectionShell}>
      <div className={sectionInner}>
        <div className={styles.header}>
          <h2 id="stack-t" className={heading}>
            {t.stack.heading}
          </h2>
          <p className={subtitle}>{t.stack.subtitle}</p>
        </div>

        <ul aria-label={t.stack.groupsLabel} className={styles.groups}>
          {stackGroups.map((group) => (
            <li key={group.id} className={styles.group}>
              <h3 className={styles.groupTitle}>
                <span
                  aria-hidden="true"
                  className="size-2 flex-none rounded-full"
                  style={{
                    background: group.color,
                    boxShadow: `0 0 10px ${group.color}`,
                  }}
                />
                {t.stack.groups[group.id]}
              </h3>
              <ul className={styles.items}>
                {group.items.map((item) => (
                  <li key={item} className={styles.item}>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <section aria-labelledby="ambiente-t" className={styles.env}>
          <div className="flex flex-col gap-1.5 md:items-center md:gap-2.5 md:text-center">
            <h3
              id="ambiente-t"
              className="m-0 text-2xl leading-[1.15] font-semibold tracking-[-0.03em] md:text-[32px] md:tracking-[-0.02em]"
            >
              {t.stack.envHeading}
            </h3>
            <p className="m-0 text-[15px] text-muted md:text-[17px]">
              {t.stack.envSubtitle}
            </p>
            <span className="inline-flex items-center gap-2 pt-1 text-[13px] text-soft md:hidden">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-accent"
              />
              {t.stack.currentLegend}
            </span>
          </div>
          <ToolGroup
            title={t.stack.editors}
            items={tools.filter((tool) => tool.kind === "editor")}
            t={t.stack}
          />
          <ToolGroup
            title={t.stack.assistants}
            items={tools.filter((tool) => tool.kind === "assistant")}
            t={t.stack}
          />
        </section>
      </div>
    </section>
  );
}
