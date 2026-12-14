import { useEffect, useRef, useState } from "react";
import ItemForm from "./components/ItemForm.jsx";
import FilterPanel from "./components/FilterPanel.jsx";
import ItemList from "./components/ItemList.jsx";
import Statistics, { Summary } from "./components/Statistics.jsx";
import Icon from "./components/Icon.jsx";
import { getStatistics, selectItems } from "./utils/tracker.js";
import { loadItems, saveItems } from "./utils/storage.js";

export default function App() {
  // Читаем хранилище при инициализации, а не при каждом рендере.
  const [initial] = useState(loadItems);
  const [items, setItems] = useState(initial.items);
  const [storageError, setStorageError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortBy, setSortBy] = useState("title");
  const [activeTab, setActiveTab] = useState("list");
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState("");
  const focusForm = useRef(false);

  useEffect(() => {
    setStorageError(saveItems(items));
  }, [items]);
  useEffect(() => {
    if (focusForm.current && activeTab === "list") {
      document.getElementById("task-title")?.focus();
      focusForm.current = false;
    }
  }, [editingId, activeTab]);

  // Производные данные: не храним вторую копию списка или счетчиков в состоянии.
  const visibleItems = selectItems(items, { search, category, status, sortBy });
  const statistics = getStatistics(items);
  const editingItem = items.find((item) => item.id === editingId);

  function resetFilters() {
    setSearch("");
    setCategory("all");
    setStatus("all");
    setSortBy("title");
  }

  function saveItem(fields) {
    if (editingId !== null) {
      setItems((current) =>
        current.map((item) =>
          item.id === editingId ? { ...item, ...fields } : item,
        ),
      );
      setNotice("Изменения сохранены в списке.");
      setEditingId(null);
    } else {
      setItems((current) => [
        ...current,
        { ...fields, id: crypto.randomUUID(), completed: false },
      ]);
      setNotice("Задача добавлена. Если ее не видно, проверьте фильтры.");
    }
  }

  function toggleItem(id) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
    setNotice("Статус задачи изменен.");
  }

  function editItem(id) {
    focusForm.current = true;
    setEditingId(id);
  }

  function deleteItem(id) {
    const item = items.find((entry) => entry.id === id);
    if (
      !window.confirm(
        `Удалить задачу «${item.title}»? Это действие нельзя отменить.`,
      )
    )
      return;
    setItems((current) => current.filter((entry) => entry.id !== id));
    if (editingId === id) setEditingId(null);
    setNotice("Задача удалена.");
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <header className="site-header">
        <a className="brand" href="#">
          <span className="brand-icon">
            <Icon name="book" size={24} />
          </span>
          <span>
            Трекер обучения<small>PYTHON · ML · DATA SCIENCE · NLP</small>
          </span>
        </a>
        <span className="author">Polina Maximenko</span>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-copy">
            <span className="eyebrow">
              <span />
              МОЯ ТРАЕКТОРИЯ ОБУЧЕНИЯ
            </span>
            <h1 id="page-title">
              Маленькие шаги.
              <br />
              <span>Большие открытия.</span>
            </h1>
            <p>
              Соберите свой план, расставьте приоритеты
              <br className="desktop-break" /> и следите за тем, как растут ваши
              знания.
            </p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <span className="art-tag tag-python">Python</span>
            <span className="art-tag tag-ml">ML</span>
            <span className="art-tag tag-ds">Data Science</span>
            <span className="art-tag tag-nlp">NLP</span>
            <span className="art-center">
              <Icon name="book" size={42} />
            </span>
            <span className="art-spark">✦</span>
          </div>
        </section>
        <Summary statistics={statistics} />
        <nav className="view-nav" aria-label="Разделы трекера">
          <button
            className={
              activeTab === "list" ? "view-button active" : "view-button"
            }
            aria-pressed={activeTab === "list"}
            onClick={() => setActiveTab("list")}
          >
            <Icon name="list" />
            Список<span className="tab-count">{items.length}</span>
          </button>
          <button
            className={
              activeTab === "stats" ? "view-button active" : "view-button"
            }
            aria-pressed={activeTab === "stats"}
            onClick={() => setActiveTab("stats")}
          >
            <Icon name="chart" />
            Статистика
          </button>
        </nav>
        {(initial.warning || storageError) && (
          <div className="storage-warning" role="alert">
            {storageError || initial.warning}
          </div>
        )}
        <p className="notice" role="status">
          {notice}
        </p>
        {activeTab === "list" ? (
          <div className="list-view">
            <ItemForm
              key={editingId ?? "new"}
              item={editingItem}
              onSave={saveItem}
              onCancel={() => setEditingId(null)}
            />
            <FilterPanel
              search={search}
              category={category}
              status={status}
              sortBy={sortBy}
              onSearch={setSearch}
              onCategory={setCategory}
              onStatus={setStatus}
              onSort={setSortBy}
              onReset={resetFilters}
            />
            <ItemList
              items={visibleItems}
              total={items.length}
              onToggle={toggleItem}
              onEdit={editItem}
              onDelete={deleteItem}
              onReset={resetFilters}
            />
          </div>
        ) : (
          <Statistics statistics={statistics} />
        )}
      </main>
      <footer className="site-footer">
        <span>Учиться в своем темпе — тоже план.</span>
        <span>Данные хранятся только в этом браузере · React + Vite</span>
      </footer>
    </div>
  );
}
