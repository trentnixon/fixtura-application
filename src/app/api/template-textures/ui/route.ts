import * as Sentry from "@sentry/nextjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { normalizeErrorFieldToString } from "@/lib/api/normalize-error-field";
import { AUTH_COOKIE_NAME } from "@/lib/auth/auth-constants";
import { getStrapiUrl } from "@/lib/config/env";

/**
 * BFF: GET /api/template-textures/ui → Strapi published template textures for UI selection.
 * @see src/app/sandbox/data-lab/.doc/requests/template-textures-ui-endpoint-handoff.md
 */
export async function GET(request: Request) {
  const strapiUrl = getStrapiUrl();
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!strapiUrl) {
    return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  }

  const rawAccountId = new URL(request.url).searchParams.get("accountId");
  let accountQuery = "";
  if (rawAccountId !== null && rawAccountId !== "") {
    const parsed = Number(rawAccountId);
    if (!Number.isInteger(parsed) || parsed <= 0 || String(parsed) !== rawAccountId) {
      return NextResponse.json({ error: "Invalid account id" }, { status: 400 });
    }
    accountQuery = `?accountId=${encodeURIComponent(String(parsed))}`;
  }

  try {
    const strapiRes = await fetch(`${strapiUrl}/api/template-textures/ui${accountQuery}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    const contentType = strapiRes.headers.get("content-type");
    const isJson = contentType?.includes("application/json");
    const payload = isJson ? await strapiRes.json() : await strapiRes.text();

    if (!strapiRes.ok) {
      let message: string;
      if (typeof payload === "object" && payload !== null && "error" in payload) {
        const raw = (payload as { error?: unknown }).error;
        message = normalizeErrorFieldToString(raw) ?? "Strapi error";
      } else if (typeof payload === "string") {
        message = payload.trim() || "Strapi error";
      } else {
        message = "Strapi error";
      }

      if (strapiRes.status === 403) {
        return NextResponse.json(
          {
            error: message,
            hint: "Enable Strapi permission Template-texture → getTemplateTexturesForUi for the Authenticated role.",
          },
          { status: 403 },
        );
      }

      return NextResponse.json({ error: message }, { status: strapiRes.status });
    }

    return NextResponse.json(payload);
  } catch (error) {
    Sentry.captureException(error);
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
