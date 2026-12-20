export const STORAGE_KEY = 'taskflow_tasks_v1';

const VALID_PRIORITIES = new Set(['low', 'medium', 'high']);

const isValidDateString = (value) =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);

const normalizeTask = (item) => {
  if (!item || typeof item !== 'object') {
    return null;
  }

  const title = typeof item.title === 'string' ? item.title.trim() : '';
  if (!title) {
    return null;
  }

  const id =
    typeof item.id === 'string' && item.id.trim()
      ? item.id.trim()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  const description =
    typeof item.description === 'string' ? item.description.trim() : '';

  const priority =
    typeof item.priority === 'string' &&
    VALID_PRIORITIES.has(item.priority.toLowerCase())
      ? item.priority.toLowerCase()
      : 'medium';

  const dueDate = isValidDateString(item.dueDate) ? item.dueDate : '';

  const completed = Boolean(item.completed);

  const createdAt =
    typeof item.createdAt === 'string' && item.createdAt
      ? item.createdAt
      : new Date().toISOString();

  return {
    id,
    title,
    description,
    priority,
    dueDate,
    completed,
    createdAt,
  };
};

export function loadTasks() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(normalizeTask).filter(Boolean);
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}
