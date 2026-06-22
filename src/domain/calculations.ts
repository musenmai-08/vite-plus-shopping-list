import type { ShoppingItem } from "./shoppingItem";

export const calculateSubtotal = (item: Pick<ShoppingItem, "quantity" | "unitPrice">): number =>
  item.unitPrice * item.quantity;

export const calculatePlannedAmount = (items: ShoppingItem[]): number =>
  items
    .filter((item) => item.status === "unpurchased")
    .reduce((total, item) => total + calculateSubtotal(item), 0);

export const calculatePurchasedAmount = (items: ShoppingItem[]): number =>
  items
    .filter((item) => item.status === "purchased")
    .reduce((total, item) => total + calculateSubtotal(item), 0);

export const calculateTotalAmount = (items: ShoppingItem[]): number =>
  items.reduce((total, item) => total + calculateSubtotal(item), 0);

export const calculateRemainingBudget = (
  budget: number | null,
  totalAmount: number,
): number | null => (budget === null ? null : budget - totalAmount);

export const isBudgetExceeded = (budget: number | null, totalAmount: number): boolean =>
  budget !== null && totalAmount > budget;
