import { Suspense } from "react";

import { buildPageMetadata } from "@/lib/metadata/buildMetadata";

import { DashboardLoadingSkeleton } from "./_components/dashboard-loading-skeleton";
import { DashboardContent } from "./dashboard-content";

export const metadata = buildPageMetadata({
  title: "Dashboard",
  description: "View your organisation overview and tools in Fixtura Members.",
});

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ accountId: string }>;
}) {
  const { accountId } = await params;

  return (
    <Suspense fallback={<DashboardLoadingSkeleton />}>
      <DashboardContent accountId={accountId} />
    </Suspense>
  );
}
