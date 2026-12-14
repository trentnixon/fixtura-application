"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const BADGE_CLASS =
  "border-amber-500/30 bg-amber-500/15 text-amber-800 shadow-sm dark:text-amber-400";

export function DashboardUnsavedTemplatePreviewBadge({ className }: { className?: string }) {
  return (
    <Badge role="status" variant="outline" className={cn(BADGE_CLASS, className)}>
      Changes are not saved
    </Badge>
  );
}
