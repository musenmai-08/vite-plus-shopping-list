import type { ShoppingItem } from "../../../domain/shoppingItem";
import { createBudgetSummaryViewModel } from "./budgetSummaryViewModel";

export type BudgetSummaryProperties = {
  items: ShoppingItem[];
  budget: number | null;
};

export const BudgetSummary = ({ budget, items }: BudgetSummaryProperties) => {
  const summary = createBudgetSummaryViewModel({ budget, items });

  return (
    <section className="budget-summary" aria-labelledby="budget-summary-title">
      <div className="section-heading">
        <p className="section-label">Budget</p>
        <h2 id="budget-summary-title">予算・集計</h2>
      </div>

      <dl className="summary-grid" aria-live="polite">
        <div className="summary-item">
          <dt>予算</dt>
          <dd>{summary.budgetLabel}</dd>
        </div>
        <div className="summary-item">
          <dt>購入予定額</dt>
          <dd>{summary.plannedAmountLabel}</dd>
        </div>
        <div className="summary-item">
          <dt>購入済み額</dt>
          <dd>{summary.purchasedAmountLabel}</dd>
        </div>
        <div className="summary-item">
          <dt>総額</dt>
          <dd>{summary.totalAmountLabel}</dd>
        </div>
        <div className="summary-item">
          <dt>残額</dt>
          <dd>{summary.remainingBudgetLabel}</dd>
        </div>
      </dl>

      {summary.isExceeded ? (
        <p className="budget-alert" role="status">
          予算を超過しています。購入予定を見直してください。
        </p>
      ) : null}
    </section>
  );
};
