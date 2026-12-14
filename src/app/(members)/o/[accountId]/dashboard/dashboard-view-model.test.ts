import { describe, expect, it } from "vitest";

import { buildDashboardViewModel, resolveExternalOrganisationHref } from "./dashboard-view-model";

import type { AccountOrganisationContextData, AccountSettingsData } from "@/types/api/account";

function minimalOrgContext(
  over: Partial<AccountOrganisationContextData> = {},
): AccountOrganisationContextData {
  return {
    id: 575,
    account_type: 1,
    accountOrganisationDetails: {
      id: 1,
      Name: "Test Club",
      href: null,
      ParentLogo: null,
      Sport: null,
    },
    ...over,
  };
}

function minimalSettings(over: Partial<AccountSettingsData> = {}): AccountSettingsData {
  return {
    Sport: null,
    account_type: null,
    ...over,
  } as AccountSettingsData;
}

describe("buildDashboardViewModel header context", () => {
  it("prefers organisation context sport over settings", () => {
    const view = buildDashboardViewModel({
      accountId: "575",
      me: undefined,
      settings: minimalSettings({ Sport: "AFL" }),
      branding: null,
      organisationContext: minimalOrgContext({
        accountOrganisationDetails: {
          id: 1,
          Name: "Test Club",
          href: null,
          ParentLogo: null,
          Sport: "Cricket",
        },
      }),
      analytics: null,
    });

    expect(view.sport).toBe("Cricket");
  });

  it("falls back to settings sport when organisation context has none", () => {
    const view = buildDashboardViewModel({
      accountId: "575",
      me: undefined,
      settings: minimalSettings({ Sport: "Netball" }),
      branding: null,
      organisationContext: minimalOrgContext(),
      analytics: null,
    });

    expect(view.sport).toBe("Netball");
  });

  it("resolves trimmed external organisation href for header link", () => {
    expect(
      resolveExternalOrganisationHref({
        id: 1,
        Name: "Test Club",
        href: "  https://playhq.com/org/example  ",
        ParentLogo: null,
        Sport: "Cricket",
      }),
    ).toBe("https://playhq.com/org/example");
    expect(
      resolveExternalOrganisationHref({
        id: 1,
        Name: "X",
        href: "  ",
        ParentLogo: null,
        Sport: null,
      }),
    ).toBe(null);
  });
});
