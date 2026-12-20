import { memo } from 'react';
import { ClipboardCheck, SearchX } from 'lucide-react';
import TaskItem from './TaskItem';

function TaskList({
  tasks,
  totalTasksCount,
  filter,
  searchQuery,
  onToggleComplete,
  onUpdateTask,
  onRequestDelete,
  onResetFilters,
}) {
  if (totalTasksCount === 0) {
    return (
      <div className="task-list-container">
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">
            <ClipboardCheck size={26} />
          </span>
          <h3 className="empty-title">Your task list is empty</h3>
          <p className="empty-text">
            Add your first task above to start planning your day and tracking
            your progress.
          </p>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    const hasSearch = Boolean(searchQuery.trim());
    const heading = hasSearch
      ? 'No matching tasks found'
      : filter === 'completed'
        ? 'No completed tasks yet'
        : 'All caught up!';

    const description = hasSearch
      ? `We couldn't find any tasks matching "${searchQuery.trim()}". Try a different keyword or reset your filters.`
      : filter === 'completed'
        ? 'Check off a task once you finish it and it will appear here.'
        : 'You have no pending tasks left right now. Enjoy your progress!';

    return (
      <div className="task-list-container">
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">
            {hasSearch ? <SearchX size={26} /> : <ClipboardCheck size={26} />}
          </span>
          <h3 className="empty-title">{heading}</h3>
          <p className="empty-text">{description}</p>
          {(hasSearch || filter !== 'all') && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onResetFilters}
            >
              Show All Tasks
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <ul className="task-list" aria-label="Task list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onUpdateTask={onUpdateTask}
            onRequestDelete={onRequestDelete}
          />
        ))}
      </ul>
    </div>
  );
}

export default memo(TaskList);
