import { CATEGORIES } from "../data/initialItems.js";

const priorityRank = { high: 3, medium: 2, low: 1 };

export function selectItems(
  items,
  { search = "", category = "all", status = "all", sortBy = "title" } = {},
) {
  const query = search.trim().toLocaleLowerCase("ru");
  return items
    .filter(
      (item) =>
        item.title.toLocaleLowerCase("ru").includes(query) &&
        (category === "all" || item.category === category) &&
        (status === "all" || item.completed === (status === "completed")),
    )
    .sort((a, b) => {
      if (sortBy === "priority") {
        const difference = priorityRank[b.priority] - priorityRank[a.priority];
        if (difference) return difference;
      }
      return a.title.localeCompare(b.title, "ru");
    });
}

export function getStatistics(items) {
  const total = items.length;
  const completed = items.filter((item) => item.completed).length;
  return {
    total,
    completed,
    percent: total ? Math.round((completed / total) * 100) : 0,
    categories: CATEGORIES.map((category) => {
      const matching = items.filter((item) => item.category === category);
      return {
        category,
        total: matching.length,
        completed: matching.filter((item) => item.completed).length,
      };
    }),
  };
}
