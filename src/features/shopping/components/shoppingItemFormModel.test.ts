import { describe, expect, it } from "vite-plus/test";
import { initialShoppingItemFormState, toShoppingItemFormValues } from "./shoppingItemFormModel";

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
});
