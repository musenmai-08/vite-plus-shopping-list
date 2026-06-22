import { filterShoppingItems } from "./domain/filters";
import { BudgetForm } from "./features/shopping/components/BudgetForm";
import { BudgetSummary } from "./features/shopping/components/BudgetSummary";
import { FilterControls } from "./features/shopping/components/FilterControls";
import { ShoppingItemForm } from "./features/shopping/components/ShoppingItemForm";
import { ShoppingItemList } from "./features/shopping/components/ShoppingItemList";
import { useShoppingListState } from "./features/shopping/hooks/useShoppingListState";
import type { ShoppingItemFormValues } from "./features/shopping/types";
import "./App.css";

function App() {
  const {
    state: { budget, editingItemId, filterCondition, items },
    addItem,
    cancelEditing,
    deleteItem,
    editItem,
    startEditing,
    setFilterCondition,
    setBudget,
    toggleItemStatus,
    clearBudget,
  } = useShoppingListState();
  const editingItem = items.find((item) => item.id === editingItemId) ?? null;
  const filteredItems = filterShoppingItems(items, filterCondition);

  const handleSubmitItem = (values: ShoppingItemFormValues) => {
    if (editingItem === null) {
      addItem(values);
      return;
    }

    editItem(editingItem.id, values);
  };

  const handleDeleteItem = (itemId: string) => {
    if (window.confirm("この買い物項目を削除しますか？")) {
      deleteItem(itemId);
    }
  };

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="section-label">Shopping List</p>
        <h1>買い物リスト</h1>
        <p>予算と購入状況をまとめて管理</p>
      </header>

      <BudgetSummary items={items} budget={budget} />

      <BudgetForm budget={budget} onClearBudget={clearBudget} onSetBudget={setBudget} />

      <FilterControls condition={filterCondition} items={items} onChange={setFilterCondition} />

      <ShoppingItemForm
        editingItem={editingItem}
        onCancelEdit={cancelEditing}
        onSubmit={handleSubmitItem}
      />

      <ShoppingItemList
        items={filteredItems}
        onDelete={handleDeleteItem}
        onEdit={startEditing}
        onToggleStatus={toggleItemStatus}
      />
    </main>
  );
}

export default App;
