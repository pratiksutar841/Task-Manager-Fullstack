import React, { useState } from 'react';
import { PlusCircle, AlertCircle } from 'lucide-react';
import { createTask } from '../api';

const TaskForm = ({ onTaskCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      await createTask({ title, description });
      setTitle('');
      setDescription('');
      onTaskCreated();
    } catch (err) {
      if (err.response && err.response.data) {
        setErrors(err.response.data);
      } else {
        setErrors({ non_field_errors: ['An unexpected error occurred. Please try again.'] });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card">
      <h2 className="form-title">Create New Task</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="task-title">
            Task Title *
          </label>
          <input
            id="task-title"
            type="text"
            className="form-input"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />
          {errors.title && (
            <div className="error-message">
              <AlertCircle size={14} />
              <span>{errors.title.join(' ')}</span>
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="task-description">
            Description
          </label>
          <textarea
            id="task-description"
            className="form-textarea"
            placeholder="Add some details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
          />
          {errors.description && (
            <div className="error-message">
              <AlertCircle size={14} />
              <span>{errors.description.join(' ')}</span>
            </div>
          )}
        </div>

        {errors.non_field_errors && (
          <div className="error-message" style={{ marginBottom: '1rem' }}>
            <AlertCircle size={14} />
            <span>{errors.non_field_errors.join(' ')}</span>
          </div>
        )}

        <button type="submit" className="btn-primary" disabled={loading}>
          <PlusCircle size={18} />
          {loading ? 'Adding Task...' : 'Create Task'}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
