export const categories = ["食品", "日用品", "衣類", "趣味", "その他"] as const;

export type Category = (typeof categories)[number];

export const purchaseStatuses = ["unpurchased", "purchased"] as const;

export type PurchaseStatus = (typeof purchaseStatuses)[number];

export type ShoppingItem = {
  id: string;
  name: string;
  category: Category;
  storeName: string;
  unitPrice: number;
  quantity: number;
  status: PurchaseStatus;
  createdAt: string;
  updatedAt: string;
};

export type AppData = {
  items: ShoppingItem[];
  budget: number | null;
};

export type PurchaseStatusFilter = "all" | PurchaseStatus;

export type CategoryFilter = "all" | Category;

export type FilterCondition = {
  purchaseStatus: PurchaseStatusFilter;
  category: CategoryFilter;
  storeName: string | null;
};
