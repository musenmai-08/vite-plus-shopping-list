import { describe, expect, it } from "vite-plus/test";
import { validateBudgetInput } from "./budgetFormModel";

describe("validateBudgetInput", () => {
  it("accepts zero and positive integer budgets", () => {
    expect(validateBudgetInput("0")).toEqual({
      isValid: true,
      value: 0,
      error: null,
    });
    expect(validateBudgetInput("3000")).toEqual({
      isValid: true,
      value: 3_000,
      error: null,
    });
  });

  it("rejects blank, negative, and decimal budgets", () => {
    expect(validateBudgetInput("")).toEqual({
      isValid: false,
      error: "予算を入力してください",
    });
    expect(validateBudgetInput("-1")).toEqual({
      isValid: false,
      error: "予算は0以上の整数で入力してください",
    });
    expect(validateBudgetInput("100.5")).toEqual({
      isValid: false,
      error: "予算は0以上の整数で入力してください",
    });
  });
});
