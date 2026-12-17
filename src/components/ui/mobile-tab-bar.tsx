"use client";

import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/ui/icons";
import { useLanguage } from "@/i18n/language-context";
import { cn } from "@/lib/utils";

type TabId = "home" | "projects" | "experience" | "stack" | "contact";

const TABS: { id: TabId; href: string; icon: IconName; sections: string[] }[] =
  [
    { id: "home", href: "#topo", icon: "home", sections: ["topo"] },
    {
      id: "projects",
      href: "#carreira",
      icon: "grid",
      sections: ["carreira", "projetos"],
    },
    {
      id: "experience",
      href: "#experiencia",
      icon: "briefcase",
      sections: ["experiencia"],
    },
    { id: "stack", href: "#stack", icon: "code", sections: ["stack"] },
    { id: "contact", href: "#contato", icon: "chat", sections: ["contato"] },
  ];

export function MobileTabBar() {
  const { t } = useLanguage();
  const [active, setActive] = useState<TabId>("home");

  useEffect(() => {
    const targets = TABS.flatMap((tab) => tab.sections)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const tab = TABS.find((item) =>
          item.sections.includes(visible.target.id),
        );
        if (tab) setActive(tab.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    for (const target of targets) observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label={t.tabs.label}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-[#0d0d0f]/95 px-2 pt-2 pb-[max(14px,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      {TABS.map((tab) => {
        const on = active === tab.id;
        return (
          <a
            key={tab.id}
            href={tab.href}
            aria-current={on ? "location" : undefined}
            onClick={() => setActive(tab.id)}
            className={cn(
              "flex min-h-[54px] flex-col items-center gap-1 pt-0.5 text-[11px] font-medium transition-colors",
              on ? "text-fg" : "text-muted",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex h-[30px] w-[54px] items-center justify-center rounded-full transition-colors",
                on ? "bg-accent/15 text-accent" : "text-muted",
              )}
            >
              <Icon name={tab.icon} size={20} />
            </span>
            {t.tabs[tab.id]}
          </a>
        );
      })}
    </nav>
  );
}
