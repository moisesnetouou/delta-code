import type { IconName } from "@/components/ui/icons";

export interface ContactRow {
  href: string;
  icon: IconName;
  color: string;
  title: string;
  description: string;
}
