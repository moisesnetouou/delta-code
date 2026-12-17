"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icons";
import { experienceStages } from "@/data/portfolio-data";
import type { Content } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/language-context";
import { cn } from "@/lib/utils";
import {
  heading,
  iconTile,
  monoLabel,
  sectionInner,
  sectionShell,
  skillChip,
  subtitle,
} from "../shared-styles";
import { stageColors, styles } from "./styles";
import type { StageViewProps } from "./types";

function ToolChips({
  tools,
  t,
}: {
  tools: StageViewProps["stages"][number]["tools"];
  t: Content["experience"];
}) {
  return (
    <div className="flex flex-wrap gap-1.5 md:gap-2">
      {tools.map((tool, index) => (
        <span
          key={tool.name}
          className={cn(skillChip, "animate-pop")}
          style={{ animationDelay: `${index * 45}ms` }}
        >
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full"
            style={{ background: tool.color }}
          />
          {t.toolLabels?.[tool.name] ?? tool.name}
        </span>
      ))}
    </div>
  );
}

function Horizontal({ stages, active, onSelect, t }: StageViewProps) {
  const stage = stages[active];
  const copy = t.stages[stage.id];

  return (
    <div className="hidden flex-col gap-8 md:flex lg:gap-10">
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[7px] h-px overflow-hidden bg-line-strong"
        >
          <div className="h-px w-[220px] animate-streak bg-[linear-gradient(90deg,transparent,var(--color-accent),transparent)] [--run:700px] lg:[--run:1100px]" />
        </div>
        <div
          aria-hidden="true"
          className="absolute top-[7px] left-0 h-px bg-accent shadow-[0_0_10px_rgba(0,217,255,0.6)] transition-[width] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
          style={{ width: `calc(${active} * (25% + 7px))` }}
        />
        <div
          role="tablist"
          aria-label={t.stagesLabel}
          className={styles.tablist}
        >
          {stages.map((item, index) => {
            const on = index === active;
            const colors = stageColors(on, index <= active);
            const text = t.stages[item.id];
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`etapa-${item.id}`}
                aria-selected={on}
                aria-controls="etapa-painel"
                tabIndex={on ? 0 : -1}
                onClick={() => onSelect(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight")
                    onSelect(Math.min(stages.length - 1, index + 1));
                  if (event.key === "ArrowLeft")
                    onSelect(Math.max(0, index - 1));
                }}
                className={styles.tab}
              >
                <span
                  aria-hidden="true"
                  className={styles.dot}
                  style={{
                    borderColor: colors.ring,
                    background: colors.fill,
                    boxShadow: colors.glow,
                  }}
                />
                <span
                  className="font-mono text-xs"
                  style={{ color: colors.period }}
                >
                  {text.period}
                </span>
                <span
                  className="text-[15px] leading-[1.3] font-semibold transition-colors group-hover:text-fg! lg:text-[17px]"
                  style={{ color: colors.title }}
                >
                  {text.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={stage.id}
        role="tabpanel"
        id="etapa-painel"
        aria-labelledby={`etapa-${stage.id}`}
        className={styles.panel}
      >
        <div className="flex min-w-0 flex-[3_1_480px] animate-pop flex-col gap-4">
          <span className="font-mono text-xs text-muted">
            {copy.period} · {copy.title}
          </span>
          <p className={styles.lead}>{copy.lead}</p>
          <ul className={styles.bullets}>
            {copy.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="flex min-w-0 flex-[2_1_320px] flex-col gap-3.5">
          <span className={monoLabel}>{t.tools}</span>
          <ToolChips tools={stage.tools} t={t} />
        </div>
      </div>
    </div>
  );
}

function Vertical({ stages, active, onSelect, t }: StageViewProps) {
  const order = stages.map((_, i) => i).reverse();

  return (
    <ol aria-label={t.stagesLabel} className={cn(styles.vertical, "md:hidden")}>
      {order.map((index, position) => {
        const item = stages[index];
        const on = index === active;
        const colors = stageColors(on, true);
        const text = t.stages[item.id];
        return (
          <li key={item.id} className={styles.vStep}>
            {position < order.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-[22px] bottom-[-22px] left-[7px] w-px bg-accent/30"
              />
            )}
            <button
              type="button"
              aria-expanded={on}
              aria-controls={`etapa-m-${item.id}`}
              onClick={() => onSelect(index)}
              className={styles.vButton}
            >
              <span
                aria-hidden="true"
                className="absolute top-[15px] left-[-34px] size-[15px] rounded-full border"
                style={{
                  borderColor: on ? "#00D9FF" : "#2F6F7C",
                  background: on ? "#00D9FF" : "#0B2A31",
                  boxShadow: colors.glow,
                }}
              />
              <span
                className="font-mono text-xs"
                style={{ color: colors.period }}
              >
                {text.period}
              </span>
              <span
                className="text-[17px] leading-[1.3] font-semibold"
                style={{ color: colors.title }}
              >
                {text.title}
              </span>
            </button>
            {on && (
              <div
                id={`etapa-m-${item.id}`}
                className="flex animate-pop flex-col gap-3.5 pt-1 pb-[22px]"
              >
                <p className="m-0 text-base leading-[1.55]">{text.lead}</p>
                <ul className="m-0 flex list-disc flex-col gap-2 pl-[18px] text-[15px] leading-[1.5] text-soft">
                  {text.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <span className={cn(monoLabel, "pt-1")}>{t.tools}</span>
                <ToolChips tools={item.tools} t={t} />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export default function Experience() {
  const { t } = useLanguage();
  const [active, setActive] = useState(experienceStages.length - 1);
  const view = {
    stages: experienceStages,
    active,
    onSelect: setActive,
    t: t.experience,
  };

  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-t"
      className={sectionShell}
    >
      <div className={sectionInner}>
        <div className="flex max-w-[720px] flex-col gap-2.5 md:gap-3.5">
          <h2 id="experiencia-t" className={heading}>
            {t.experience.heading}
          </h2>
          <p className={subtitle}>
            <span className="md:hidden">{t.experience.subtitleTouch}</span>
            <span className="hidden md:inline">{t.experience.subtitle}</span>
          </p>
        </div>

        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div className="flex items-center gap-3.5 md:block">
              <span
                aria-hidden="true"
                className={cn(
                  iconTile,
                  "size-11 rounded-xl text-accent md:hidden",
                )}
              >
                <Icon name="briefcase" size={20} />
              </span>
              <div className="flex flex-col gap-0.5 md:gap-1.5">
                <h3 className={styles.role}>{t.experience.role}</h3>
                <p className="m-0 text-sm text-muted md:text-base">
                  <span className="text-fg">{t.experience.company}</span> ·{" "}
                  {t.experience.location}
                </p>
                <span className="font-mono text-xs text-muted md:hidden">
                  {t.experience.period}
                </span>
              </div>
            </div>
            <span className="hidden pt-2 font-mono text-[13px] text-muted md:block">
              {t.experience.period}
            </span>
          </div>

          <Horizontal {...view} />
          <Vertical {...view} />
        </article>
      </div>
    </section>
  );
}
