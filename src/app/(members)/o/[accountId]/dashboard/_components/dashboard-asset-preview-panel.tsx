"use client";

import { useMemo, useState } from "react";

import {
  ImageOptionsAssetsPicker,
  useImageOptionsAssetsPicker,
} from "@/components/pickers/assets-list-for-selection";
import { DEFAULT_REMOTION_SANDBOX_COMPOSITION_ID } from "@/components/remotion/_constants/remotion-composition";
import { isRemotionSandboxCricketCompositionId } from "@/components/remotion/_constants/remotion-datasets";
import { TypographyMuted } from "@/components/typography";
import {
  isCricketSport,
  resolveTemplateModeSlugFromBranding,
  useRemotionAssetPreview,
} from "@/features/remotion-asset-preview";
import { useAccountPreviewMediaSelection } from "@/features/remotion-asset-preview/hooks/use-account-preview-media-selection";
import { useResolvedSavedRemotionPreviewSource } from "@/features/remotion-asset-preview/hooks/use-resolved-saved-remotion-preview-source";
import { captureUserAction } from "@/lib/analytics";
import {
  isAccountMediaLibraryGatewayRedirect,
  useAccountMediaLibrary,
} from "@/lib/api/hooks/account/useAccountMediaLibrary";
import {
  isAccountSponsorsGatewayRedirect,
  useAccountSponsors,
} from "@/lib/api/hooks/account/useAccountSponsors";
import { useTemplateModesUi } from "@/lib/api/hooks/template-modes/useTemplateModesUi";
import { accountScopedRoutes } from "@/lib/config/account-routes";

import { DashboardAssetPreviewBrandingDebug } from "./dashboard-asset-preview-branding-debug";
import { DashboardAssetPreviewHeroStage } from "./dashboard-asset-preview-hero-stage";
import { DashboardCardOutlineCta } from "./dashboard-card-cta";
import { DashboardQuickTemplatePicker } from "./dashboard-quick-template-picker";
import { DashboardUnsavedTemplatePreviewBadge } from "./dashboard-unsaved-template-preview-badge";
import { DASHBOARD_CTA_LABELS } from "../_consts/dashboard-cta-labels";

import type { AccountBrandingData } from "@/types/api/account";
import type { TemplateCategoryCatalogItem } from "@/types/api/all-template-options";
import type { ReactNode } from "react";

type DashboardAssetPreviewPanelProps = {
  accountId: string;
  sport: string | null;
  branding: AccountBrandingData | null;
  logoUrl: string | null;
  templateCategoryCatalog?: TemplateCategoryCatalogItem[];
  debugPlacement?: "carousel" | "below" | "none";
  showAssetPicker?: boolean;
  previewTitle?: ReactNode;
  compactPreview?: boolean;
};

