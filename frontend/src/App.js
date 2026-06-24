import React, { useState, useEffect, useCallback } from 'react';
import { KanbanSquare, AlertCircle } from 'lucide-react';
import { getTasks } from './api';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasksData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTasks(filter);
      setTasks(data);
    } catch (err) {
      setError('Unable to fetch tasks from the server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchTasksData();
  }, [fetchTasksData]);

  // Handle a task status change locally
  const handleTaskUpdated = (id, newStatus) => {
    if (filter !== 'all' && filter !== newStatus) {
      // If we filter and the updated task status doesn't match the current filter, remove it
      setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
    } else {
      // Otherwise update it in state
      setTasks((prevTasks) =>
        prevTasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
      );
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="dashboard-logo">
          <KanbanSquare size={32} />
          <h1>TaskFlow</h1>
        </div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Real-time Task Orchestration
        </div>
      </header>

      {error && (
        <div className="alert-banner">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <TaskForm onTaskCreated={fetchTasksData} />
        </aside>

        <main className="dashboard-main">
          <div className="filter-container">
            <h2 className="filter-title">Tasks Dashboard</h2>
            <TaskFilter currentFilter={filter} onFilterChange={setFilter} />
          </div>

          <TaskList
            tasks={tasks}
            onTaskUpdated={handleTaskUpdated}
            loading={loading}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
