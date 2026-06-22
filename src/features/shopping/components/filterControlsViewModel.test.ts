import { describe, expect, it } from "vite-plus/test";
import { createStoreNameOptions } from "./filterControlsViewModel";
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

describe("createStoreNameOptions", () => {
  it("returns sorted unique store names without blank values", () => {
    expect(
      createStoreNameOptions([
        createItem({ id: "1", storeName: "ドラッグストア" }),
        createItem({ id: "2", storeName: "" }),
        createItem({ id: "3", storeName: "駅前スーパー" }),
        createItem({ id: "4", storeName: "ドラッグストア" }),
      ]),
    ).toEqual(["ドラッグストア", "駅前スーパー"]);
  });
});
