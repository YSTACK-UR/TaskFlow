import { memo } from 'react';
import { CheckCircle2, Clock, ListTodo, TrendingUp } from 'lucide-react';

function TaskStats({ total, completed, pending, percentage }) {
  return (
    <section id="overview" className="stats-section" aria-label="Task statistics">
      <div className="stats-grid">
        <article className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Total Tasks</span>
            <span className="stat-icon stat-icon--total" aria-hidden="true">
              <ListTodo size={16} />
            </span>
          </div>
          <span className="stat-value" data-testid="stat-total">
            {total}
          </span>
        </article>

        <article className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Completed</span>
            <span className="stat-icon stat-icon--completed" aria-hidden="true">
              <CheckCircle2 size={16} />
            </span>
          </div>
          <span
            className={`stat-value${completed > 0 ? ' stat-value--success' : ''}`}
            data-testid="stat-completed"
          >
            {completed}
          </span>
        </article>

        <article className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Pending</span>
            <span className="stat-icon stat-icon--pending" aria-hidden="true">
              <Clock size={16} />
            </span>
          </div>
          <span className="stat-value" data-testid="stat-pending">
            {pending}
          </span>
        </article>

        <article className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Completion</span>
            <span className="stat-icon stat-icon--progress" aria-hidden="true">
              <TrendingUp size={16} />
            </span>
          </div>
          <span className="stat-value" data-testid="stat-percentage">
            {percentage}%
          </span>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Task completion progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percentage}
          >
            <div
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </article>
      </div>
    </section>
  );
}

export default memo(TaskStats);
