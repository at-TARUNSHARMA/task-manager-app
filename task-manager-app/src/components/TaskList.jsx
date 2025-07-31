import React, { memo, useCallback } from 'react';
import { useTaskContext, TASK_PRIORITY } from '../context/TaskContext';
import { useModalContext } from '../context/ModalProvider';

/**
 * Individual TaskItem component
 * Memoized to prevent unnecessary re-renders when other tasks change
 */
const TaskItem = memo(({ task, onToggle, onDelete }) => {
  const { confirm } = useModalContext();
  
  const handleToggle = useCallback(() => {
    onToggle(task.id);
  }, [task.id, onToggle]);

  const handleDelete = useCallback(async () => {
    const confirmed = await confirm({
      title: 'Delete Task',
      content: (
        <div>
          <p>Are you sure you want to delete this task?</p>
          <div className="task-preview">
            <strong>"{task.text}"</strong>
          </div>
          <p className="warning-text">This action cannot be undone.</p>
        </div>
      ),
      type: 'danger',
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });
    
    if (confirmed) {
      onDelete(task.id);
    }
  }, [task.id, task.text, onDelete, confirm]);

  // Get priority icon and class
  const getPriorityInfo = (priority) => {
    switch (priority) {
      case TASK_PRIORITY.HIGH:
        return { icon: '🔴', class: 'high', label: 'High Priority' };
      case TASK_PRIORITY.MEDIUM:
        return { icon: '🟡', class: 'medium', label: 'Medium Priority' };
      case TASK_PRIORITY.LOW:
        return { icon: '🟢', class: 'low', label: 'Low Priority' };
      default:
        return { icon: '🟡', class: 'medium', label: 'Medium Priority' };
    }
  };

  // Check if task is overdue
  const isOverdue = () => {
    if (!task.dueDate) return false;
    const today = new Date().toISOString().split('T')[0];
    return task.dueDate < today && task.status === 'pending';
  };

  // Format due date for display
  const formatDueDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const dateStr = date.toISOString().split('T')[0];
    const todayStr = today.toISOString().split('T')[0];
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    if (dateStr === todayStr) return 'Today';
    if (dateStr === tomorrowStr) return 'Tomorrow';
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined 
    });
  };

  const priorityInfo = getPriorityInfo(task.priority);
  const overdue = isOverdue();
  const formattedDueDate = formatDueDate(task.dueDate);

  return (
    <div className={`task-item ${task.status} ${overdue ? 'overdue' : ''} priority-${priorityInfo.class}`}>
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
        
        <div className="task-main">
          <span className={`task-text ${task.status}`}>
            {task.text}
          </span>
          
          {(task.priority || task.dueDate) && (
            <div className="task-meta">
              {task.priority && (
                <span 
                  className={`priority-badge ${priorityInfo.class}`}
                  title={priorityInfo.label}
                >
                  {priorityInfo.icon}
                </span>
              )}
              
              {task.dueDate && (
                <span 
                  className={`due-date ${overdue ? 'overdue' : ''}`}
                  title={`Due: ${task.dueDate}`}
                >
                  📅 {formattedDueDate}
                </span>
              )}
            </div>
          )}
        </div>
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
