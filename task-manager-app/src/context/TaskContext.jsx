import React, { createContext, useContext, useMemo, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

// Create the context
const TaskContext = createContext();

// Custom hook to use the TaskContext
export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};

// Task status constants
export const TASK_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed'
};

// Priority constants
export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
};

// Filter constants
export const FILTER_TYPES = {
  ALL: 'all',
  COMPLETED: 'completed',
  PENDING: 'pending',
  HIGH_PRIORITY: 'high_priority',
  OVERDUE: 'overdue'
};

// TaskProvider component
export const TaskProvider = ({ children }) => {
  // Use our custom hook to persist tasks in localStorage
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [filter, setFilter] = useLocalStorage('filter', FILTER_TYPES.ALL);

  // Generate unique ID for new tasks
  const generateId = useCallback(() => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }, []);

  // Add a new task
  const addTask = useCallback((taskData) => {
    // Handle both string and object inputs for backward compatibility
    const text = typeof taskData === 'string' ? taskData : taskData.text;
    const priority = typeof taskData === 'object' ? taskData.priority : TASK_PRIORITY.MEDIUM;
    const dueDate = typeof taskData === 'object' ? taskData.dueDate : '';
    
    if (!text || !text.trim()) return false; // Validation: don't add empty tasks
    
    const newTask = {
      id: generateId(),
      text: text.trim(),
      status: TASK_STATUS.PENDING,
      priority: priority || TASK_PRIORITY.MEDIUM,
      dueDate: dueDate || '',
      createdAt: new Date().toISOString()
    };
    
    setTasks(prevTasks => [newTask, ...prevTasks]);
    return true;
  }, [generateId, setTasks]);

  // Toggle task completion status
  const toggleTask = useCallback((taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === TASK_STATUS.PENDING 
                ? TASK_STATUS.COMPLETED 
                : TASK_STATUS.PENDING
            }
          : task
      )
    );
  }, [setTasks]);

  // Delete a task
  const deleteTask = useCallback((taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  }, [setTasks]);

  // Clear all completed tasks
  const clearCompleted = useCallback(() => {
    setTasks(prevTasks => 
      prevTasks.filter(task => task.status !== TASK_STATUS.COMPLETED)
    );
  }, [setTasks]);

  // Get filtered tasks based on current filter
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case FILTER_TYPES.COMPLETED:
        return tasks.filter(task => task.status === TASK_STATUS.COMPLETED);
      case FILTER_TYPES.PENDING:
        return tasks.filter(task => task.status === TASK_STATUS.PENDING);
      case FILTER_TYPES.ALL:
      default:
        return tasks;
    }
  }, [tasks, filter]);

  // Task statistics
  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === TASK_STATUS.COMPLETED).length;
    const pending = total - completed;
    
    return {
      total,
      completed,
      pending
    };
  }, [tasks]);

  // Context value
  const contextValue = useMemo(() => ({
    // State
    tasks,
    filteredTasks,
    filter,
    taskStats,
    
    // Actions
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    setFilter,
    
    // Constants
    FILTER_TYPES,
    TASK_STATUS
  }), [
    tasks,
    filteredTasks,
    filter,
    taskStats,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    setFilter
  ]);

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
};

export default TaskContext;
