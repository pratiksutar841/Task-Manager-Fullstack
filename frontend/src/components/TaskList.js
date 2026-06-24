import React from 'react';
import { ClipboardList } from 'lucide-react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onTaskUpdated, loading }) => {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <div style={{ color: 'var(--text-secondary)' }}>Loading tasks...</div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="glass-card empty-state">
        <ClipboardList size={48} />
        <h3>No Tasks Found</h3>
        <p>There are no tasks matching the selected filter. Try creating one!</p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onTaskUpdated={onTaskUpdated} />
      ))}
    </div>
  );
};

export default TaskList;
