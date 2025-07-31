import React, { memo, useCallback } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { useModalContext } from '../context/ModalProvider';

/**
 * FilterButtons component for filtering tasks
 * Memoized to prevent unnecessary re-renders
 */
const FilterButtons = memo(() => {
  const { filter, setFilter, taskStats, clearCompleted, FILTER_TYPES } = useTaskContext();
  const { confirm } = useModalContext();

  // Memoized filter change handler
  const handleFilterChange = useCallback((newFilter) => {
    setFilter(newFilter);
  }, [setFilter]);

  // Memoized clear completed handler
  const handleClearCompleted = useCallback(async () => {
    const confirmed = await confirm({
      title: 'Clear Completed Tasks',
      content: (
        <div>
          <p>Are you sure you want to clear all completed tasks?</p>
          <div className="stats-preview">
            <strong>{taskStats.completed} completed {taskStats.completed === 1 ? 'task' : 'tasks'} will be permanently deleted.</strong>
          </div>
          <p className="warning-text">This action cannot be undone.</p>
        </div>
      ),
      type: 'warning',
      confirmText: 'Clear All',
      cancelText: 'Cancel'
    });
    
    if (confirmed) {
      clearCompleted();
    }
  }, [clearCompleted, confirm, taskStats.completed]);

  // Filter button configuration
  const filterButtons = [
    {
      key: FILTER_TYPES.ALL,
      label: 'All',
      count: taskStats.total
    },
    {
      key: FILTER_TYPES.PENDING,
      label: 'Pending',
      count: taskStats.pending
    },
    {
      key: FILTER_TYPES.COMPLETED,
      label: 'Completed',
      count: taskStats.completed
    }
  ];

  return (
    <div className="filter-buttons">
      <div className="filter-group">
        {filterButtons.map(({ key, label, count }) => (
          <button
            key={key}
            onClick={() => handleFilterChange(key)}
            className={`filter-button ${filter === key ? 'active' : ''}`}
            aria-pressed={filter === key}
          >
            {label}
            <span className="count">({count})</span>
          </button>
        ))}
      </div>
      
      <div className="action-buttons">
        {taskStats.completed > 0 && (
          <button
            onClick={handleClearCompleted}
            className="clear-completed-button"
            title="Clear all completed tasks"
          >
            Clear Completed
          </button>
        )}
      </div>
      
      <div className="task-summary">
        <span className="summary-text">
          {taskStats.pending > 0 
            ? `${taskStats.pending} ${taskStats.pending === 1 ? 'task' : 'tasks'} remaining`
            : 'All tasks completed! 🎉'
          }
        </span>
      </div>
    </div>
  );
});

FilterButtons.displayName = 'FilterButtons';

export default FilterButtons;
