import { memo, useState } from 'react';
import { Plus } from 'lucide-react';
import { PRIORITY_OPTIONS } from '../utils/taskHelpers';

function TaskInput({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Please enter a task title before adding.');
      return;
    }

    onAddTask({
      title: trimmedTitle,
      description: description.trim(),
      priority,
      dueDate,
    });

    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
    setError('');
  };

  const handleTitleChange = (event) => {
    setTitle(event.target.value);
    if (error && event.target.value.trim()) {
      setError('');
    }
  };

  return (
    <section
      id="add-task"
      className="card task-input-card"
      aria-labelledby="add-task-heading"
    >
      <div className="section-heading-row">
        <h2 id="add-task-heading" className="section-heading">
          Add a New Task
        </h2>
      </div>

      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="task-title" className="field-label">
            Task Title
          </label>
          <input
            id="task-title"
            type="text"
            className={`input${error ? ' input--error' : ''}`}
            placeholder="e.g., Prepare weekly project summary"
            value={title}
            onChange={handleTitleChange}
            maxLength={140}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'task-title-error' : undefined}
          />
          {error && (
            <p id="task-title-error" className="field-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="task-description" className="field-label">
            Description <span className="field-optional">(optional)</span>
          </label>
          <textarea
            id="task-description"
            className="textarea"
            placeholder="Add extra notes, steps, or helpful context..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={500}
            rows={2}
          />
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="task-priority" className="field-label">
              Priority
            </label>
            <select
              id="task-priority"
              className="select"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              {PRIORITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="task-due-date" className="field-label">
              Due Date <span className="field-optional">(optional)</span>
            </label>
            <input
              id="task-due-date"
              type="date"
              className="input"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-submit">
            <Plus size={18} strokeWidth={2.4} aria-hidden="true" />
            <span>Add Task</span>
          </button>
        </div>
      </form>
    </section>
  );
}

export default memo(TaskInput);
