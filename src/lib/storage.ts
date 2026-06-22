import { categories, purchaseStatuses } from "../domain/shoppingItem";
import type { AppData, Category, PurchaseStatus, ShoppingItem } from "../domain/shoppingItem";

export const shoppingListStorageKey = "shopping-list-app-data";

export const emptyAppData: AppData = {
  items: [],
  budget: null,
};

export type StorageLike = Pick<Storage, "getItem" | "setItem">;

const getBrowserStorage = (): StorageLike | null => {
  if (typeof globalThis.localStorage === "undefined") {
    return null;
  }

  return globalThis.localStorage;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isCategory = (value: unknown): value is Category =>
  typeof value === "string" && categories.some((category) => category === value);

const isPurchaseStatus = (value: unknown): value is PurchaseStatus =>
  typeof value === "string" && purchaseStatuses.some((status) => status === value);

const isNonNegativeInteger = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 0;

const isPositiveQuantity = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 99;

const isShoppingItem = (value: unknown): value is ShoppingItem => {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    isCategory(value.category) &&
    typeof value.storeName === "string" &&
    isNonNegativeInteger(value.unitPrice) &&
    isPositiveQuantity(value.quantity) &&
    isPurchaseStatus(value.status) &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string"
  );
};

const isBudget = (value: unknown): value is AppData["budget"] =>
  value === null || isNonNegativeInteger(value);

const isAppData = (value: unknown): value is AppData => {
  if (!isRecord(value) || !Array.isArray(value.items) || !isBudget(value.budget)) {
    return false;
  }

  return value.items.every(isShoppingItem);
};

export const loadAppData = (storage: StorageLike | null = getBrowserStorage()): AppData => {
  if (storage === null) {
    return emptyAppData;
  }

  try {
    const rawData = storage.getItem(shoppingListStorageKey);

    if (rawData === null) {
      return emptyAppData;
    }

    const parsedData: unknown = JSON.parse(rawData);

    if (!isAppData(parsedData)) {
      return emptyAppData;
    }

    return parsedData;
  } catch {
    return emptyAppData;
  }
};

export const saveAppData = (
  appData: AppData,
  storage: StorageLike | null = getBrowserStorage(),
): boolean => {
  if (storage === null) {
    return false;
  }

  try {
    storage.setItem(shoppingListStorageKey, JSON.stringify(appData));
    return true;
  } catch {
    return false;
  }
};