export function DashboardAssetPreviewPanel({
  accountId,
  sport,
  branding,
  logoUrl,
  templateCategoryCatalog = [],
  debugPlacement = "carousel",
  showAssetPicker = true,
  previewTitle: _previewTitle = null,
  compactPreview: _compactPreview = true,
}: DashboardAssetPreviewPanelProps) {
  const [quickTemplateCategoryId, setQuickTemplateCategoryId] = useState<number | null>(null);

  const imageOptions = useImageOptionsAssetsPicker({
    accountId,
    ...(sport != null && sport.trim() !== "" ? { lockSportFilterTo: sport } : {}),
  });

  const draftOverride = useMemo(
    () =>
      quickTemplateCategoryId != null ? { templateCategoryId: quickTemplateCategoryId } : null,
    [quickTemplateCategoryId],
  );

  const exampleCompositionId = useMemo(() => {
    const fromAsset = imageOptions.selected?.CompositionID;
    if (isRemotionSandboxCricketCompositionId(fromAsset)) {
      return fromAsset;
    }
    return DEFAULT_REMOTION_SANDBOX_COMPOSITION_ID;
  }, [imageOptions.selected]);

  const sponsorsQuery = useAccountSponsors(accountId);
  const templateModesQuery = useTemplateModesUi();
  const mediaQuery = useAccountMediaLibrary(accountId);
  const mediaItems =
    mediaQuery.data && !isAccountMediaLibraryGatewayRedirect(mediaQuery.data)
      ? mediaQuery.data.data.items
      : [];
  const { selectedItem } = useAccountPreviewMediaSelection(accountId, mediaItems);

  const {
    source: remotionSource,
    status: savedSourceStatus,
    catalogError,
    previewBranding,
    savedPreviewDraft,
    useBackground,
  } = useResolvedSavedRemotionPreviewSource({
    accountId,
    branding,
    previewImage: selectedItem?.image ?? null,
    templateCategoryCatalog,
    draftOverride,
  });

  const usesImage = useBackground === "Image";

  const templateModeSlug = useMemo(
    () =>
      resolveTemplateModeSlugFromBranding(
        previewBranding ?? branding,
        templateModesQuery.data?.data ?? [],
      ),
    [branding, previewBranding, templateModesQuery.data],
  );

  const accountSponsors = useMemo(() => {
    const d = sponsorsQuery.data;
    if (!d || isAccountSponsorsGatewayRedirect(d)) return null;
    return d.data.items;
  }, [sponsorsQuery.data]);

  const remotionAssetPreview = useRemotionAssetPreview({
    sport,
    source: remotionSource,
    logoUrl,
    templateModeSlug,
    templateCategoryCatalog,
    exampleCompositionId,
    accountSponsors,
  });

  const brandingSettingsDebug = useMemo(
    () => (
      <DashboardAssetPreviewBrandingDebug
        branding={previewBranding ?? branding}
        templateModeSlug={templateModeSlug}
        templateCategoryCatalog={templateCategoryCatalog}
        accountSponsors={accountSponsors}
      />
    ),
    [accountSponsors, branding, previewBranding, templateCategoryCatalog, templateModeSlug],
  );

  const shouldShowAssetPicker = showAssetPicker && isCricketSport(sport);
  const selectedAssetLabel =
    imageOptions.selected?.Name?.trim() || imageOptions.selected?.CompositionID?.trim() || null;
  const previewState =
    savedSourceStatus === "catalog-error"
      ? {
          ...remotionAssetPreview,
          status: "error" as const,
          data: null,
          loadError: catalogError ?? "Could not load template preview settings.",
        }
      : savedSourceStatus === "loading-catalog"
        ? { ...remotionAssetPreview, status: "loading" as const, data: null }
        : usesImage && (mediaQuery.isError || isAccountMediaLibraryGatewayRedirect(mediaQuery.data))
          ? {
              ...remotionAssetPreview,
              status: "error" as const,
              data: null,
              loadError: "Could not load preview images.",
            }
          : usesImage && mediaQuery.isPending
            ? { ...remotionAssetPreview, status: "loading" as const, data: null }
            : remotionAssetPreview;

  const savedTemplateCategoryId = savedPreviewDraft?.templateCategoryId ?? null;
  const hasUnsavedTemplatePreview =
    quickTemplateCategoryId != null && quickTemplateCategoryId !== savedTemplateCategoryId;

  return (
    <div className="bg-background min-w-0 overflow-hidden rounded-lg border">
      <div className="border-border bg-muted/30 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b px-5 py-3">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            {selectedAssetLabel ? (
              <p className="truncate text-sm font-medium">{selectedAssetLabel}</p>
            ) : (
              <p className="text-sm font-medium">Branded compositions</p>
            )}
            {hasUnsavedTemplatePreview ? <DashboardUnsavedTemplatePreviewBadge /> : null}
          </div>
          {shouldShowAssetPicker ? (
            <TypographyMuted className="text-xs">
              Choose an asset type to refresh the preview.
            </TypographyMuted>
          ) : (
            <TypographyMuted className="text-xs">
              Sample preview for your organisation.
            </TypographyMuted>
          )}
        </div>
        <DashboardCardOutlineCta
          href={accountScopedRoutes.templateBuilder(accountId)}
          onNavigate={() =>
            captureUserAction("dashboard_route_clicked", {
              destination: "template_builder",
              accountId,
            })
          }
        >
          {DASHBOARD_CTA_LABELS.templateBuilder}
        </DashboardCardOutlineCta>
      </div>

      {shouldShowAssetPicker || templateCategoryCatalog.some((category) => !category.isPrivate) ? (
        <div className="border-border border-b px-5 py-3">
          <div className="flex flex-wrap items-end gap-3">
            {shouldShowAssetPicker ? (
              <ImageOptionsAssetsPicker
                accountId={accountId}
                compact
                inline
                isSelect
                hideSelectLabel
                hideStatusSummary
                organisationSport={sport}
                className="max-w-none min-w-[18rem] flex-1"
              />
            ) : null}
            <DashboardQuickTemplatePicker
              accountId={accountId}
              categories={templateCategoryCatalog}
              savedCategoryId={savedTemplateCategoryId}
              value={quickTemplateCategoryId}
              onChange={setQuickTemplateCategoryId}
              disabled={savedSourceStatus !== "ready"}
              inline
            />
          </div>
        </div>
      ) : null}

      <div className="bg-muted/20 flex min-h-[min(56vh,460px)] items-center justify-center overflow-x-clip px-5 py-5">
        <DashboardAssetPreviewHeroStage state={previewState} />
      </div>

      {debugPlacement === "below" || debugPlacement === "carousel" ? (
        <div className="border-border bg-muted/35 shrink-0 space-y-2 border-t p-5">
          <p className="text-muted-foreground text-[0.65rem] font-semibold tracking-wide uppercase">
            User settings (debug)
          </p>
          {brandingSettingsDebug}
        </div>
      ) : null}
    </div>
  );
}
