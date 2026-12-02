/** Shared Sentry init policy for Next.js node, edge, and browser runtimes. */

export const SENTRY_DSN =
  "https://cdf9028ff8e7f4ec22dbbd1df112f328@o4507144238202880.ingest.de.sentry.io/4509941689417808";

export type SentryRuntime = "node" | "edge" | "client";

export type SentryInitOptions = {
  dsn: string;
  tracesSampleRate: number;
  enableLogs: boolean;
  sendDefaultPii: boolean;
  skipOpenTelemetrySetup?: boolean;
};

/** Client and product traces stay off unless telemetry is intentionally enabled. */
const TRACES_SAMPLE_RATE = 0;

export function buildSentryInitOptions(runtime: SentryRuntime): SentryInitOptions {
  const options: SentryInitOptions = {
    dsn: SENTRY_DSN,
    tracesSampleRate: TRACES_SAMPLE_RATE,
    enableLogs: true,
    sendDefaultPii: true,
  };

  if (runtime === "node") {
    options.skipOpenTelemetrySetup = true;
  }

  return options;
}
