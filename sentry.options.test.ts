import { describe, expect, it } from "vitest";

import { SENTRY_DSN, buildSentryInitOptions } from "./sentry.options";

describe("buildSentryInitOptions", () => {
  it.each(["node", "edge", "client"] as const)(
    "shares DSN and baseline policy for %s",
    (runtime) => {
      const options = buildSentryInitOptions(runtime);
      expect(options.dsn).toBe(SENTRY_DSN);
      expect(options.tracesSampleRate).toBe(0);
      expect(options.enableLogs).toBe(true);
      expect(options.sendDefaultPii).toBe(true);
    },
  );

  it("skips OpenTelemetry setup on node only", () => {
    expect(buildSentryInitOptions("node").skipOpenTelemetrySetup).toBe(true);
    expect(buildSentryInitOptions("edge").skipOpenTelemetrySetup).toBeUndefined();
    expect(buildSentryInitOptions("client").skipOpenTelemetrySetup).toBeUndefined();
  });
});
