"use client";

import { useEffect, useState } from "react";
import { CvLink } from "@/components/ui/cv-link";
import { Icon } from "@/components/ui/icons";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { personalInfo } from "@/data/portfolio-data";
import { useLanguage } from "@/i18n/language-context";

export function Navbar() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "#carreira", label: t.nav.career },
    { href: "#experiencia", label: t.nav.experience },
    { href: "#projetos", label: t.nav.personal },
    { href: "#stack", label: t.nav.stack },
    { href: "#contato", label: t.nav.contact },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <nav
        aria-label={t.nav.label}
        className="mx-auto flex h-15 max-w-[1240px] items-center gap-4 pr-2 pl-5 md:h-17 md:px-8 lg:h-18 lg:gap-10 lg:px-10"
      >
        <a
          href="#topo"
          className="flex items-center gap-2.5 text-base font-semibold tracking-[-0.01em] lg:text-[17px]"
        >
          <Icon name="delta" size={22} />
          {personalInfo.name}
        </a>

        <ul className="hidden items-center gap-7 text-[15px] lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-1">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden size-11 items-center justify-center text-muted transition-colors hover:text-fg md:flex"
          >
            <Icon name="github" size={19} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden size-11 items-center justify-center text-muted transition-colors hover:text-fg md:flex"
          >
            <Icon name="linkedin" size={18} />
          </a>
          <LanguageToggle className="mr-1 md:mx-1.5" />
          <CvLink className="hidden h-11 items-center gap-2 rounded-[10px] bg-fg px-4 text-sm font-medium text-bg transition-colors hover:bg-white md:inline-flex lg:px-[18px] lg:text-[15px]">
            <Icon name="download" size={16} />
            {t.nav.downloadCv}
          </CvLink>
          <CvLink
            aria-label={t.nav.downloadCv}
            className="flex size-11 items-center justify-center rounded-[10px] text-fg transition-colors hover:bg-surface-2 md:hidden"
          >
            <Icon name="download" size={19} />
          </CvLink>
          <button
            type="button"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="menu-secoes"
            onClick={() => setMenuOpen((open) => !open)}
            className="ml-1.5 hidden size-11 items-center justify-center rounded-[10px] border border-line-strong text-fg transition-colors hover:bg-surface-2 md:flex lg:hidden"
          >
            <Icon name={menuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="menu-secoes"
          className="absolute inset-x-0 top-full hidden border-b border-line bg-bg px-8 pt-2 pb-7 shadow-[0_32px_48px_-16px_rgba(0,0,0,0.7)] md:block lg:hidden"
        >
          <ul aria-label={t.nav.sections}>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-14 items-center border-b border-line text-xl font-medium tracking-[-0.01em] transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
