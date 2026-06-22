import type { ShoppingItemFormValues } from "../types";
import type { ShoppingItem } from "../../../domain/shoppingItem";

export type ShoppingItemFormState = {
  name: string;
  category: ShoppingItemFormValues["category"];
  storeName: string;
  unitPrice: string;
  quantity: string;
  status: ShoppingItemFormValues["status"];
};

export const initialShoppingItemFormState: ShoppingItemFormState = {
  name: "",
  category: "食品",
  storeName: "",
  unitPrice: "",
  quantity: "1",
  status: "unpurchased",
};

export const toShoppingItemFormValues = (
  formState: ShoppingItemFormState,
): ShoppingItemFormValues => ({
  name: formState.name,
  category: formState.category,
  storeName: formState.storeName,
  unitPrice: Number(formState.unitPrice),
  quantity: Number(formState.quantity),
  status: formState.status,
});

export const toShoppingItemFormState = (item: ShoppingItem): ShoppingItemFormState => ({
  name: item.name,
  category: item.category,
  storeName: item.storeName,
  unitPrice: String(item.unitPrice),
  quantity: String(item.quantity),
  status: item.status,
});
