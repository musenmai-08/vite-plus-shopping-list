import { describe, expect, it } from "vite-plus/test";
import {
  calculatePlannedAmount,
  calculatePurchasedAmount,
  calculateRemainingBudget,
  calculateSubtotal,
  calculateTotalAmount,
  isBudgetExceeded,
} from "./calculations";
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

describe("calculations", () => {
  it("calculates a subtotal from unit price and quantity", () => {
    expect(calculateSubtotal(createItem({ unitPrice: 100, quantity: 3 }))).toBe(300);
  });

  it("calculates planned, purchased, and total amounts", () => {
    const items = [
      createItem({ id: "item-1", unitPrice: 100, quantity: 2, status: "unpurchased" }),
      createItem({ id: "item-2", unitPrice: 250, quantity: 1, status: "purchased" }),
      createItem({ id: "item-3", unitPrice: 50, quantity: 3, status: "unpurchased" }),
    ];

    expect(calculatePlannedAmount(items)).toBe(350);
    expect(calculatePurchasedAmount(items)).toBe(250);
    expect(calculateTotalAmount(items)).toBe(600);
  });

  it("calculates remaining budget when budget is set", () => {
    expect(calculateRemainingBudget(1_000, 600)).toBe(400);
  });

  it("returns null remaining budget when budget is unset", () => {
    expect(calculateRemainingBudget(null, 600)).toBeNull();
  });

  it("does not mark total equal to budget as exceeded", () => {
    expect(isBudgetExceeded(600, 600)).toBe(false);
  });

  it("marks a total that exceeds the budget by 1 yen as exceeded", () => {
    expect(isBudgetExceeded(600, 601)).toBe(true);
  });
});
