import { type FormEvent, useEffect, useId, useState } from "react";
import { validateBudgetInput } from "./budgetFormModel";

export type BudgetFormProperties = {
  budget: number | null;
  onSetBudget: (budget: number) => void;
  onClearBudget: () => void;
};

export const BudgetForm = ({ budget, onClearBudget, onSetBudget }: BudgetFormProperties) => {
  const formId = useId();
  const [budgetInput, setBudgetInput] = useState(budget === null ? "" : String(budget));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setBudgetInput(budget === null ? "" : String(budget));
  }, [budget]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = validateBudgetInput(budgetInput);

    if (!result.isValid) {
      setError(result.error);
      return;
    }

    onSetBudget(result.value);
    setError(null);
  };

  const handleClear = () => {
    onClearBudget();
    setBudgetInput("");
    setError(null);
  };

  return (
    <section className="budget-form-section" aria-labelledby={`${formId}-title`}>
      <div className="section-heading">
        <p className="section-label">Budget setting</p>
        <h2 id={`${formId}-title`}>予算設定</h2>
      </div>

      <form className="budget-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor={`${formId}-budget`}>予算</label>
          <input
            id={`${formId}-budget`}
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={budgetInput}
            onChange={(event) => setBudgetInput(event.target.value)}
            aria-invalid={error === null ? undefined : true}
            aria-describedby={error === null ? undefined : `${formId}-budget-error`}
          />
          {error === null ? null : (
            <p className="field-error" id={`${formId}-budget-error`} role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="form-actions budget-form-actions">
          <button type="submit">{budget === null ? "予算を設定" : "予算を変更"}</button>
          <button className="button-secondary" type="button" onClick={handleClear}>
            予算を解除
          </button>
        </div>
      </form>
    </section>
  );
};
