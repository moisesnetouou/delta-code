"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";
import { careerProjects } from "@/data/portfolio-data";
import { useLanguage } from "@/i18n/language-context";
import { cn } from "@/lib/utils";
import {
  container,
  heading,
  iconTile,
  monoLabel,
  sectionShell,
  tag,
} from "../shared-styles";
import { styles } from "./styles";
import type { CareerViewProps } from "./types";

function Carousel({ projects, t }: CareerViewProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({
    index: 0,
    pages: 1,
    start: true,
    end: false,
  });

  const measure = useCallback(() => {
    const el = scroller.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = first.offsetWidth + gap;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      index: Math.round(el.scrollLeft / step),
      pages: Math.max(1, Math.ceil(max / step) + 1),
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= max - 2,
    });
  }, []);

  useEffect(() => {
    measure();
    const el = scroller.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  const move = (direction: 1 | -1) => {
    const el = scroller.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (first.offsetWidth + gap) });
  };

  const mask = state.start
    ? "linear-gradient(90deg, #000 86%, transparent)"
    : state.end
      ? "linear-gradient(90deg, transparent, #000 8%)"
      : "linear-gradient(90deg, transparent, #000 6%, #000 90%, transparent)";

  return (
    <div className="hidden md:block">
      <div className={styles.header}>
        <h2 id="carreira-t" className={cn(heading, "min-w-0 flex-1")}>
          {t.heading}
        </h2>
        <div className={styles.arrows}>
          <button
            type="button"
            aria-label={t.previous}
            aria-controls="carreira-trilho"
            disabled={state.start}
            onClick={() => move(-1)}
            className={styles.arrow}
          >
            <Icon name="arrowLeft" size={18} />
          </button>
          <button
            type="button"
            aria-label={t.next}
            aria-controls="carreira-trilho"
            disabled={state.end}
            onClick={() => move(1)}
            className={styles.arrow}
          >
            <Icon name="arrowRight" size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        id="carreira-trilho"
        onScroll={measure}
        className={styles.scroller}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        {projects.map((project, index) => {
          const copy = t.items[project.id];
          return (
            <article key={project.id} className={styles.card}>
              <div className="flex items-start justify-between">
                <span
                  aria-hidden="true"
                  className={styles.cardIcon}
                  style={{ color: project.color }}
                >
                  <Icon name={project.icon} size={20} />
                </span>
                <span className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className={styles.cardTitle}>{copy.title}</h3>
                <p className="m-0 text-[15px] text-muted">{copy.summary}</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className={monoLabel}>{t.decisions}</span>
                <ul className={styles.decisions}>
                  {copy.decisions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                {project.tags.map((item) => (
                  <span key={item} className={tag}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <div aria-hidden="true" className={styles.dots}>
        {Array.from({ length: state.pages }, (_, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: positional dots
            key={i}
            className="h-1.5 rounded-[3px] transition-all"
            style={{
              width: i === state.index ? 20 : 6,
              background: i === state.index ? "#00D9FF" : "#2D2F34",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function Accordion({ projects, t }: CareerViewProps) {
  const [open, setOpen] = useState<string | null>(projects[0]?.id ?? null);

  return (
    <div className="md:hidden">
      <h2 className={heading}>{t.heading}</h2>
      <ul className={styles.list}>
        {projects.map((project) => {
          const copy = t.items[project.id];
          const expanded = open === project.id;
          const panelId = `carreira-${project.id}`;
          return (
            <li
              key={project.id}
              className={cn(
                styles.item,
                expanded ? "border-line-strong" : "border-line",
              )}
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : project.id)}
                className={styles.itemButton}
              >
                <span
                  aria-hidden="true"
                  className={iconTile}
                  style={{ color: project.color }}
                >
                  <Icon name={project.icon} size={20} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                  <span className="text-base leading-[1.3] font-semibold">
                    {copy.title}
                  </span>
                  <span className="text-sm leading-[1.45] text-muted">
                    {copy.summary}
                  </span>
                </span>
                <Icon
                  name="chevronDown"
                  size={18}
                  className={cn(
                    "mt-2.5 flex-none text-muted transition-transform duration-300",
                    expanded && "rotate-180",
                  )}
                />
              </button>
              {expanded && (
                <div id={panelId} className={styles.itemBody}>
                  <span className={monoLabel}>{t.decisions}</span>
                  <ul className="m-0 flex list-disc flex-col gap-2 pl-[18px] text-[15px] leading-[1.5] text-soft">
                    {copy.decisions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {project.tags.map((item) => (
                      <span key={item} className={tag}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Career() {
  const { t } = useLanguage();

  return (
    <section
      id="carreira"
      aria-labelledby="carreira-t"
      className={sectionShell}
    >
      <div className={cn(container, "py-[72px] md:py-24 lg:py-32")}>
        <Carousel projects={careerProjects} t={t.career} />
        <Accordion projects={careerProjects} t={t.career} />
      </div>
    </section>
  );
}
