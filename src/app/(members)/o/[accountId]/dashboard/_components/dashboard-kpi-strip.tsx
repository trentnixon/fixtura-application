import { IconChartBar } from "@tabler/icons-react";

import { MetricComparisonCard } from "@/components/cards";
import { TypographyMuted } from "@/components/typography";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BRANDING_CONTAINER_HEADER_CLASS_NAME,
  BrandingContainerHeaderTitle,
} from "@/features/branding/components/branding-container-header-title";
import { captureUserAction } from "@/lib/analytics";
import { accountScopedRoutes } from "@/lib/config/account-routes";
import { cn } from "@/lib/utils";

import { DashboardCardPrimaryCta } from "./dashboard-card-cta";
import { DASHBOARD_CTA_LABELS } from "../_consts/dashboard-cta-labels";

import type { AccountAnalyticsOverviewMeta, AccountAnalyticsRollup } from "@/types/api/account";

type DashboardKpiStripProps = {
  accountId: string;
  isPending: boolean;
  rollup: AccountAnalyticsRollup | null;
  analyticsMeta: AccountAnalyticsOverviewMeta | null;
};

const KPI_ITEMS = [
  { key: "totalRenders", label: "Total renders" },
  { key: "totalCompleteRenders", label: "Completed" },
  { key: "totalProcessingRenders", label: "Processing" },
  { key: "totalDownloads", label: "Downloads" },
] as const satisfies ReadonlyArray<{
  key: keyof Pick<
    AccountAnalyticsRollup,
    "totalRenders" | "totalCompleteRenders" | "totalProcessingRenders" | "totalDownloads"
  >;
  label: string;
}>;

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function summaryByline(meta: AccountAnalyticsOverviewMeta | null): string {
  if (meta?.from && meta?.to) {
    return `Render and download totals for ${formatShortDate(meta.from)} – ${formatShortDate(meta.to)}.`;
  }
  return "Render and download totals for your organisation.";
}

function ComparisonMetricCell({ label, value }: { label: string; value: number }) {
  return (
    <div className="border-border/50 bg-muted/50 flex flex-col overflow-hidden rounded-lg border p-0">
      <div className="border-border/40 border-b px-3 py-2">
        <TypographyMuted className="text-[10px] font-semibold tracking-tight uppercase">
          {label}
        </TypographyMuted>
      </div>
      <div className="mt-1 px-3 pb-3 text-2xl font-bold tabular-nums">{value}</div>
    </div>
  );
}

function RenderSummaryMetricsGrid({ rollup }: { rollup: AccountAnalyticsRollup }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {KPI_ITEMS.map(({ key, label }) => (
        <ComparisonMetricCell key={key} label={label} value={rollup[key]} />
      ))}
    </div>
  );
}

function RenderSummaryMetricsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton key={index} className="h-19 rounded-lg" />
      ))}
    </div>
  );
}

/** `card.metric.comparison-card` — render totals in comparison metric cells. */
export function DashboardKpiStrip({
  accountId,
  isPending,
  rollup,
  analyticsMeta,
}: DashboardKpiStripProps) {
  const bundlesHref = accountScopedRoutes.bundles(accountId);

  const body = isPending ? (
    <RenderSummaryMetricsSkeleton />
  ) : rollup ? (
    <RenderSummaryMetricsGrid rollup={rollup} />
  ) : (
    <TypographyMuted className="text-sm">No analytics in this range yet.</TypographyMuted>
  );

  return (
    <MetricComparisonCard
      className="h-full"
      data-card="card.metric.comparison-card"
      layout="card"
      headerClassName={cn(BRANDING_CONTAINER_HEADER_CLASS_NAME, "border-b border-white/15")}
      titleRowClassName="items-start"
      title={
        <BrandingContainerHeaderTitle
          icon={<IconChartBar className="size-5" aria-hidden />}
          title="Render summary"
          description={summaryByline(analyticsMeta)}
        />
      }
      body={body}
      footer={
        <DashboardCardPrimaryCta
          href={bundlesHref}
          disabled={isPending}
          onNavigate={() =>
            captureUserAction("dashboard_route_clicked", {
              destination: "bundles",
              accountId,
            })
          }
        >
          {DASHBOARD_CTA_LABELS.bundles}
        </DashboardCardPrimaryCta>
      }
    />
  );
}
