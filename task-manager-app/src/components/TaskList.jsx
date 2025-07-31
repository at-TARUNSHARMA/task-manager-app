import React, { memo, useCallback } from 'react';
import { useTaskContext } from '../context/TaskContext';

/**
 * Individual TaskItem component
 * Memoized to prevent unnecessary re-renders when other tasks change
 */
const TaskItem = memo(({ task, onToggle, onDelete }) => {
  const handleToggle = useCallback(() => {
    onToggle(task.id);
  }, [task.id, onToggle]);

  const handleDelete = useCallback(() => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  }, [task.id, onDelete]);

  return (
    <div className={`task-item ${task.status}`}>
      <div className="task-content">
        <label className="task-checkbox-label">
          <input
            type="checkbox"
            checked={task.status === 'completed'}
            onChange={handleToggle}
            className="task-checkbox"
            aria-label={`Mark task "${task.text}" as ${task.status === 'completed' ? 'pending' : 'completed'}`}
          />
          <span className="checkbox-custom"></span>
        </label>
        
        <span className={`task-text ${task.status}`}>
          {task.text}
        </span>
      </div>
      
      <div className="task-actions">
        <button
          onClick={handleToggle}
          className={`toggle-button ${task.status}`}
          title={task.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
        >
          {task.status === 'completed' ? '↶' : '✓'}
        </button>
        
        <button
          onClick={handleDelete}
          className="delete-button"
          title="Delete task"
        >
          ✕
        </button>
      </div>
    </div>
  );
});

TaskItem.displayName = 'TaskItem';

/**
 * TaskList component for displaying filtered tasks
 * Memoized to prevent unnecessary re-renders
 */
const TaskList = memo(() => {
  const { filteredTasks, toggleTask, deleteTask, filter, FILTER_TYPES } = useTaskContext();

  // Memoized handlers to prevent TaskItem re-renders
  const handleToggleTask = useCallback((taskId) => {
    toggleTask(taskId);
  }, [toggleTask]);

  const handleDeleteTask = useCallback((taskId) => {
    deleteTask(taskId);
  }, [deleteTask]);

  // Empty state messages based on filter
  const getEmptyMessage = () => {
    switch (filter) {
      case FILTER_TYPES.COMPLETED:
        return "No completed tasks yet. Complete some tasks to see them here! 🎯";
      case FILTER_TYPES.PENDING:
        return "Great job! No pending tasks. Add a new task to get started! ✨";
      case FILTER_TYPES.ALL:
      default:
        return "No tasks yet. Add your first task above! 📝";
    }
  };

  if (filteredTasks.length === 0) {
    return (
      <div className="task-list-empty">
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p className="empty-message">{getEmptyMessage()}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list">
      <div className="task-list-header">
        <h3>
          {filter === FILTER_TYPES.ALL && 'All Tasks'}
          {filter === FILTER_TYPES.PENDING && 'Pending Tasks'}
          {filter === FILTER_TYPES.COMPLETED && 'Completed Tasks'}
        </h3>
        <span className="task-count">
          {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>
      
      <div className="task-items">
        {filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
    </div>
  );
});

TaskList.displayName = 'TaskList';

export default TaskList;
