"use client";

import { IconEye } from "@tabler/icons-react";

import { TypographyH4, TypographyMuted } from "@/components/typography";
import { captureUserAction } from "@/lib/analytics";
import { useSeasonHubRecon, useSeasonHubStats } from "@/lib/api/hooks/season-hub";
import { accountScopedRoutes } from "@/lib/config/account-routes";
import { useSeasonHubQueriesEnabled } from "@/lib/support/use-season-hub-queries-enabled";

import { DashboardCardOutlineCta } from "./dashboard-card-cta";
import { TrackingSummary } from "../../season/_components/shared/tracking-summary";
import { DASHBOARD_CTA_LABELS } from "../_consts/dashboard-cta-labels";

/** `container.header.stacked-actions.default` — header, content, wrapping action row. */
export function DashboardVisionRouteCard({ accountId }: { accountId: string }) {
  const seasonHubEnabled = useSeasonHubQueriesEnabled(accountId);
  const seasonStatsQuery = useSeasonHubStats(accountId, { enabled: seasonHubEnabled });
  const seasonReconQuery = useSeasonHubRecon(accountId, { enabled: seasonHubEnabled });

  const isPending = seasonHubEnabled && (seasonStatsQuery.isPending || seasonReconQuery.isPending);
  const reconData = seasonReconQuery.data?.data;
  const statsData = seasonStatsQuery.data?.data;

  return (
    <div className="bg-background rounded-lg border p-5">
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <TypographyH4 className="text-sm font-semibold">Vision</TypographyH4>
          <TypographyMuted className="text-xs">
            Competitions, grades, and fixtures Fixtura tracks for this organisation.
          </TypographyMuted>
        </div>
        <IconEye className="text-primary size-5 shrink-0" stroke={1.5} aria-hidden />
      </div>

      <div className="mt-4">
        <TrackingSummary
          shell="none"
          showTitle={false}
          counts={{
            competitions: reconData?.counts.competitions ?? statsData?.summary.competitions ?? 0,
            grades: reconData?.counts.grades ?? statsData?.summary.grades ?? 0,
            teams: statsData?.summary.teams ?? reconData?.counts.teams ?? 0,
            fixtures: statsData?.summary.fixtures ?? reconData?.counts.fixtures ?? 0,
          }}
          lastUpdatedAt={statsData?.freshness?.lastUpdatedAt}
          isPending={isPending}
        />
      </div>

      <div className="mt-4 flex justify-end">
        <DashboardCardOutlineCta
          href={accountScopedRoutes.season(accountId)}
          disabled={isPending}
          onNavigate={() =>
            captureUserAction("dashboard_route_clicked", {
              destination: "vision",
              accountId,
            })
          }
        >
          {DASHBOARD_CTA_LABELS.vision}
        </DashboardCardOutlineCta>
      </div>
    </div>
  );
}
