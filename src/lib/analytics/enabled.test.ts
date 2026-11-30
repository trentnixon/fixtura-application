import { describe, expect, it } from "vitest";

import { canCaptureAnalytics, isAnalyticsConfigured } from "./enabled";

describe("analytics enabled", () => {
  it("requires posthog key only (always-on when key present)", () => {
    expect(isAnalyticsConfigured({ posthogKey: "phc_test" })).toBe(true);
    expect(isAnalyticsConfigured({ featureAnalytics: "false", posthogKey: "phc_test" })).toBe(true);
    expect(isAnalyticsConfigured({ posthogKey: "" })).toBe(false);
  });

  it("requires configured and initialized state to capture", () => {
    expect(canCaptureAnalytics({ configured: true, initialized: true })).toBe(true);
    expect(canCaptureAnalytics({ configured: false, initialized: true })).toBe(false);
  });
});
