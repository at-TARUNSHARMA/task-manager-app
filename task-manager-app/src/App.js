import React from 'react';
import './App.css';
import { TaskProvider } from './context/TaskContext';
import { ModalProvider } from './context/ModalProvider';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterButtons from './components/FilterButtons';
import withLoader from './components/withLoader';

// Wrap TaskList with the loader HOC
const TaskListWithLoader = withLoader(TaskList, 1500);

/**
 * Main App component
 * Task Manager App with React Context, custom hooks, and performance optimizations
 */
function App() {
  return (
    <ModalProvider>
      <TaskProvider>
        <div className="App">
          <header className="app-header">
            <h1>Task Manager</h1>
            <p>Stay organized and get things done! ✅</p>
          </header>
          
          <main className="app-main">
            <div className="container">
              {/* Task input form */}
              <section className="task-input-section">
                <TaskForm />
              </section>
              
              {/* Filter buttons */}
              <section className="filter-section">
                <FilterButtons />
              </section>
              
              {/* Task list with loader */}
              <section className="task-list-section">
                <TaskListWithLoader />
              </section>
            </div>
          </main>
          
          <footer className="app-footer">
            <p>Built with React ⚛️ | Data persisted in LocalStorage 💾</p>
          </footer>
        </div>
      </TaskProvider>
    </ModalProvider>
  );
}

export default App;
