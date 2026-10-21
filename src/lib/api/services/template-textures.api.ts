import { apiClient } from "../client/fetch-client";
import { appRoutes } from "../routes/route-definitions";

import type { GetTemplateTexturesForUiResponse } from "@/types/api/template-textures";

export const templateTexturesApi = {
  getTemplateTexturesUi: (accountId?: string | null) => {
    const path = accountId
      ? `${appRoutes.templateTextures.ui.path}?accountId=${encodeURIComponent(accountId)}`
      : appRoutes.templateTextures.ui.path;
    return apiClient.get<GetTemplateTexturesForUiResponse>(path);
  },
};
