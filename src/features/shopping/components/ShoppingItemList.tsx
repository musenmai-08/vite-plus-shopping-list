import type { ShoppingItem } from "../../../domain/shoppingItem";
import { createShoppingItemListRows } from "./shoppingItemListViewModel";

export type ShoppingItemListProperties = {
  items: ShoppingItem[];
  onToggleStatus: (itemId: string) => void;
  onEdit: (itemId: string) => void;
  onDelete: (itemId: string) => void;
};

export const ShoppingItemList = ({
  items,
  onDelete,
  onEdit,
  onToggleStatus,
}: ShoppingItemListProperties) => {
  const rows = createShoppingItemListRows(items);

  return (
    <section className="shopping-list-section" aria-labelledby="shopping-list-title">
      <div className="section-heading">
        <p className="section-label">Items</p>
        <h2 id="shopping-list-title">買い物項目一覧</h2>
      </div>

      {rows.length === 0 ? (
        <p className="empty-state">買い物項目がありません。フォームから追加してください。</p>
      ) : (
        <div className="shopping-list" role="list">
          {rows.map((row) => (
            <article
              className={row.isPurchased ? "shopping-item is-purchased" : "shopping-item"}
              key={row.id}
              role="listitem"
            >
              <div className="item-main">
                <div>
                  <h3>{row.name}</h3>
                  <p>{row.category}</p>
                </div>
                <span className="status-badge">{row.statusLabel}</span>
              </div>

              <dl className="item-details">
                <div>
                  <dt>購入先</dt>
                  <dd>{row.storeNameLabel}</dd>
                </div>
                <div>
                  <dt>単価</dt>
                  <dd>{row.unitPriceLabel}</dd>
                </div>
                <div>
                  <dt>個数</dt>
                  <dd>{row.quantityLabel}</dd>
                </div>
                <div>
                  <dt>小計</dt>
                  <dd>{row.subtotalLabel}</dd>
                </div>
              </dl>

              <div className="item-actions">
                <button type="button" onClick={() => onToggleStatus(row.id)}>
                  {row.isPurchased ? "未購入に戻す" : "購入済みにする"}
                </button>
                <button type="button" onClick={() => onEdit(row.id)}>
                  編集
                </button>
                <button type="button" onClick={() => onDelete(row.id)}>
                  削除
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
