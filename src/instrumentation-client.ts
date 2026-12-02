import * as Sentry from "@sentry/nextjs";

import { buildSentryInitOptions } from "../sentry.options";

Sentry.init(buildSentryInitOptions("client"));

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
