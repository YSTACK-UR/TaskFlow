import { memo } from 'react';
import { Search, Trash2, X } from 'lucide-react';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Tasks', shortLabel: 'All' },
  { id: 'pending', label: 'Pending Tasks', shortLabel: 'Pending' },
  { id: 'completed', label: 'Completed Tasks', shortLabel: 'Completed' },
];

function TaskFilters({
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  counts,
  filteredCount,
  onRequestClearCompleted,
}) {
  return (
    <div className="filters-bar">
      <div className="filters-top">
        <div className="filter-tabs" role="group" aria-label="Filter tasks">
          {FILTER_OPTIONS.map((option) => {
            const isActive = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                className={`filter-tab${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                aria-label={`${option.label} (${counts[option.id]})`}
                onClick={() => onFilterChange(option.id)}
              >
                <span>{option.shortLabel}</span>
                <span className="filter-count">{counts[option.id]}</span>
              </button>
            );
          })}
        </div>

        <div className="search-wrap">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <label htmlFor="task-search" className="sr-only">
            Search tasks by title
          </label>
          <input
            id="task-search"
            type="search"
            className="input search-input"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            autoComplete="off"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              aria-label="Clear search"
              onClick={() => onSearchChange('')}
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="filters-footer">
        <p className="results-summary" aria-live="polite">
          Showing <strong>{filteredCount}</strong>{' '}
          {filteredCount === 1 ? 'task' : 'tasks'}
          {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
        </p>

        {counts.completed > 0 && (
          <button
            type="button"
            className="btn btn-ghost-danger"
            onClick={onRequestClearCompleted}
          >
            <Trash2 size={15} aria-hidden="true" />
            <span>Clear Completed ({counts.completed})</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default memo(TaskFilters);
