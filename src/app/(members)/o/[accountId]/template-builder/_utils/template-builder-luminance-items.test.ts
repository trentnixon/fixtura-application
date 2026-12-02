import { describe, expect, it } from "vitest";

import { visibleLuminanceItemsForAccount } from "./template-builder-luminance-items";

import type { TemplateLuminanceItem } from "@/types/api/all-template-options";

function plate(
  id: number,
  options: { isPrivate?: boolean; ownerAccountId?: number | null } = {},
): TemplateLuminanceItem {
  return {
    id,
    name: `Plate ${id}`,
    ...(options.isPrivate === undefined ? {} : { isPrivate: options.isPrivate }),
    ...(options.ownerAccountId === undefined
      ? {}
      : {
          acc_client_account:
            options.ownerAccountId === null ? null : { id: options.ownerAccountId },
        }),
    image: null,
  };
}

describe("visibleLuminanceItemsForAccount", () => {
  it("keeps a public plate for account 705", () => {
    const items = visibleLuminanceItemsForAccount({
      items: [plate(8, { isPrivate: false })],
      accountId: "705",
    });

    expect(items.map((item) => item.id)).toEqual([8]);
  });

  it("hides a private plate owned by another account", () => {
    const items = visibleLuminanceItemsForAccount({
      items: [plate(8, { isPrivate: true, ownerAccountId: 412 })],
      accountId: "705",
    });

    expect(items).toEqual([]);
  });

  it("shows a private plate when the account id matches", () => {
    const items = visibleLuminanceItemsForAccount({
      items: [plate(8, { isPrivate: true, ownerAccountId: 705 })],
      accountId: "705",
    });

    expect(items.map((item) => item.id)).toEqual([8]);
  });

  it("hides a private plate with no owning account", () => {
    const items = visibleLuminanceItemsForAccount({
      items: [plate(8, { isPrivate: true, ownerAccountId: null })],
      accountId: "705",
    });

    expect(items).toEqual([]);
  });

  it("keeps a plate when isPrivate is omitted", () => {
    const items = visibleLuminanceItemsForAccount({
      items: [plate(8)],
      accountId: "705",
    });

    expect(items.map((item) => item.id)).toEqual([8]);
  });
});
