export const styles = {
  header: "flex flex-col gap-2.5 md:items-center md:gap-3.5 md:text-center",
  groups:
    "mt-6 grid overflow-hidden rounded-2xl border border-line bg-surface md:mt-9 md:grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] md:gap-3 md:overflow-visible md:rounded-none md:border-0 md:bg-transparent",
  group:
    "flex flex-col gap-1.5 border-line px-4 pt-4 pb-[18px] not-first:border-t md:gap-4 md:rounded-2xl md:border md:bg-surface md:p-[22px] md:not-first:border-t",
  groupTitle:
    "m-0 flex items-center gap-2.5 text-base leading-[1.3] font-semibold md:text-[15px]",
  items:
    "m-0 flex list-none flex-wrap pl-[18px] text-sm leading-[1.6] text-soft md:flex-col md:gap-2.5 md:pl-0 md:text-[15px] md:leading-[1.4]",
  item: "max-md:after:mx-1.5 max-md:after:content-['·'] max-md:last:after:content-none",
  env: "mt-10 flex flex-col gap-6 border-t border-line pt-9 md:mt-16 md:gap-7 md:pt-12",
  tile: "group relative h-[150px] overflow-hidden rounded-[18px] border bg-surface p-[22px] lg:h-[172px]",
  tileIcon:
    "absolute right-[-38px] bottom-[-44px] flex size-[150px] -rotate-10 items-center justify-center rounded-[36px] border border-line-strong bg-[linear-gradient(150deg,#1d1e22,#0d0e10)] transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-x-2 group-hover:-translate-y-2 group-hover:-rotate-3",
  tileShade:
    "absolute inset-0 bg-[linear-gradient(115deg,var(--color-surface)_34%,rgba(17,18,20,0.55)_60%,rgba(17,18,20,0)_85%)]",
  appIcon:
    "relative flex size-16 items-center justify-center rounded-[18px] border border-line-strong bg-[linear-gradient(150deg,#1d1e22,#0d0e10)]",
};
