import { useCallback, useMemo, useState } from "react";
import { defaultFilterCondition } from "../../../domain/filters";
import type { AppData, FilterCondition, ShoppingItem } from "../../../domain/shoppingItem";
import { emptyAppData, loadAppData, saveAppData } from "../../../lib/storage";
import type { StorageLike } from "../../../lib/storage";
import type { ShoppingItemFormValues } from "../types";

export type ShoppingListState = {
  items: ShoppingItem[];
  budget: number | null;
  filterCondition: FilterCondition;
  editingItemId: string | null;
  isFormOpen: boolean;
};

export type ShoppingListStateDependencies = {
  createId: () => string;
  getCurrentDate: () => string;
};

export type UseShoppingListStateOptions = Partial<ShoppingListStateDependencies> & {
  storage?: StorageLike | null;
};

const defaultDependencies: ShoppingListStateDependencies = {
  createId: () => crypto.randomUUID(),
  getCurrentDate: () => new Date().toISOString(),
};

const createAppData = (state: Pick<ShoppingListState, "budget" | "items">): AppData => ({
  items: state.items,
  budget: state.budget,
});

const assertBudget = (budget: number): void => {
  if (!Number.isInteger(budget) || budget < 0) {
    throw new RangeError("Budget must be a non-negative integer.");
  }
};

const saveWithOptionalStorage = (
  appData: AppData,
  storage: StorageLike | null | undefined,
): void => {
  if (storage === undefined) {
    saveAppData(appData);
    return;
  }

  saveAppData(appData, storage);
};

const loadWithOptionalStorage = (storage: StorageLike | null | undefined): AppData => {
  if (storage === undefined) {
    return loadAppData();
  }

  return loadAppData(storage);
};

export const createInitialShoppingListState = (
  appData: AppData = emptyAppData,
): ShoppingListState => ({
  items: appData.items,
  budget: appData.budget,
  filterCondition: defaultFilterCondition,
  editingItemId: null,
  isFormOpen: false,
});

export const addShoppingItemToState = (
  state: ShoppingListState,
  values: ShoppingItemFormValues,
  dependencies: ShoppingListStateDependencies,
): ShoppingListState => {
  const currentDate = dependencies.getCurrentDate();
  const item: ShoppingItem = {
    ...values,
    id: dependencies.createId(),
    createdAt: currentDate,
    updatedAt: currentDate,
  };

  return {
    ...state,
    items: [...state.items, item],
    editingItemId: null,
    isFormOpen: false,
  };
};

export const updateShoppingItemInState = (
  state: ShoppingListState,
  itemId: string,
  values: ShoppingItemFormValues,
  dependencies: Pick<ShoppingListStateDependencies, "getCurrentDate">,
): ShoppingListState => ({
  ...state,
  items: state.items.map((item) =>
    item.id === itemId
      ? {
          ...item,
          ...values,
          updatedAt: dependencies.getCurrentDate(),
        }
      : item,
  ),
  editingItemId: null,
  isFormOpen: false,
});

export const deleteShoppingItemFromState = (
  state: ShoppingListState,
  itemId: string,
): ShoppingListState => ({
  ...state,
  items: state.items.filter((item) => item.id !== itemId),
  editingItemId: state.editingItemId === itemId ? null : state.editingItemId,
});

export const toggleShoppingItemStatusInState = (
  state: ShoppingListState,
  itemId: string,
  dependencies: Pick<ShoppingListStateDependencies, "getCurrentDate">,
): ShoppingListState => ({
  ...state,
  items: state.items.map((item) =>
    item.id === itemId
      ? {
          ...item,
          status: item.status === "purchased" ? "unpurchased" : "purchased",
          updatedAt: dependencies.getCurrentDate(),
        }
      : item,
  ),
});

export const setBudgetInState = (state: ShoppingListState, budget: number): ShoppingListState => {
  assertBudget(budget);

  return {
    ...state,
    budget,
  };
};

export const clearBudgetInState = (state: ShoppingListState): ShoppingListState => ({
  ...state,
  budget: null,
});

export const useShoppingListState = (options: UseShoppingListStateOptions = {}) => {
  const dependencies: ShoppingListStateDependencies = useMemo(
    () => ({
      createId: options.createId ?? defaultDependencies.createId,
      getCurrentDate: options.getCurrentDate ?? defaultDependencies.getCurrentDate,
    }),
    [options.createId, options.getCurrentDate],
  );

  const [state, setState] = useState(() =>
    createInitialShoppingListState(loadWithOptionalStorage(options.storage)),
  );

  const updateState = useCallback(
    (createNextState: (currentState: ShoppingListState) => ShoppingListState) => {
      setState((currentState) => {
        const nextState = createNextState(currentState);
        saveWithOptionalStorage(createAppData(nextState), options.storage);
        return nextState;
      });
    },
    [options.storage],
  );

  const addItem = useCallback(
    (values: ShoppingItemFormValues) => {
      updateState((currentState) => addShoppingItemToState(currentState, values, dependencies));
    },
    [dependencies, updateState],
  );

  const editItem = useCallback(
    (itemId: string, values: ShoppingItemFormValues) => {
      updateState((currentState) =>
        updateShoppingItemInState(currentState, itemId, values, dependencies),
      );
    },
    [dependencies, updateState],
  );

  const deleteItem = useCallback(
    (itemId: string) => {
      updateState((currentState) => deleteShoppingItemFromState(currentState, itemId));
    },
    [updateState],
  );

  const toggleItemStatus = useCallback(
    (itemId: string) => {
      updateState((currentState) =>
        toggleShoppingItemStatusInState(currentState, itemId, dependencies),
      );
    },
    [dependencies, updateState],
  );

  const setBudget = useCallback(
    (budget: number) => {
      updateState((currentState) => setBudgetInState(currentState, budget));
    },
    [updateState],
  );

  const clearBudget = useCallback(() => {
    updateState(clearBudgetInState);
  }, [updateState]);

  return {
    state,
    setFilterCondition: (filterCondition: FilterCondition) => {
      setState((currentState) => ({
        ...currentState,
        filterCondition,
      }));
    },
    openForm: () => {
      setState((currentState) => ({
        ...currentState,
        isFormOpen: true,
      }));
    },
    closeForm: () => {
      setState((currentState) => ({
        ...currentState,
        editingItemId: null,
        isFormOpen: false,
      }));
    },
    startEditing: (itemId: string) => {
      setState((currentState) => ({
        ...currentState,
        editingItemId: itemId,
        isFormOpen: true,
      }));
    },
    cancelEditing: () => {
      setState((currentState) => ({
        ...currentState,
        editingItemId: null,
      }));
    },
    addItem,
    editItem,
    deleteItem,
    toggleItemStatus,
    setBudget,
    clearBudget,
  };
};
