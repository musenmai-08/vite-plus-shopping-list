import { describe, expect, it } from "vite-plus/test";
import { categories, purchaseStatuses, type ShoppingItem } from "./shoppingItem";

describe("shopping item types", () => {
  it("defines the categories from the spec", () => {
    expect(categories).toEqual(["食品", "日用品", "衣類", "趣味", "その他"]);
  });

  it("defines the purchase statuses used by shopping items", () => {
    expect(purchaseStatuses).toEqual(["unpurchased", "purchased"]);
  });

  it("represents a shopping item with audit fields and integer yen values", () => {
    const item = {
      id: "item-1",
      name: "牛乳",
      category: "食品",
      storeName: "駅前スーパー",
      unitPrice: 198,
      quantity: 2,
      status: "unpurchased",
      createdAt: "2026-06-22T00:00:00.000Z",
      updatedAt: "2026-06-22T00:00:00.000Z",
    } satisfies ShoppingItem;

    expect(item.unitPrice).toBe(198);
    expect(item.quantity).toBe(2);
  });
});
