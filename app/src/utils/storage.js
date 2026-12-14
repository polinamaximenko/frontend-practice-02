import {
  addedItems,
  CATEGORIES,
  initialItems,
  PRIORITIES,
} from "../data/initialItems.js";

export const STORAGE_KEY = "tracker-items";
export const CONTENT_VERSION_KEY = "tracker-content-version";
const CONTENT_VERSION = "2";

export function isValidItems(items) {
  return (
    Array.isArray(items) &&
    items.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        item.id.trim().length > 0 &&
        typeof item.title === "string" &&
        item.title.trim().length > 0 &&
        CATEGORIES.includes(item.category) &&
        Object.hasOwn(PRIORITIES, item.priority) &&
        typeof item.completed === "boolean",
    ) &&
    new Set(items.map((item) => item.id)).size === items.length
  );
}

// Доступ к localStorage тоже может завершиться ошибкой (например, если он запрещен).
export function loadItems(getStorage = () => window.localStorage) {
  try {
    const raw = getStorage().getItem(STORAGE_KEY);
    if (raw === null) return { items: initialItems, warning: "" };
    const parsed = JSON.parse(raw);
    // Сначала переименовываем старую категорию, затем проверяем структуру.
    const renamed = Array.isArray(parsed)
      ? parsed.map((item) =>
          item?.category === "ML" ? { ...item, category: "ML + DL" } : item,
        )
      : parsed;
    if (!isValidItems(renamed)) throw new Error("Invalid collection");
    const needsUpdate =
      getStorage().getItem(CONTENT_VERSION_KEY) !== CONTENT_VERSION;
    const items =
      needsUpdate && renamed.length > 0
        ? [
            ...renamed,
            ...addedItems.filter(
              (newItem) => !renamed.some((item) => item.id === newItem.id),
            ),
          ]
        : renamed;
    return { items, warning: "" };
  } catch {
    return {
      items: initialItems,
      warning:
        "Не удалось открыть сохраненные задачи. Пока показаны примеры. Проверьте настройки хранилища браузера.",
    };
  }
}

export function saveItems(items, getStorage = () => window.localStorage) {
  try {
    getStorage().setItem(STORAGE_KEY, JSON.stringify(items));
    // Маркер ставится после записи задач: удаленные новые темы не появятся снова.
    getStorage().setItem(CONTENT_VERSION_KEY, CONTENT_VERSION);
    return "";
  } catch {
    return "Не удалось сохранить задачи в браузере. В этой вкладке изменения видны, но после обновления могут потеряться.";
  }
}
