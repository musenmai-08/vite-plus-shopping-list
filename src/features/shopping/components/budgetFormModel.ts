export type BudgetValidationResult =
  | {
      isValid: true;
      value: number;
      error: null;
    }
  | {
      isValid: false;
      error: string;
    };

export const validateBudgetInput = (value: string): BudgetValidationResult => {
  if (value.trim().length === 0) {
    return {
      isValid: false,
      error: "予算を入力してください",
    };
  }

  const budget = Number(value);

  if (!Number.isInteger(budget) || budget < 0) {
    return {
      isValid: false,
      error: "予算は0以上の整数で入力してください",
    };
  }

  return {
    isValid: true,
    value: budget,
    error: null,
  };
};
