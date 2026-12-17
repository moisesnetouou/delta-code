import type { ExperienceStage } from "@/data/portfolio-data";
import type { Content } from "@/i18n/dictionary";

export interface StageViewProps {
  stages: ExperienceStage[];
  active: number;
  onSelect: (index: number) => void;
  t: Content["experience"];
}
