import type { TemplateLuminanceItem } from "@/types/api/all-template-options";

export function visibleLuminanceItemsForAccount({
  items,
  accountId,
}: {
  items: TemplateLuminanceItem[];
  accountId: string;
}): TemplateLuminanceItem[] {
  const accountNumericId = Number(accountId);
  return items.filter((item) => {
    if (item.isPrivate !== true) return true;
    return item.acc_client_account?.id === accountNumericId;
  });
}
