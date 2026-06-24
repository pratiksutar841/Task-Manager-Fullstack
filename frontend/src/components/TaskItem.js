import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { updateTaskStatus } from '../api';

const TaskItem = ({ task, onTaskUpdated }) => {
  const [loading, setLoading] = useState(false);
  const [localStatus, setLocalStatus] = useState(task.status);
  const [error, setError] = useState(null);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setLoading(true);
    setError(null);
    
    // Optimistic UI update
    setLocalStatus(newStatus);

    try {
      await updateTaskStatus(task.id, newStatus);
      // Notify parent to handle list refresh if filtering is active
      onTaskUpdated(task.id, newStatus);
    } catch (err) {
      // Revert status on failure
      setLocalStatus(task.status);
      setError('Failed to update status.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'done':
        return <CheckCircle2 size={16} />;
      case 'in_progress':
        return <Clock size={16} />;
      default:
        return <AlertTriangle size={16} />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`glass-card task-card ${localStatus}`}>
      <div className="task-card-header">
        <h3 className="task-card-title">{task.title}</h3>
        <span className={`status-badge ${localStatus}`}>
          {getStatusIcon(localStatus)}
          <span style={{ marginLeft: '4px' }}>
            {localStatus.replace('_', ' ')}
          </span>
        </span>
      </div>

      {task.description && (
        <p className="task-card-description">{task.description}</p>
      )}

      {error && (
        <div className="error-message" style={{ marginBottom: '0.75rem' }}>
          <span>{error}</span>
        </div>
      )}

      <div className="task-card-footer">
        <div className="task-date">
          <Calendar size={14} />
          <span>{formatDate(task.created_at)}</span>
        </div>

        <div className="status-select-wrapper">
          <select
            className="status-select"
            value={localStatus}
            onChange={handleStatusChange}
            disabled={loading}
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
