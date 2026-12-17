export const styles = {
  card: "mt-8 flex flex-col gap-6 rounded-2xl border border-line bg-surface p-[18px] md:mt-12 md:gap-8 md:rounded-[20px] md:p-8 lg:gap-10 lg:p-10",
  cardHeader: "flex flex-wrap items-start justify-between gap-x-8 gap-y-4",
  role: "m-0 text-[17px] leading-[1.2] font-semibold tracking-[-0.02em] md:text-[28px]",
  tablist: "relative grid grid-cols-4 gap-7",
  tab: "group flex min-h-11 flex-col items-start gap-2 pb-1 text-left",
  dot: "mb-3 size-[15px] rounded-full border transition-shadow",
  panel: "flex flex-wrap gap-x-14 gap-y-8 border-t border-line pt-8",
  lead: "m-0 text-[19px] leading-[1.55] text-pretty",
  bullets: "m-0 flex list-disc flex-col gap-[9px] pl-5 text-base text-soft",
  vertical: "relative list-none",
  vStep: "relative pl-[34px]",
  vButton:
    "relative flex min-h-[60px] w-full flex-col items-start gap-0.5 py-2 text-left",
};

export function stageColors(on: boolean, done: boolean) {
  return {
    ring: done ? "#00D9FF" : "#45474D",
    fill: on ? "#00D9FF" : done ? "#0B2A31" : "#111214",
    glow: on
      ? "0 0 0 5px rgba(0, 217, 255, 0.14), 0 0 22px rgba(0, 217, 255, 0.55)"
      : "none",
    period: on ? "#00D9FF" : "#8D9099",
    title: on ? "#F2F2F3" : "#B4B6BD",
  };
}
