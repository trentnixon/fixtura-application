import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

describe("Account Remotion Preview vendor bundle layout", () => {
  it("keeps generated preview bundles out of the repository root", () => {
    const repoRoot = join(import.meta.dirname, "../../..");
    expect(existsSync(join(repoRoot, "preview.mjs"))).toBe(false);
    expect(existsSync(join(repoRoot, "preview.d.ts"))).toBe(false);
    expect(existsSync(join(repoRoot, "preview.mjs.map"))).toBe(false);
  });

  it("exposes the vendor entry under fixtura-remotion-assets", () => {
    const vendorDir = join(import.meta.dirname);
    expect(existsSync(join(vendorDir, "preview.mjs"))).toBe(true);
    expect(existsSync(join(vendorDir, "preview.d.ts"))).toBe(true);
  });
});
