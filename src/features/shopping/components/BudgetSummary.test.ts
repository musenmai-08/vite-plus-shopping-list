import { describe, expect, it } from "vite-plus/test";
import { createBudgetSummaryViewModel } from "./budgetSummaryViewModel";
import type { ShoppingItem } from "../../../domain/shoppingItem";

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

describe("createBudgetSummaryViewModel", () => {
  it("shows unset labels when budget is not set", () => {
    const summary = createBudgetSummaryViewModel({
      budget: null,
      items: [],
    });

    expect(summary).toEqual({
      budgetLabel: "未設定",
      plannedAmountLabel: "0円",
      purchasedAmountLabel: "0円",
      totalAmountLabel: "0円",
      remainingBudgetLabel: "未設定",
      isExceeded: false,
    });
  });

  it("summarizes planned, purchased, total, and remaining budget", () => {
    const summary = createBudgetSummaryViewModel({
      budget: 1_000,
      items: [
        createItem({ id: "planned", unitPrice: 100, quantity: 3, status: "unpurchased" }),
        createItem({ id: "purchased", unitPrice: 250, quantity: 2, status: "purchased" }),
      ],
    });

    expect(summary).toEqual({
      budgetLabel: "1,000円",
      plannedAmountLabel: "300円",
      purchasedAmountLabel: "500円",
      totalAmountLabel: "800円",
      remainingBudgetLabel: "200円",
      isExceeded: false,
    });
  });

  it("marks the budget as exceeded when total is over budget", () => {
    const summary = createBudgetSummaryViewModel({
      budget: 799,
      items: [
        createItem({ id: "planned", unitPrice: 100, quantity: 3, status: "unpurchased" }),
        createItem({ id: "purchased", unitPrice: 250, quantity: 2, status: "purchased" }),
      ],
    });

    expect(summary.remainingBudgetLabel).toBe("-1円");
    expect(summary.isExceeded).toBe(true);
  });
});
