import { BudgetSummary } from "./features/shopping/components/BudgetSummary";
import { ShoppingItemForm } from "./features/shopping/components/ShoppingItemForm";
import { ShoppingItemList } from "./features/shopping/components/ShoppingItemList";
import { useShoppingListState } from "./features/shopping/hooks/useShoppingListState";
import type { ShoppingItemFormValues } from "./features/shopping/types";
import "./App.css";

function App() {
  const {
    state: { budget, editingItemId, items },
    addItem,
    cancelEditing,
    deleteItem,
    editItem,
    startEditing,
    toggleItemStatus,
  } = useShoppingListState();
  const editingItem = items.find((item) => item.id === editingItemId) ?? null;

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

      <ShoppingItemForm
        editingItem={editingItem}
        onCancelEdit={cancelEditing}
        onSubmit={handleSubmitItem}
      />

      <ShoppingItemList
        items={items}
        onDelete={handleDeleteItem}
        onEdit={startEditing}
        onToggleStatus={toggleItemStatus}
      />
    </main>
  );
}

export default App;
