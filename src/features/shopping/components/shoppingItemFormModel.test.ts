import { describe, expect, it } from "vite-plus/test";
import {
  initialShoppingItemFormState,
  toShoppingItemFormState,
  toShoppingItemFormValues,
} from "./shoppingItemFormModel";

describe("shopping item form model", () => {
  it("uses unpurchased as the initial purchase status", () => {
    expect(initialShoppingItemFormState.status).toBe("unpurchased");
  });

  it("converts string number fields into numeric form values", () => {
    expect(
      toShoppingItemFormValues({
        ...initialShoppingItemFormState,
        name: "牛乳",
        storeName: "駅前スーパー",
        unitPrice: "198",
        quantity: "2",
      }),
    ).toEqual({
      name: "牛乳",
      category: "食品",
      storeName: "駅前スーパー",
      unitPrice: 198,
      quantity: 2,
      status: "unpurchased",
    });
  });

  it("converts an existing item into editable form state", () => {
    expect(
      toShoppingItemFormState({
        id: "item-1",
        name: "卵",
        category: "食品",
        storeName: "駅前スーパー",
        unitPrice: 250,
        quantity: 1,
        status: "purchased",
        createdAt: "2026-06-22T00:00:00.000Z",
        updatedAt: "2026-06-22T00:00:00.000Z",
      }),
    ).toEqual({
      name: "卵",
      category: "食品",
      storeName: "駅前スーパー",
      unitPrice: "250",
      quantity: "1",
      status: "purchased",
    });
  });
});
