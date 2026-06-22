import { describe, expect, it } from "vite-plus/test";
import { createShoppingItemListRows } from "./shoppingItemListViewModel";
import type { ShoppingItem } from "../../../domain/shoppingItem";

const createItem = (override: Partial<ShoppingItem>): ShoppingItem => ({
  id: "item-1",
  name: "牛乳",
  category: "食品",
  storeName: "",
  unitPrice: 198,
  quantity: 2,
  status: "unpurchased",
  createdAt: "2026-06-22T00:00:00.000Z",
  updatedAt: "2026-06-22T00:00:00.000Z",
  ...override,
});

describe("createShoppingItemListRows", () => {
  it("formats item fields for display", () => {
    expect(createShoppingItemListRows([createItem({})])).toEqual([
      {
        id: "item-1",
        name: "牛乳",
        category: "食品",
        storeNameLabel: "未指定",
        unitPriceLabel: "198円",
        quantityLabel: "2個",
        subtotalLabel: "396円",
        statusLabel: "未購入",
        isPurchased: false,
      },
    ]);
  });

  it("marks purchased items", () => {
    expect(createShoppingItemListRows([createItem({ status: "purchased" })])[0]).toMatchObject({
      statusLabel: "購入済み",
      isPurchased: true,
    });
  });
});
