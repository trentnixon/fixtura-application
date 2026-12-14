import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { DASHBOARD_LOOK_AND_FEEL_OUTLINE_CTA_CLASS } from "../_consts/look-and-feel-outline-cta";

import type { ReactNode } from "react";

type DashboardCardCtaProps = {
  href: string;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
  onNavigate?: () => void;
};

/** Full-width brand CTA for sidebar metric / flush cards. */
export function DashboardCardPrimaryCta({
  href,
  children,
  disabled,
  className,
  onNavigate,
}: DashboardCardCtaProps) {
  return (
    <Button variant="brand" className={cn("w-full", className)} asChild disabled={disabled}>
      <Link href={href} {...(onNavigate ? { onClick: onNavigate } : {})}>
        {children}
      </Link>
    </Button>
  );
}

/** Compact outline CTA for main-column dashboard modules. */
export function DashboardCardOutlineCta({
  href,
  children,
  disabled,
  className,
  onNavigate,
}: DashboardCardCtaProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      className={cn(DASHBOARD_LOOK_AND_FEEL_OUTLINE_CTA_CLASS, className)}
      asChild
      disabled={disabled}
    >
      <Link href={href} {...(onNavigate ? { onClick: onNavigate } : {})}>
        {children}
      </Link>
    </Button>
  );
}
