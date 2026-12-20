export const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const PRIORITY_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatHeaderDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatShortDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatDueDate(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return null;
  }

  const [year, month, day] = isoDate.split('-').map(Number);
  const due = new Date(year, month - 1, day);

  if (Number.isNaN(due.getTime())) {
    return null;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffDays = Math.round((due.getTime() - today.getTime()) / 86400000);

  if (diffDays === 0) {
    return { text: 'Today', status: 'today' };
  }
  if (diffDays === 1) {
    return { text: 'Tomorrow', status: 'upcoming' };
  }
  if (diffDays < 0) {
    const label = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      ...(due.getFullYear() !== today.getFullYear() ? { year: 'numeric' } : {}),
    }).format(due);
    return { text: `Overdue · ${label}`, status: 'overdue' };
  }

  const label = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    ...(due.getFullYear() !== today.getFullYear() ? { year: 'numeric' } : {}),
  }).format(due);

  return { text: label, status: 'upcoming' };
}
