import type { Category, PurchaseStatus } from "../../domain/shoppingItem";

export type {
  AppData,
  Category,
  CategoryFilter,
  FilterCondition,
  PurchaseStatus,
  PurchaseStatusFilter,
  ShoppingItem,
} from "../../domain/shoppingItem";

export { categories, purchaseStatuses } from "../../domain/shoppingItem";

export type ShoppingItemFormValues = {
  name: string;
  category: Category;
  storeName: string;
  unitPrice: number;
  quantity: number;
  status: PurchaseStatus;
};
