import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "../../query/query-keys";
import { templateTexturesApi } from "../../services/template-textures.api";

function positiveAccountId(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  const parsed = Number(trimmed);
  if (!Number.isInteger(parsed) || parsed <= 0 || String(parsed) !== trimmed) return null;
  return trimmed;
}

/**
 * Published template textures for selection UIs (GET /api/template-textures/ui).
 * A numeric accountId includes that account's private textures.
 *
 * @see src/app/sandbox/data-lab/.doc/requests/template-textures-ui-endpoint-handoff.md
 */
export function useTemplateTexturesUi(options?: { accountId?: string; enabled?: boolean }) {
  const enabled = options?.enabled ?? true;
  const accountId = positiveAccountId(options?.accountId);
  return useQuery({
    queryKey: accountId
      ? ([...queryKeys.templateTextures.ui, accountId] as const)
      : queryKeys.templateTextures.ui,
    queryFn: () => templateTexturesApi.getTemplateTexturesUi(accountId),
    staleTime: 0,
    retry: 1,
    enabled,
  });
}
