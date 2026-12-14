import { PRIORITIES } from "../data/initialItems.js";
import Icon from "./Icon.jsx";

export default function ItemCard({ item, onToggle, onEdit, onDelete }) {
  return (
    <article className={`task-card ${item.completed ? "is-completed" : ""}`}>
      <div className="card-tags">
        <span className="category-tag">{item.category}</span>
        <span className={`priority-tag priority-${item.priority}`}>
          <span aria-hidden="true" />
          {PRIORITIES[item.priority]} приоритет
        </span>
      </div>
      <h3>{item.title}</h3>
      <div className="card-footer">
        <label className="status-toggle">
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => onToggle(item.id)}
            aria-label={`Выполнено: ${item.title}`}
          />
          <span>{item.completed ? "Выполнено" : "Не выполнено"}</span>
        </label>
        <div className="card-actions">
          <button
            className="icon-button"
            onClick={() => onEdit(item.id)}
            aria-label={`Редактировать: ${item.title}`}
            title="Редактировать"
          >
            <Icon name="edit" size={18} />
          </button>
          <button
            className="icon-button"
            onClick={() => onDelete(item.id)}
            aria-label={`Удалить: ${item.title}`}
            title="Удалить"
          >
            <Icon name="trash" size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
