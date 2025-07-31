import React, { useState, useCallback, memo } from 'react';
import { useTaskContext } from '../context/TaskContext';

/**
 * TaskForm component for adding new tasks
 * Memoized to prevent unnecessary re-renders
 */
const TaskForm = memo(() => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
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

    // Add task
    const success = addTask(inputValue);
    
    if (success) {
      setInputValue('');
      setError('');
    } else {
      setError('Failed to add task');
    }
  }, [inputValue, addTask]);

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
            type="submit"
            className="add-button"
            disabled={!inputValue.trim()}
          >
            Add Task
          </button>
        </div>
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
