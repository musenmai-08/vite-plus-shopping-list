import {
  calculatePlannedAmount,
  calculatePurchasedAmount,
  calculateRemainingBudget,
  calculateTotalAmount,
  isBudgetExceeded,
} from "../../../domain/calculations";
import type { ShoppingItem } from "../../../domain/shoppingItem";

export type BudgetSummaryViewModel = {
  budgetLabel: string;
  plannedAmountLabel: string;
  purchasedAmountLabel: string;
  totalAmountLabel: string;
  remainingBudgetLabel: string;
  isExceeded: boolean;
};

export type BudgetSummaryInput = {
  items: ShoppingItem[];
  budget: number | null;
};

const formatYen = (amount: number): string => `${amount.toLocaleString("ja-JP")}円`;

export const createBudgetSummaryViewModel = ({
  budget,
  items,
}: BudgetSummaryInput): BudgetSummaryViewModel => {
  const plannedAmount = calculatePlannedAmount(items);
  const purchasedAmount = calculatePurchasedAmount(items);
  const totalAmount = calculateTotalAmount(items);
  const remainingBudget = calculateRemainingBudget(budget, totalAmount);

  return {
    budgetLabel: budget === null ? "未設定" : formatYen(budget),
    plannedAmountLabel: formatYen(plannedAmount),
    purchasedAmountLabel: formatYen(purchasedAmount),
    totalAmountLabel: formatYen(totalAmount),
    remainingBudgetLabel: remainingBudget === null ? "未設定" : formatYen(remainingBudget),
    isExceeded: isBudgetExceeded(budget, totalAmount),
  };
};
