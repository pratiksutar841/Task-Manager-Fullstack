import React from 'react';

const TaskFilter = ({ currentFilter, onFilterChange }) => {
  const options = [
    { value: 'all', label: 'All Tasks' },
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
  ];

  return (
    <div className="status-select-wrapper">
      <select
        id="status-filter"
        className="status-select"
        value={currentFilter}
        onChange={(e) => onFilterChange(e.target.value)}
        style={{ minWidth: '150px' }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TaskFilter;
