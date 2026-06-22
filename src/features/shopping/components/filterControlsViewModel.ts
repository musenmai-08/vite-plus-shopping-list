import type { ShoppingItem } from "../../../domain/shoppingItem";

export const createStoreNameOptions = (items: ShoppingItem[]): string[] =>
  Array.from(
    new Set(items.map((item) => item.storeName).filter((storeName) => storeName.length > 0)),
  ).sort((left, right) => left.localeCompare(right, "ja-JP"));
