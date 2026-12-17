import type { CareerProject } from "@/data/portfolio-data";
import type { Content } from "@/i18n/dictionary";

export interface CareerViewProps {
  projects: CareerProject[];
  t: Content["career"];
}
