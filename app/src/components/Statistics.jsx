export function Summary({ statistics }) {
  return (
    <div className="summary-grid" aria-label="Общий прогресс">
      <div className="summary-card">
        <span>Всего задач</span>
        <strong>{statistics.total}</strong>
        <small>в списке</small>
      </div>
      <div className="summary-card">
        <span>Выполнено</span>
        <strong>
          {statistics.completed}
          <small> / {statistics.total}</small>
        </strong>
        <small>отмечено выполненными</small>
      </div>
      <div className="summary-card progress-card">
        <div>
          <span>Прогресс обучения</span>
          <strong>{statistics.percent}%</strong>
        </div>
        <progress
          value={statistics.percent}
          max="100"
          aria-label="Процент выполненных задач"
        />
        <small>Доля выполненных задач</small>
      </div>
    </div>
  );
}

export default function Statistics({ statistics }) {
  return (
    <section className="panel statistics-panel" aria-labelledby="stats-heading">
      <div className="section-heading">
        <div>
          <h2 id="stats-heading">По направлениям</h2>
          <p>
            Здесь учтены все задачи. Фильтры списка на статистику не влияют.
          </p>
        </div>
      </div>
      <div className="category-grid">
        {statistics.categories.map(({ category, total, completed }) => (
          <article className="category-stat" key={category}>
            <div>
              <h3>{category}</h3>
              <span>{total} задач</span>
            </div>
            <p>
              <strong>{completed}</strong> выполнено из {total}
            </p>
            <progress
              value={completed}
              max={total || 1}
              aria-label={`Выполнено в ${category}: ${completed} из ${total}`}
            />
          </article>
        ))}
      </div>
      {statistics.total === 0 && (
        <p className="statistics-note">
          Задач пока нет. Добавьте первую во вкладке «Список».
        </p>
      )}
    </section>
  );
}
