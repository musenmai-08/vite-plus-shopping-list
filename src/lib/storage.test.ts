import { describe, expect, it } from "vite-plus/test";
import { emptyAppData, loadAppData, saveAppData, shoppingListStorageKey } from "./storage";
import type { AppData } from "../domain/shoppingItem";
import type { StorageLike } from "./storage";

const appData: AppData = {
  items: [
    {
      id: "item-1",
      name: "牛乳",
      category: "食品",
      storeName: "駅前スーパー",
      unitPrice: 198,
      quantity: 2,
      status: "unpurchased",
      createdAt: "2026-06-22T00:00:00.000Z",
      updatedAt: "2026-06-22T00:00:00.000Z",
    },
  ],
  budget: 1_000,
};

const createMemoryStorage = (initialValue: string | null = null): StorageLike => {
  let value = initialValue;

  return {
    getItem: (key) => (key === shoppingListStorageKey ? value : null),
    setItem: (key, nextValue) => {
      if (key === shoppingListStorageKey) {
        value = nextValue;
      }
    },
  };
};

describe("storage", () => {
  it("saves and loads valid app data", () => {
    const storage = createMemoryStorage();

    expect(saveAppData(appData, storage)).toBe(true);
    expect(loadAppData(storage)).toEqual(appData);
  });

  it("returns empty app data when saved JSON is malformed", () => {
    const storage = createMemoryStorage("{invalid json");

    expect(loadAppData(storage)).toEqual(emptyAppData);
  });

  it("returns empty app data when required properties are missing", () => {
    const storage = createMemoryStorage(JSON.stringify({ items: [{}], budget: 1_000 }));

    expect(loadAppData(storage)).toEqual(emptyAppData);
  });

  it("returns empty app data when storage is unavailable", () => {
    expect(loadAppData(null)).toEqual(emptyAppData);
  });

  it("does not throw when saving fails", () => {
    const storage: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error("storage quota exceeded");
      },
    };

    expect(saveAppData(appData, storage)).toBe(false);
  });
});
