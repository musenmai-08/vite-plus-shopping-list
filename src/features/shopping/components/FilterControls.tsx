import { categories } from "../../../domain/shoppingItem";
import type { FilterCondition, ShoppingItem } from "../../../domain/shoppingItem";
import { createStoreNameOptions } from "./filterControlsViewModel";

export type FilterControlsProperties = {
  condition: FilterCondition;
  items: ShoppingItem[];
  onChange: (condition: FilterCondition) => void;
};

export const FilterControls = ({ condition, items, onChange }: FilterControlsProperties) => {
  const storeNameOptions = createStoreNameOptions(items);

  return (
    <section className="filter-section" aria-labelledby="filter-title">
      <div className="section-heading">
        <p className="section-label">Filter</p>
        <h2 id="filter-title">絞り込み</h2>
      </div>

      <div className="filter-grid">
        <div className="form-field">
          <label htmlFor="purchase-status-filter">購入状態</label>
          <select
            id="purchase-status-filter"
            value={condition.purchaseStatus}
            onChange={(event) =>
              onChange({
                ...condition,
                purchaseStatus: event.target.value as FilterCondition["purchaseStatus"],
              })
            }
          >
            <option value="all">すべて</option>
            <option value="unpurchased">未購入</option>
            <option value="purchased">購入済み</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="category-filter">カテゴリ</label>
          <select
            id="category-filter"
            value={condition.category}
            onChange={(event) =>
              onChange({
                ...condition,
                category: event.target.value as FilterCondition["category"],
              })
            }
          >
            <option value="all">すべて</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="store-name-filter">購入先</label>
          <select
            id="store-name-filter"
            value={condition.storeName ?? "all"}
            onChange={(event) =>
              onChange({
                ...condition,
                storeName: event.target.value === "all" ? null : event.target.value,
              })
            }
          >
            <option value="all">すべて</option>
            {storeNameOptions.map((storeName) => (
              <option key={storeName} value={storeName}>
                {storeName}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
};
