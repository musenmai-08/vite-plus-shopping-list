import { calculateSubtotal } from "../../../domain/calculations";
import type { ShoppingItem } from "../../../domain/shoppingItem";

export type ShoppingItemListRow = {
  id: string;
  name: string;
  category: string;
  storeNameLabel: string;
  unitPriceLabel: string;
  quantityLabel: string;
  subtotalLabel: string;
  statusLabel: string;
  isPurchased: boolean;
};

const formatYen = (amount: number): string => `${amount.toLocaleString("ja-JP")}円`;

export const createShoppingItemListRows = (items: ShoppingItem[]): ShoppingItemListRow[] =>
  items.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    storeNameLabel: item.storeName.length === 0 ? "未指定" : item.storeName,
    unitPriceLabel: formatYen(item.unitPrice),
    quantityLabel: `${item.quantity}個`,
    subtotalLabel: formatYen(calculateSubtotal(item)),
    statusLabel: item.status === "purchased" ? "購入済み" : "未購入",
    isPurchased: item.status === "purchased",
  }));
