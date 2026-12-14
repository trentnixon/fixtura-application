"use client";

import { useMemo } from "react";

import { categoryLabel } from "@/components/pickers/template-category/_utils";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { captureUserAction } from "@/lib/analytics";
import { cn } from "@/lib/utils";

import type { TemplateCategoryCatalogItem } from "@/types/api/all-template-options";

type DashboardQuickTemplatePickerProps = {
  accountId: string;
  categories: TemplateCategoryCatalogItem[];
  savedCategoryId: number | null;
  value: number | null;
  onChange: (categoryId: number) => void;
  disabled?: boolean;
  /** Match `ImageOptionsAssetsPicker` inline toolbar layout. */
  inline?: boolean;
};

export function DashboardQuickTemplatePicker({
  accountId,
  categories,
  savedCategoryId,
  value,
  onChange,
  disabled = false,
  inline = false,
}: DashboardQuickTemplatePickerProps) {
  const publishedCategories = useMemo(
    () => categories.filter((category) => !category.isPrivate),
    [categories],
  );

  const selectValue = useMemo(() => {
    const effectiveId = value ?? savedCategoryId;
    if (effectiveId != null && publishedCategories.some((c) => c.id === effectiveId)) {
      return String(effectiveId);
    }
    const first = publishedCategories[0];
    return first != null ? String(first.id) : "";
  }, [publishedCategories, savedCategoryId, value]);

  if (publishedCategories.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        inline
          ? "grid min-w-56 flex-1 gap-1"
          : "flex min-w-[10rem] flex-col gap-1.5 sm:min-w-[12rem]",
      )}
    >
      <Label htmlFor="dashboard-quick-template-select" className="text-muted-foreground text-xs">
        View templates
      </Label>
      <Select
        value={selectValue}
        disabled={disabled || selectValue === ""}
        onValueChange={(next) => {
          const categoryId = Number(next);
          if (!Number.isInteger(categoryId) || categoryId <= 0) return;
          onChange(categoryId);
          captureUserAction("dashboard_quick_template_selected", {
            accountId,
            templateCategoryId: categoryId,
          });
        }}
      >
        <SelectTrigger
          id="dashboard-quick-template-select"
          className="bg-background h-9 w-full"
          aria-label="View templates"
        >
          <SelectValue placeholder="Select template" />
        </SelectTrigger>
        <SelectContent>
          {publishedCategories.map((category) => (
            <SelectItem key={category.id} value={String(category.id)}>
              {categoryLabel(category)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
