"use client";

import { CvLink } from "@/components/ui/cv-link";
import { Icon } from "@/components/ui/icons";
import { personalInfo } from "@/data/portfolio-data";
import { useLanguage } from "@/i18n/language-context";
import { buildTowers, type TowerCell } from "@/lib/towers";
import { cn } from "@/lib/utils";

const LEFT = buildTowers(16, 21, 11);
const RIGHT = buildTowers(16, 21, 29).reverse();

function Towers({ columns }: { columns: TowerCell[][] }) {
  return (
    <div className="flex items-end gap-[3px]">
      {columns.map((cells, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: static seeded columns
          key={i}
          className="flex flex-col-reverse gap-[3px]"
        >
          {cells.map((cell, j) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: static seeded cells
              key={j}
              className={cn(
                "block size-2 rounded-[1px] md:size-[9px]",
                cell.twinkle && "animate-twinkle",
              )}
              style={{ background: cell.color, animationDelay: cell.delay }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const columns = [
    {
      title: t.footer.navigation,
      links: [
        { href: "#carreira", label: t.nav.career },
        { href: "#experiencia", label: t.nav.experience },
        { href: "#projetos", label: t.nav.personal },
        { href: "#stack", label: t.nav.stack },
      ],
    },
    {
      title: t.footer.contact,
      links: [
        { href: `mailto:${personalInfo.email}`, label: t.footer.email },
        { href: personalInfo.linkedin, label: "LinkedIn", external: true },
        { href: personalInfo.github, label: "GitHub", external: true },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line bg-footer">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-6 hidden [mask-image:linear-gradient(90deg,#000_30%,transparent)] md:block"
      >
        <Towers columns={LEFT} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-0 hidden [mask-image:linear-gradient(270deg,#000_30%,transparent)] md:block"
      >
        <Towers columns={RIGHT} />
      </div>

      <div className="relative mx-auto flex max-w-[1040px] flex-col gap-10 px-5 pt-14 pb-8 md:gap-14 md:px-8 md:pt-[72px] md:pb-10 lg:gap-[72px] lg:px-10 lg:pt-[88px] lg:pb-11">
        <div className="flex flex-wrap gap-x-16 gap-y-12">
          <div className="flex min-w-0 flex-[1_1_100%] flex-col gap-4 lg:flex-[2_1_300px]">
            <a
              href="#topo"
              className="flex items-center gap-2.5 text-base font-semibold lg:text-[17px]"
            >
              <Icon name="delta" size={22} />
              {personalInfo.name}
            </a>
            <p className="max-w-[30ch] text-sm text-muted md:text-[15px]">
              {t.footer.tagline}
            </p>
          </div>
          {columns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="hidden flex-[1_1_140px] flex-col gap-3.5 text-[15px] md:flex"
            >
              <span className="font-medium">{column.title}</span>
              {column.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  {...("external" in link && link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="text-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          ))}
          <div className="hidden flex-[1_1_140px] flex-col gap-3.5 text-[15px] md:flex">
            <span className="font-medium">{t.footer.others}</span>
            <a
              href={personalInfo.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-fg"
            >
              deltalog
            </a>
            <CvLink className="text-muted transition-colors hover:text-fg">
              {t.footer.cv}
            </CvLink>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-7 text-sm text-muted max-md:border-0 max-md:pt-0">
          <span>
            © {year} {personalInfo.name}.
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="flex h-[150px] items-end justify-between px-2.5 md:hidden"
      >
        <Towers columns={LEFT.slice(0, 13).map((c) => c.slice(0, 13))} />
        <Towers columns={RIGHT.slice(-13).map((c) => c.slice(0, 13))} />
      </div>
    </footer>
  );
}
