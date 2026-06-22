import { describe, expect, it } from "vite-plus/test";
import {
  calculatePlannedAmount,
  calculatePurchasedAmount,
  calculateTotalAmount,
} from "../../../domain/calculations";
import {
  addShoppingItemToState,
  clearBudgetInState,
  createInitialShoppingListState,
  deleteShoppingItemFromState,
  setBudgetInState,
  toggleShoppingItemStatusInState,
  updateShoppingItemInState,
  type ShoppingListStateDependencies,
} from "./useShoppingListState";
import type { AppData, ShoppingItem } from "../../../domain/shoppingItem";
import type { ShoppingItemFormValues } from "../types";

const dependencies: ShoppingListStateDependencies = {
  createId: () => "generated-id",
  getCurrentDate: () => "2026-06-22T00:00:00.000Z",
};

const formValues: ShoppingItemFormValues = {
  name: "牛乳",
  category: "食品",
  storeName: "駅前スーパー",
  unitPrice: 198,
  quantity: 2,
  status: "unpurchased",
};

const createItem = (override: Partial<ShoppingItem>): ShoppingItem => ({
  id: "item-1",
  name: "牛乳",
  category: "食品",
  storeName: "駅前スーパー",
  unitPrice: 198,
  quantity: 2,
  status: "unpurchased",
  createdAt: "2026-06-21T00:00:00.000Z",
  updatedAt: "2026-06-21T00:00:00.000Z",
  ...override,
});

describe("shopping list state", () => {
  it("creates initial state from app data", () => {
    const appData: AppData = {
      items: [createItem({ id: "stored-item" })],
      budget: 1_000,
    };

    expect(createInitialShoppingListState(appData)).toMatchObject({
      items: appData.items,
      budget: 1_000,
      editingItemId: null,
      isFormOpen: false,
    });
  });

  it("adds an item with generated audit fields", () => {
    const state = createInitialShoppingListState();
    const nextState = addShoppingItemToState(state, formValues, dependencies);

    expect(nextState.items).toEqual([
      {
        ...formValues,
        id: "generated-id",
        createdAt: "2026-06-22T00:00:00.000Z",
        updatedAt: "2026-06-22T00:00:00.000Z",
      },
    ]);
  });

  it("updates an existing item and preserves createdAt", () => {
    const item = createItem({ id: "item-1" });
    const state = createInitialShoppingListState({ items: [item], budget: null });
    const nextState = updateShoppingItemInState(
      state,
      "item-1",
      { ...formValues, name: "卵", status: "purchased" },
      dependencies,
    );

    expect(nextState.items[0]).toEqual({
      ...item,
      ...formValues,
      name: "卵",
      status: "purchased",
      updatedAt: "2026-06-22T00:00:00.000Z",
    });
  });

  it("deletes an item and clears editing target when needed", () => {
    const item = createItem({ id: "item-1" });
    const state = {
      ...createInitialShoppingListState({ items: [item], budget: null }),
      editingItemId: "item-1",
    };

    expect(deleteShoppingItemFromState(state, "item-1")).toMatchObject({
      items: [],
      editingItemId: null,
    });
  });

  it("updates total amount after deleting an item", () => {
    const state = createInitialShoppingListState({
      items: [
        createItem({ id: "item-1", unitPrice: 100, quantity: 2 }),
        createItem({ id: "item-2", unitPrice: 300, quantity: 1 }),
      ],
      budget: null,
    });
    const nextState = deleteShoppingItemFromState(state, "item-1");

    expect(calculateTotalAmount(nextState.items)).toBe(300);
  });

  it("toggles item status and updates updatedAt", () => {
    const item = createItem({ id: "item-1", status: "unpurchased" });
    const state = createInitialShoppingListState({ items: [item], budget: null });
    const nextState = toggleShoppingItemStatusInState(state, "item-1", dependencies);

    expect(nextState.items[0]).toMatchObject({
      status: "purchased",
      updatedAt: "2026-06-22T00:00:00.000Z",
    });
  });

  it("moves amount between planned and purchased totals after toggling status", () => {
    const item = createItem({ id: "item-1", unitPrice: 100, quantity: 2, status: "unpurchased" });
    const state = createInitialShoppingListState({ items: [item], budget: null });
    const nextState = toggleShoppingItemStatusInState(state, "item-1", dependencies);

    expect(calculatePlannedAmount(nextState.items)).toBe(0);
    expect(calculatePurchasedAmount(nextState.items)).toBe(200);
  });

  it("sets and clears budget", () => {
    const state = createInitialShoppingListState();
    const withBudget = setBudgetInState(state, 3_000);

    expect(withBudget.budget).toBe(3_000);
    expect(clearBudgetInState(withBudget).budget).toBeNull();
  });

  it("rejects invalid budget values", () => {
    const state = createInitialShoppingListState();

    expect(() => setBudgetInState(state, -1)).toThrow(RangeError);
    expect(() => setBudgetInState(state, 100.5)).toThrow(RangeError);
  });
});
