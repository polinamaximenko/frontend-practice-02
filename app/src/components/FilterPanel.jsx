import { CATEGORIES } from "../data/initialItems.js";
import Icon from "./Icon.jsx";

export default function FilterPanel({
  search,
  category,
  status,
  sortBy,
  onSearch,
  onCategory,
  onStatus,
  onSort,
  onReset,
}) {
  return (
    <section className="panel filter-panel" aria-labelledby="filter-heading">
      <div className="filter-heading">
        <h2 id="filter-heading">Найти нужное</h2>
        <button className="text-button" onClick={onReset}>
          Сбросить фильтры
        </button>
      </div>
      <div className="filter-grid">
        <label htmlFor="search">
          Поиск по названию
          <span className="search-input">
            <Icon name="search" />
            <input
              id="search"
              type="search"
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              placeholder="Введите название или его часть"
            />
          </span>
        </label>
        <label htmlFor="category-filter">
          Направление
          <select
            id="category-filter"
            value={category}
            onChange={(event) => onCategory(event.target.value)}
          >
            <option value="all">Все направления</option>
            {CATEGORIES.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label htmlFor="status-filter">
          Статус
          <select
            id="status-filter"
            value={status}
            onChange={(event) => onStatus(event.target.value)}
          >
            <option value="all">Все статусы</option>
            <option value="pending">Не выполнено</option>
            <option value="completed">Выполнено</option>
          </select>
        </label>
        <label htmlFor="sort-by">
          Сортировка
          <select
            id="sort-by"
            value={sortBy}
            onChange={(event) => onSort(event.target.value)}
          >
            <option value="title">По названию: А–Я</option>
            <option value="priority">По приоритету: высокий сначала</option>
          </select>
        </label>
      </div>
    </section>
  );
}
