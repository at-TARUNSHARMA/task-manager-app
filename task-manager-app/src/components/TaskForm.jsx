import React, { useState, useCallback, memo } from 'react';
import { useTaskContext, TASK_PRIORITY } from '../context/TaskContext';

/**
 * TaskForm component for adding new tasks with priority and due date
 * Memoized to prevent unnecessary re-renders
 */
const TaskForm = memo(() => {
  const [inputValue, setInputValue] = useState('');
  const [priority, setPriority] = useState(TASK_PRIORITY.MEDIUM);
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const { addTask } = useTaskContext();

  // Memoized input change handler
  const handleInputChange = useCallback((e) => {
    const value = e.target.value;
    setInputValue(value);
    
    // Clear error when user starts typing
    if (error && value.trim()) {
      setError('');
    }
  }, [error]);

  // Memoized form submission handler
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    
    // Validate input
    if (!inputValue.trim()) {
      setError('Task cannot be empty');
      return;
    }

    // Add task with priority and due date
    const success = addTask({
      text: inputValue,
      priority,
      dueDate
    });

    if (success) {
      setInputValue('');
      setPriority(TASK_PRIORITY.MEDIUM);
      setDueDate('');
      setError('');
    } else {
      setError('Failed to add task');
    }
  }, [inputValue, addTask, priority, dueDate]);

  // Toggle advanced settings
  const handleToggleAdvanced = useCallback(() => {
    setShowAdvanced((prev) => !prev);
  }, []);

  // Handle Enter key press
  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  }, [handleSubmit]);

  return (
    <div className="task-form">
      <form onSubmit={handleSubmit} className="task-form-container">
        <div className="input-group">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="What needs to be done?"
            className={`task-input ${error ? 'error' : ''}`}
            maxLength={200}
            autoFocus
          />
          <button
            type="button"
            className="advanced-toggle"
            onClick={handleToggleAdvanced}
            title="Advanced options"
          >
            ⚙️
          </button>
          <button
            type="submit"
            className="add-button"
            disabled={!inputValue.trim()}
          >
            Add Task
          </button>
        </div>
        
        {showAdvanced && (
          <div className="advanced-options">
            <div className="option-group">
              <label htmlFor="priority-select">Priority:</label>
              <select
                id="priority-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="priority-select"
              >
                <option value={TASK_PRIORITY.LOW}>🟢 Low</option>
                <option value={TASK_PRIORITY.MEDIUM}>🟡 Medium</option>
                <option value={TASK_PRIORITY.HIGH}>🔴 High</option>
              </select>
            </div>
            
            <div className="option-group">
              <label htmlFor="due-date">Due Date:</label>
              <input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="due-date-input"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
        )}
        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}
      </form>
    </div>
  );
});

TaskForm.displayName = 'TaskForm';

export default TaskForm;
