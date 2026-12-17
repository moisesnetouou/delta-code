export const styles = {
  section: "relative overflow-hidden",
  glow: "pointer-events-none absolute top-[-140px] left-[-120px] h-[420px] w-[520px] bg-[radial-gradient(closest-side,rgba(0,217,255,0.12),transparent_72%)] md:top-[-160px] md:left-1/2 md:h-[640px] md:w-[1100px] md:-translate-x-1/2 md:bg-[radial-gradient(closest-side,rgba(0,217,255,0.10),transparent_72%)]",
  grid: "pointer-events-none absolute inset-0 bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-[size:44px_44px] opacity-35 [mask-image:radial-gradient(ellipse_90%_45%_at_20%_0%,#000_0%,transparent_75%)] md:bg-[size:64px_64px] md:[mask-image:radial-gradient(ellipse_55%_60%_at_50%_0%,#000_0%,transparent_75%)]",
  content:
    "relative flex flex-col items-start gap-[18px] pt-8 pb-10 md:items-center md:gap-[26px] md:pt-[88px] md:pb-[72px] md:text-center lg:gap-7 lg:pt-28 lg:pb-[88px]",
  pill: "inline-flex h-10 items-center gap-2.5 rounded-full border border-line-strong bg-surface pr-3 pl-1.5 text-sm text-soft transition-colors hover:border-[#45474d] hover:bg-surface-2 md:gap-3 md:pr-3.5 md:text-[15px]",
  pillBadge:
    "inline-flex h-7 items-center rounded-full bg-accent/12 px-2.5 text-xs font-medium text-accent md:text-[13px]",
  title:
    "m-0 mt-1 text-[36px] leading-[1.06] font-semibold tracking-[-0.045em] md:mt-0 md:text-[56px] md:leading-[1.03] lg:text-[68px] lg:leading-[1.02]",
  subtitle:
    "m-0 max-w-[38em] text-base leading-[1.55] text-muted text-pretty md:max-w-[32em] md:text-[19px] lg:max-w-[38em] lg:text-[21px]",
  actions:
    "grid w-full grid-cols-2 gap-2.5 pt-1 md:flex md:w-auto md:flex-wrap md:justify-center md:gap-3 md:pt-1.5",
  action: "h-12 px-4 text-[15px] md:h-[54px] md:px-[26px] md:text-base",
  chips:
    "no-scrollbar -mx-5 flex w-[calc(100%+40px)] gap-2 overflow-x-auto px-5 md:mx-0 md:w-auto md:flex-wrap md:justify-center md:overflow-visible md:px-0",
  chip: "inline-flex h-8 flex-none items-center gap-[7px] rounded-full border border-line-strong px-3 text-[13px] text-soft",
  strip:
    "relative hidden flex-col items-center gap-[22px] border-t border-line pt-9 pb-11 md:flex",
  marqueeMask:
    "w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)]",
  marqueeTrack:
    "flex w-max animate-marquee hover:[animation-play-state:paused]",
  logo: "mr-14 inline-flex flex-none items-center gap-3 text-[22px] font-semibold tracking-[-0.02em] whitespace-nowrap text-[#6a6d75] transition-colors duration-300 hover:text-(--brand)",
  mobileBlock: "relative flex flex-col gap-10 pb-10 md:hidden",
  mobileLogos: "no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5",
  mobileLogo: "flex w-[76px] flex-none flex-col items-center gap-2 text-center",
  appIcon:
    "flex size-16 items-center justify-center rounded-[18px] border border-line-strong bg-[linear-gradient(150deg,#1d1e22,#0d0e10)]",
};
