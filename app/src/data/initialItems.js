export const CATEGORIES = ["Python", "ML + DL", "Data Science", "NLP"];
export const PRIORITIES = { low: "Низкий", medium: "Средний", high: "Высокий" };

// Демонстрационные учебные задачи, а не утверждение о пройденных курсах автора.
const originalItems = [
  {
    id: "task-01",
    title: "Повторить списки, словари и множества",
    category: "Python",
    priority: "high",
    completed: true,
  },
  {
    id: "task-02",
    title: "Разобраться с генераторами и итераторами",
    category: "Python",
    priority: "medium",
    completed: false,
  },
  {
    id: "task-03",
    title: "Сравнить линейную регрессию и случайный лес",
    category: "ML + DL",
    priority: "high",
    completed: false,
  },
  {
    id: "task-04",
    title: "Разобрать переобучение и кросс-валидацию",
    category: "ML + DL",
    priority: "high",
    completed: true,
  },
  {
    id: "task-05",
    title: "Провести разведочный анализ данных в pandas",
    category: "Data Science",
    priority: "medium",
    completed: true,
  },
  {
    id: "task-06",
    title: "Построить визуализации распределений и связей",
    category: "Data Science",
    priority: "low",
    completed: false,
  },
  {
    id: "task-07",
    title: "Сравнить токенизацию и лемматизацию текста",
    category: "NLP",
    priority: "high",
    completed: false,
  },
  {
    id: "task-08",
    title: "Обучить классификатор текстов с TF-IDF",
    category: "NLP",
    priority: "medium",
    completed: false,
  },
];

// Новые темы добавляются к существующей непустой коллекции один раз.
export const addedItems = [
  {
    id: "task-09",
    title: "Обучить небольшую нейросеть в PyTorch",
    category: "ML + DL",
    priority: "high",
    completed: false,
  },
  {
    id: "task-10",
    title: "Разобраться с ролями и обменом сообщениями между агентами",
    category: "ML + DL",
    priority: "high",
    completed: false,
  },
  {
    id: "task-11",
    title: "Собрать мультиагентную систему для разбора текста",
    category: "NLP",
    priority: "medium",
    completed: false,
  },
  {
    id: "task-12",
    title: "Сравнить ответы одного агента и мультиагентной системы",
    category: "ML + DL",
    priority: "medium",
    completed: false,
  },
];

export const initialItems = [...originalItems, ...addedItems];
