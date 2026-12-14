import { CATEGORIES, initialItems, PRIORITIES } from "../data/initialItems.js";

export const STORAGE_KEY = "tracker-items";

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
    if (!isValidItems(parsed)) throw new Error("Invalid collection");
    return { items: parsed, warning: "" };
  } catch {
    return {
      items: initialItems,
      warning:
        "Не удалось прочитать сохраненные данные. Открыт демонстрационный список. Проверьте доступность хранилища браузера.",
    };
  }
}

export function saveItems(items, getStorage = () => window.localStorage) {
  try {
    getStorage().setItem(STORAGE_KEY, JSON.stringify(items));
    return "";
  } catch {
    return "Изменения есть в этой вкладке, но сохранить их в браузере не удалось. После обновления страницы они могут потеряться.";
  }
}
