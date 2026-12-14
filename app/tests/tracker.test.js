import test from "node:test";
import assert from "node:assert/strict";
import { selectItems, getStatistics } from "../src/utils/tracker.js";
import {
  loadItems,
  saveItems,
  isValidItems,
  STORAGE_KEY,
} from "../src/utils/storage.js";
import { initialItems } from "../src/data/initialItems.js";

test("поиск, категория и статус применяются совместно", () => {
  const found = selectItems(initialItems, {
    search: " ТЕКСТ ",
    category: "NLP",
    status: "pending",
  });
  assert.equal(found.length, 2);
  assert.ok(found.every((item) => item.category === "NLP" && !item.completed));
  assert.equal(
    selectItems(initialItems, { search: "текст", category: "Python" }).length,
    0,
  );
});

test("приоритет сортируется по смыслу, исходный массив не меняется", () => {
  const original = JSON.stringify(initialItems);
  const rank = { high: 3, medium: 2, low: 1 };
  const sorted = selectItems(initialItems, { sortBy: "priority" });
  assert.ok(
    sorted.every(
      (item, index) =>
        !index || rank[sorted[index - 1].priority] >= rank[item.priority],
    ),
  );
  assert.equal(JSON.stringify(initialItems), original);
});

test("статистика отражает коллекцию, включая пустую", () => {
  const stats = getStatistics(initialItems);
  assert.equal(stats.total, 8);
  assert.equal(stats.completed, 3);
  assert.equal(stats.percent, 38);
  assert.equal(
    stats.categories.reduce((sum, item) => sum + item.total, 0),
    8,
  );
  assert.equal(getStatistics([]).percent, 0);
});

test("отсутствие сохранения дает стартовые записи, [] сохраняет пустую коллекцию", () => {
  assert.equal(loadItems(() => ({ getItem: () => null })).items.length, 8);
  assert.deepEqual(loadItems(() => ({ getItem: () => "[]" })).items, []);
});

test("поврежденные данные, повторяющиеся id и недоступное хранилище обработаны", () => {
  assert.ok(loadItems(() => ({ getItem: () => "{bad json" })).warning);
  assert.ok(
    loadItems(() => {
      throw new Error("Storage disabled");
    }).warning,
  );
  assert.equal(isValidItems([initialItems[0], initialItems[0]]), false);
  assert.equal(
    isValidItems([{ ...initialItems[0], completed: "false" }]),
    false,
  );
});

test("сохранение и восстановление используют точный ключ и сохраняют изменения", () => {
  const memory = new Map();
  const storage = () => ({
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, value),
  });
  const items = [
    { ...initialItems[0], title: "Новый заголовок", completed: false },
  ];
  assert.equal(saveItems(items, storage), "");
  assert.ok(memory.has(STORAGE_KEY));
  assert.equal(STORAGE_KEY, "tracker-items");
  assert.deepEqual(loadItems(storage).items, items);
  assert.ok(
    saveItems(items, () => {
      throw new Error("Quota exceeded");
    }),
  );
});
