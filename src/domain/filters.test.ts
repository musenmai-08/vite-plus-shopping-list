import { describe, expect, it } from "vite-plus/test";
import { filterShoppingItems } from "./filters";
import type { ShoppingItem } from "./shoppingItem";

const createItem = (override: Partial<ShoppingItem>): ShoppingItem => ({
  id: "item-1",
  name: "牛乳",
  category: "食品",
  storeName: "駅前スーパー",
  unitPrice: 100,
  quantity: 1,
  status: "unpurchased",
  createdAt: "2026-06-22T00:00:00.000Z",
  updatedAt: "2026-06-22T00:00:00.000Z",
  ...override,
});

describe("filterShoppingItems", () => {
  it("filters by purchase status and category with AND conditions", () => {
    const items = [
      createItem({ id: "food-unpurchased", category: "食品", status: "unpurchased" }),
      createItem({ id: "food-purchased", category: "食品", status: "purchased" }),
      createItem({ id: "daily-unpurchased", category: "日用品", status: "unpurchased" }),
    ];

    const filteredItems = filterShoppingItems(items, {
      purchaseStatus: "unpurchased",
      category: "食品",
      storeName: null,
    });

    expect(filteredItems.map((item) => item.id)).toEqual(["food-unpurchased"]);
  });

  it("filters by store name when it is specified", () => {
    const items = [
      createItem({ id: "supermarket", storeName: "駅前スーパー" }),
      createItem({ id: "drugstore", storeName: "ドラッグストア" }),
    ];

    const filteredItems = filterShoppingItems(items, {
      purchaseStatus: "all",
      category: "all",
      storeName: "ドラッグストア",
    });

    expect(filteredItems.map((item) => item.id)).toEqual(["drugstore"]);
  });
});
