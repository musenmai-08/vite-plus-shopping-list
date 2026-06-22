import { categories, purchaseStatuses } from "./shoppingItem";
import type { Category, PurchaseStatus } from "./shoppingItem";

export type ShoppingItemInput = {
  name: string;
  category: string;
  storeName: string;
  unitPrice: number;
  quantity: number;
  status: string;
};

export type ShoppingItemValidationErrors = Partial<Record<keyof ShoppingItemInput, string>>;

export type ValidShoppingItemInput = {
  name: string;
  category: Category;
  storeName: string;
  unitPrice: number;
  quantity: number;
  status: PurchaseStatus;
};

export type ShoppingItemValidationResult =
  | {
      isValid: true;
      value: ValidShoppingItemInput;
      errors: ShoppingItemValidationErrors;
    }
  | {
      isValid: false;
      errors: ShoppingItemValidationErrors;
    };

const isCategory = (value: string): value is Category =>
  categories.some((category) => category === value);

const isPurchaseStatus = (value: string): value is PurchaseStatus =>
  purchaseStatuses.some((status) => status === value);

const isIntegerInRange = (value: number, min: number, max: number): boolean =>
  Number.isInteger(value) && value >= min && value <= max;

export const validateShoppingItemInput = (
  input: ShoppingItemInput,
): ShoppingItemValidationResult => {
  const errors: ShoppingItemValidationErrors = {};
  const name = input.name.trim();
  const storeName = input.storeName.trim();
  const category = isCategory(input.category) ? input.category : null;
  const status = isPurchaseStatus(input.status) ? input.status : null;

  if (name.length === 0) {
    errors.name = "商品名を入力してください";
  } else if (name.length > 100) {
    errors.name = "商品名は100文字以内で入力してください";
  }

  if (category === null) {
    errors.category = "カテゴリを選択してください";
  }

  if (storeName.length > 50) {
    errors.storeName = "購入先は50文字以内で入力してください";
  }

  if (!isIntegerInRange(input.unitPrice, 0, Number.MAX_SAFE_INTEGER)) {
    errors.unitPrice = "単価は0以上の整数で入力してください";
  }

  if (!isIntegerInRange(input.quantity, 1, 99)) {
    errors.quantity = "個数は1〜99の整数で入力してください";
  }

  if (status === null) {
    errors.status = "購入状態を選択してください";
  }

  if (category === null || status === null || Object.keys(errors).length > 0) {
    return {
      isValid: false,
      errors,
    };
  }

  return {
    isValid: true,
    value: {
      name,
      category,
      storeName,
      unitPrice: input.unitPrice,
      quantity: input.quantity,
      status,
    },
    errors,
  };
};
