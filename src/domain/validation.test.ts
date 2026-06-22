import { describe, expect, it } from "vite-plus/test";
import { validateShoppingItemInput, type ShoppingItemInput } from "./validation";

const validInput: ShoppingItemInput = {
  name: "牛乳",
  category: "食品",
  storeName: "駅前スーパー",
  unitPrice: 198,
  quantity: 2,
  status: "unpurchased",
};

describe("validateShoppingItemInput", () => {
  it("accepts valid input and trims text fields", () => {
    const result = validateShoppingItemInput({
      ...validInput,
      name: " 牛乳 ",
      storeName: " 駅前スーパー ",
    });

    expect(result).toEqual({
      isValid: true,
      value: {
        ...validInput,
        name: "牛乳",
        storeName: "駅前スーパー",
      },
      errors: {},
    });
  });

  it("rejects an empty item name, negative unit price, and zero quantity", () => {
    const result = validateShoppingItemInput({
      ...validInput,
      name: "",
      unitPrice: -1,
      quantity: 0,
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toEqual({
      name: "商品名を入力してください",
      unitPrice: "単価は0以上の整数で入力してください",
      quantity: "個数は1〜99の整数で入力してください",
    });
  });

  it("rejects values outside the spec boundaries", () => {
    const result = validateShoppingItemInput({
      name: "a".repeat(101),
      category: "家電",
      storeName: "a".repeat(51),
      unitPrice: 100.5,
      quantity: 100,
      status: "done",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toEqual({
      name: "商品名は100文字以内で入力してください",
      category: "カテゴリを選択してください",
      storeName: "購入先は50文字以内で入力してください",
      unitPrice: "単価は0以上の整数で入力してください",
      quantity: "個数は1〜99の整数で入力してください",
      status: "購入状態を選択してください",
    });
  });
});
