import ItemCard from "./ItemCard.jsx";
import Icon from "./Icon.jsx";

export default function ItemList({
  items,
  total,
  onToggle,
  onEdit,
  onDelete,
  onReset,
}) {
  return (
    <section aria-labelledby="list-heading">
      <div className="list-heading">
        <h2 id="list-heading">Мои задачи</h2>
        <p role="status">
          Показано {items.length} из {total}
        </p>
      </div>
      {items.length ? (
        <div className="task-grid">
          {items.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="panel empty-state">
          <span className="icon-tile">
            <Icon name="search" size={26} />
          </span>
          <h3>{total ? "Задачи не найдены" : "Начнем с первой задачи?"}</h3>
          <p>
            {total
              ? "Попробуйте другой запрос или сбросьте фильтры."
              : "Добавьте задачу с помощью формы выше — и здесь появится ваш план обучения."}
          </p>
          {total > 0 && (
            <button className="button secondary" onClick={onReset}>
              Сбросить фильтры
            </button>
          )}
        </div>
      )}
    </section>
  );
}
