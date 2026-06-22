import { type FormEvent, useEffect, useId, useState } from "react";
import { categories, purchaseStatuses } from "../../../domain/shoppingItem";
import type { ShoppingItem } from "../../../domain/shoppingItem";
import {
  validateShoppingItemInput,
  type ShoppingItemValidationErrors,
} from "../../../domain/validation";
import type { ShoppingItemFormValues } from "../types";
import {
  initialShoppingItemFormState,
  toShoppingItemFormState,
  toShoppingItemFormValues,
  type ShoppingItemFormState,
} from "./shoppingItemFormModel";

export type ShoppingItemFormProperties = {
  onSubmit: (values: ShoppingItemFormValues) => void;
  editingItem: ShoppingItem | null;
  onCancelEdit: () => void;
};

const purchaseStatusLabels: Record<ShoppingItemFormValues["status"], string> = {
  unpurchased: "未購入",
  purchased: "購入済み",
};

export const ShoppingItemForm = ({
  editingItem,
  onCancelEdit,
  onSubmit,
}: ShoppingItemFormProperties) => {
  const formId = useId();
  const [formState, setFormState] = useState<ShoppingItemFormState>(initialShoppingItemFormState);
  const [errors, setErrors] = useState<ShoppingItemValidationErrors>({});
  const isEditing = editingItem !== null;

  useEffect(() => {
    setFormState(
      editingItem === null ? initialShoppingItemFormState : toShoppingItemFormState(editingItem),
    );
    setErrors({});
  }, [editingItem]);

  const updateFormState = (nextState: Partial<ShoppingItemFormState>) => {
    setFormState((currentState) => ({
      ...currentState,
      ...nextState,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const values = toShoppingItemFormValues(formState);
    const result = validateShoppingItemInput(values);

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    onSubmit(result.value);
    setFormState(initialShoppingItemFormState);
    setErrors({});
  };

  const handleCancelEdit = () => {
    onCancelEdit();
    setFormState(initialShoppingItemFormState);
    setErrors({});
  };

  return (
    <section className="shopping-form-section" aria-labelledby={`${formId}-title`}>
      <div className="section-heading">
        <p className="section-label">{isEditing ? "Edit item" : "Add item"}</p>
        <h2 id={`${formId}-title`}>{isEditing ? "買い物項目を編集" : "買い物項目を追加"}</h2>
      </div>

      <form className="shopping-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor={`${formId}-name`}>商品名</label>
          <input
            id={`${formId}-name`}
            type="text"
            value={formState.name}
            onChange={(event) => updateFormState({ name: event.target.value })}
            aria-invalid={errors.name === undefined ? undefined : true}
            aria-describedby={errors.name === undefined ? undefined : `${formId}-name-error`}
          />
          {errors.name === undefined ? null : (
            <p className="field-error" id={`${formId}-name-error`} role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-category`}>カテゴリ</label>
          <select
            id={`${formId}-category`}
            value={formState.category}
            onChange={(event) =>
              updateFormState({
                category: event.target.value as ShoppingItemFormState["category"],
              })
            }
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-store-name`}>購入先</label>
          <input
            id={`${formId}-store-name`}
            type="text"
            value={formState.storeName}
            onChange={(event) => updateFormState({ storeName: event.target.value })}
            aria-invalid={errors.storeName === undefined ? undefined : true}
            aria-describedby={
              errors.storeName === undefined ? undefined : `${formId}-store-name-error`
            }
          />
          {errors.storeName === undefined ? null : (
            <p className="field-error" id={`${formId}-store-name-error`} role="alert">
              {errors.storeName}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-unit-price`}>単価</label>
          <input
            id={`${formId}-unit-price`}
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={formState.unitPrice}
            onChange={(event) => updateFormState({ unitPrice: event.target.value })}
            aria-invalid={errors.unitPrice === undefined ? undefined : true}
            aria-describedby={
              errors.unitPrice === undefined ? undefined : `${formId}-unit-price-error`
            }
          />
          {errors.unitPrice === undefined ? null : (
            <p className="field-error" id={`${formId}-unit-price-error`} role="alert">
              {errors.unitPrice}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-quantity`}>個数</label>
          <input
            id={`${formId}-quantity`}
            type="number"
            inputMode="numeric"
            min="1"
            max="99"
            step="1"
            value={formState.quantity}
            onChange={(event) => updateFormState({ quantity: event.target.value })}
            aria-invalid={errors.quantity === undefined ? undefined : true}
            aria-describedby={
              errors.quantity === undefined ? undefined : `${formId}-quantity-error`
            }
          />
          {errors.quantity === undefined ? null : (
            <p className="field-error" id={`${formId}-quantity-error`} role="alert">
              {errors.quantity}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-status`}>購入状態</label>
          <select
            id={`${formId}-status`}
            value={formState.status}
            onChange={(event) =>
              updateFormState({
                status: event.target.value as ShoppingItemFormState["status"],
              })
            }
          >
            {purchaseStatuses.map((status) => (
              <option key={status} value={status}>
                {purchaseStatusLabels[status]}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit">{isEditing ? "保存する" : "追加する"}</button>
          {isEditing ? (
            <button className="button-secondary" type="button" onClick={handleCancelEdit}>
              キャンセル
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
};
