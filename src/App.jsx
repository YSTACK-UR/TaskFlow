import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import Header from './components/Header';
import WelcomeSection from './components/WelcomeSection';
import TaskStats from './components/TaskStats';
import TaskInput from './components/TaskInput';
import TaskFilters from './components/TaskFilters';
import TaskList from './components/TaskList';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import { loadTasks, saveTasks } from './utils/storage';
import { generateTaskId } from './utils/taskHelpers';

function App() {
  const [tasks, setTasks] = useState(() => loadTasks());
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);
  const [confirmState, setConfirmState] = useState(null);
  const [currentDate] = useState(() => new Date());

  const toastTimerRef = useRef(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  const handleAddTask = useCallback(
    ({ title, description, priority, dueDate }) => {
      const newTask = {
        id: generateTaskId(),
        title,
        description,
        priority,
        dueDate,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      setTasks((prevTasks) => [newTask, ...prevTasks]);
      showToast('Task added successfully!', 'success');
    },
    [showToast]
  );

  const handleToggleComplete = useCallback((taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const handleUpdateTask = useCallback(
    (taskId, updates) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, ...updates } : task
        )
      );
      showToast('Task updated successfully.', 'success');
    },
    [showToast]
  );

  const handleRequestDelete = useCallback((task) => {
    setConfirmState({
      mode: 'delete-task',
      taskId: task.id,
      title: 'Delete task?',
      message: `Are you sure you want to delete "${task.title}"? This action cannot be undone.`,
      confirmLabel: 'Delete Task',
    });
  }, []);

  const stats = useMemo(() => {
    const total = tasks.length;
    let completed = 0;
    for (let i = 0; i < total; i += 1) {
      if (tasks[i].completed) {
        completed += 1;
      }
    }
    const pending = total - completed;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    return {
      total,
      completed,
      pending,
      percentage,
    };
  }, [tasks]);

  const filterCounts = useMemo(
    () => ({
      all: stats.total,
      pending: stats.pending,
      completed: stats.completed,
    }),
    [stats]
  );

  const handleRequestClearCompleted = useCallback(() => {
    if (stats.completed === 0) {
      return;
    }

    setConfirmState({
      mode: 'clear-completed',
      title: 'Clear completed tasks?',
      message: `This will permanently remove ${stats.completed} completed ${
        stats.completed === 1 ? 'task' : 'tasks'
      }.`,
      confirmLabel: 'Clear Completed',
    });
  }, [stats.completed]);

  const handleConfirmAction = useCallback(() => {
    if (!confirmState) {
      return;
    }

    if (confirmState.mode === 'delete-task') {
      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== confirmState.taskId)
      );
      showToast('Task deleted.', 'info');
    } else if (confirmState.mode === 'clear-completed') {
      setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
      showToast('Completed tasks cleared.', 'info');
    }

    setConfirmState(null);
  }, [confirmState, showToast]);

  const handleCancelConfirm = useCallback(() => {
    setConfirmState(null);
  }, []);

  const filteredTasks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      if (filter === 'pending' && task.completed) {
        return false;
      }
      if (filter === 'completed' && !task.completed) {
        return false;
      }
      if (
        normalizedQuery &&
        !task.title.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }
      return true;
    });
  }, [tasks, filter, searchQuery]);

  const handleResetFilters = useCallback(() => {
    setFilter('all');
    setSearchQuery('');
  }, []);

  return (
    <div className="app-shell">
      <Header currentDate={currentDate} />

      <main className="main-content">
        <div className="container section-stack">
          <WelcomeSection />

          <TaskStats
            total={stats.total}
            completed={stats.completed}
            pending={stats.pending}
            percentage={stats.percentage}
          />

          <TaskInput onAddTask={handleAddTask} />

          <section id="tasks" className="card tasks-workspace" aria-label="Tasks">
            <TaskFilters
              filter={filter}
              onFilterChange={setFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              counts={filterCounts}
              filteredCount={filteredTasks.length}
              onRequestClearCompleted={handleRequestClearCompleted}
            />

            <TaskList
              tasks={filteredTasks}
              totalTasksCount={tasks.length}
              filter={filter}
              searchQuery={searchQuery}
              onToggleComplete={handleToggleComplete}
              onUpdateTask={handleUpdateTask}
              onRequestDelete={handleRequestDelete}
              onResetFilters={handleResetFilters}
            />
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            <strong>TaskFlow</strong> — Plan Smart. Stay Productive.
          </span>
          <span>Saved locally in your browser.</span>
        </div>
      </footer>

      <ConfirmDialog
        isOpen={Boolean(confirmState)}
        title={confirmState?.title ?? ''}
        message={confirmState?.message ?? ''}
        confirmLabel={confirmState?.confirmLabel}
        onConfirm={handleConfirmAction}
        onCancel={handleCancelConfirm}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
