import { useState } from "react";
import { CATEGORIES, PRIORITIES } from "../data/initialItems.js";
import Icon from "./Icon.jsx";

export default function ItemForm({ item, onSave, onCancel }) {
  const [title, setTitle] = useState(item?.title ?? "");
  const [category, setCategory] = useState(item?.category ?? "Python");
  const [priority, setPriority] = useState(item?.priority ?? "medium");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setError(
        "Введите название задачи: оно не может состоять только из пробелов.",
      );
      event.currentTarget.elements.title.focus();
      return;
    }
    onSave({ title: title.trim(), category, priority });
    setTitle("");
    setError("");
  }

  return (
    <section className="panel form-panel" aria-labelledby="form-heading">
      <div className="section-heading">
        <span className="icon-tile">
          <Icon name={item ? "edit" : "plus"} />
        </span>
        <div>
          <h2 id="form-heading">
            {item ? "Редактировать задачу" : "Следующий шаг в обучении"}
          </h2>
          <p>
            {item
              ? "Измените поля и сохраните результат."
              : "Большие знания начинаются с небольших задач."}
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <label className="title-field" htmlFor="task-title">
            Название задачи<span className="required-note"> · обязательно</span>
            <input
              id="task-title"
              name="title"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setError("");
              }}
              placeholder="Например, разобраться с эмбеддингами"
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "title-error" : undefined}
            />
          </label>
          <label htmlFor="task-category">
            Направление
            <select
              id="task-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {CATEGORIES.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label htmlFor="task-priority">
            Приоритет
            <select
              id="task-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              {Object.entries(PRIORITIES).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        {error && (
          <p id="title-error" className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-footer">
          <p>Одна задача — один понятный результат.</p>
          <div className="button-group">
            {item && (
              <button
                type="button"
                className="button secondary"
                onClick={onCancel}
              >
                Отмена
              </button>
            )}
            <button type="submit" className="button primary">
              <Icon name={item ? "edit" : "plus"} />
              {item ? "Сохранить изменения" : "Добавить задачу"}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
