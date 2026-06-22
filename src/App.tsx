import { BudgetSummary } from "./features/shopping/components/BudgetSummary";
import { ShoppingItemForm } from "./features/shopping/components/ShoppingItemForm";
import { ShoppingItemList } from "./features/shopping/components/ShoppingItemList";
import { useShoppingListState } from "./features/shopping/hooks/useShoppingListState";
import "./App.css";

function App() {
  const {
    state: { budget, items },
    addItem,
    toggleItemStatus,
  } = useShoppingListState();

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="section-label">Shopping List</p>
        <h1>買い物リスト</h1>
        <p>予算と購入状況をまとめて管理</p>
      </header>

      <BudgetSummary items={items} budget={budget} />

      <ShoppingItemForm onSubmit={addItem} />

      <ShoppingItemList items={items} onToggleStatus={toggleItemStatus} />
    </main>
  );
}

export default App;
