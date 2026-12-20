import { memo, useEffect, useState } from 'react';
import { Calendar, Check, Pencil, Save, Trash2, X } from 'lucide-react';
import {
  PRIORITY_LABELS,
  PRIORITY_OPTIONS,
  formatDueDate,
} from '../utils/taskHelpers';

function TaskItem({ task, onToggleComplete, onUpdateTask, onRequestDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftDescription, setDraftDescription] = useState(task.description);
  const [draftPriority, setDraftPriority] = useState(task.priority);
  const [draftDueDate, setDraftDueDate] = useState(task.dueDate);
  const [editError, setEditError] = useState('');

  useEffect(() => {
    if (!isEditing) {
      setDraftTitle(task.title);
      setDraftDescription(task.description);
      setDraftPriority(task.priority);
      setDraftDueDate(task.dueDate);
      setEditError('');
    }
  }, [isEditing, task]);

  const handleStartEdit = () => {
    setDraftTitle(task.title);
    setDraftDescription(task.description);
    setDraftPriority(task.priority);
    setDraftDueDate(task.dueDate);
    setEditError('');
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditError('');
  };

  const handleSaveEdit = (event) => {
    event.preventDefault();
    const trimmedTitle = draftTitle.trim();

    if (!trimmedTitle) {
      setEditError('Task title cannot be empty.');
      return;
    }

    onUpdateTask(task.id, {
      title: trimmedTitle,
      description: draftDescription.trim(),
      priority: draftPriority,
      dueDate: draftDueDate,
    });

    setIsEditing(false);
    setEditError('');
  };

  const handleEditKeyDown = (event) => {
    if (event.key === 'Escape') {
      handleCancelEdit();
    }
  };

  const dueInfo = formatDueDate(task.dueDate);
  const dueBadgeClass =
    dueInfo && !task.completed
      ? dueInfo.status === 'overdue'
        ? 'badge badge--date-overdue'
        : dueInfo.status === 'today'
          ? 'badge badge--date-today'
          : 'badge badge--date'
      : 'badge badge--date';

  if (isEditing) {
    return (
      <li className="task-item is-editing">
        <form
          className="edit-form"
          onSubmit={handleSaveEdit}
          onKeyDown={handleEditKeyDown}
          noValidate
        >
          <div className="field">
            <label htmlFor={`edit-title-${task.id}`} className="field-label">
              Task Title
            </label>
            <input
              id={`edit-title-${task.id}`}
              type="text"
              className={`input${editError ? ' input--error' : ''}`}
              value={draftTitle}
              onChange={(event) => {
                setDraftTitle(event.target.value);
                if (editError && event.target.value.trim()) {
                  setEditError('');
                }
              }}
              maxLength={140}
              autoFocus
              aria-invalid={Boolean(editError)}
              aria-describedby={editError ? `edit-error-${task.id}` : undefined}
            />
            {editError && (
              <p
                id={`edit-error-${task.id}`}
                className="field-error"
                role="alert"
              >
                {editError}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor={`edit-desc-${task.id}`} className="field-label">
              Description <span className="field-optional">(optional)</span>
            </label>
            <textarea
              id={`edit-desc-${task.id}`}
              className="textarea"
              value={draftDescription}
              onChange={(event) => setDraftDescription(event.target.value)}
              maxLength={500}
              rows={2}
            />
          </div>

          <div className="edit-row">
            <div className="field">
              <label htmlFor={`edit-priority-${task.id}`} className="field-label">
                Priority
              </label>
              <select
                id={`edit-priority-${task.id}`}
                className="select"
                value={draftPriority}
                onChange={(event) => setDraftPriority(event.target.value)}
              >
                {PRIORITY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor={`edit-due-${task.id}`} className="field-label">
                Due Date <span className="field-optional">(optional)</span>
              </label>
              <input
                id={`edit-due-${task.id}`}
                type="date"
                className="input"
                value={draftDueDate}
                onChange={(event) => setDraftDueDate(event.target.value)}
              />
            </div>
          </div>

          <div className="edit-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleCancelEdit}
            >
              <X size={15} aria-hidden="true" />
              <span>Cancel</span>
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              <Save size={15} aria-hidden="true" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={`task-item${task.completed ? ' is-completed' : ''}`}>
      <div className="task-row">
        <button
          type="button"
          className={`task-check-btn${task.completed ? ' is-checked' : ''}`}
          role="checkbox"
          aria-checked={task.completed}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          onClick={() => onToggleComplete(task.id)}
        >
          {task.completed && <Check size={15} strokeWidth={3} aria-hidden="true" />}
        </button>

        <div className="task-body">
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          <div className="task-meta">
            <span className={`badge badge--${task.priority}`}>
              <span className="priority-dot" aria-hidden="true" />
              {PRIORITY_LABELS[task.priority] || 'Medium'}
            </span>

            {dueInfo && (
              <span className={dueBadgeClass}>
                <Calendar size={12} aria-hidden="true" />
                {dueInfo.text}
              </span>
            )}

            {task.completed && <span className="badge badge--done">Done</span>}
          </div>
        </div>

        <div className="task-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label={`Edit "${task.title}"`}
            title="Edit task"
            onClick={handleStartEdit}
          >
            <Pencil size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="icon-btn icon-btn--delete"
            aria-label={`Delete "${task.title}"`}
            title="Delete task"
            onClick={() => onRequestDelete(task)}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  );
}

export default memo(TaskItem);
