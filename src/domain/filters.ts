import type { FilterCondition, ShoppingItem } from "./shoppingItem";

export const defaultFilterCondition: FilterCondition = {
  purchaseStatus: "all",
  category: "all",
  storeName: null,
};

export const filterShoppingItems = (
  items: ShoppingItem[],
  condition: FilterCondition,
): ShoppingItem[] =>
  items.filter((item) => {
    const matchesPurchaseStatus =
      condition.purchaseStatus === "all" || item.status === condition.purchaseStatus;
    const matchesCategory = condition.category === "all" || item.category === condition.category;
    const matchesStoreName = condition.storeName === null || item.storeName === condition.storeName;

    return matchesPurchaseStatus && matchesCategory && matchesStoreName;
  });
