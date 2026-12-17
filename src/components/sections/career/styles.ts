export const styles = {
  header: "flex items-end justify-between gap-4",
  arrows: "flex flex-none gap-2",
  arrow:
    "flex size-11 items-center justify-center rounded-full border border-line-strong text-fg transition-colors hover:bg-surface-2 disabled:cursor-default disabled:text-[#45474d] disabled:hover:bg-transparent",
  scroller:
    "no-scrollbar mt-10 flex snap-x snap-mandatory scroll-smooth gap-4 overflow-x-auto lg:gap-5",
  card: "flex w-[340px] flex-none snap-start flex-col gap-4 rounded-[18px] border border-line bg-surface p-6 lg:w-[400px] lg:p-7",
  cardTitle: "m-0 text-[22px] leading-[1.25] font-semibold tracking-[-0.01em]",
  cardIcon:
    "flex size-11 items-center justify-center rounded-xl border border-line-strong",
  decisions: "m-0 flex list-disc flex-col gap-1.5 pl-[18px] text-sm text-soft",
  dots: "mt-6 flex justify-center gap-1.5",
  list: "mt-6 flex flex-col gap-3",
  item: "rounded-2xl border bg-surface transition-colors",
  itemButton:
    "flex w-full items-start gap-3.5 rounded-2xl px-4 py-[18px] text-left",
  itemBody:
    "mx-4 flex animate-pop flex-col gap-3 border-t border-line pt-4 pb-5",
};
