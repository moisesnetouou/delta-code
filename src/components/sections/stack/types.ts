import type { Tool } from "@/data/portfolio-data";
import type { Content } from "@/i18n/dictionary";

export interface ToolGroupProps {
  title: string;
  items: Tool[];
  t: Content["stack"];
}
