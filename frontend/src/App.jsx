import React, { useState, useEffect, useCallback } from 'react';
import { todoApi } from './api/todoApi';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';
import './App.css';

const FILTERS = ['All', 'Active', 'Completed'];

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    try {
      setError(null);
      const data = await todoApi.getAll();
      setTodos(data);
    } catch (e) {
      setError('Cannot connect to server. Make sure the backend is running on port 8080.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleAdd = async (title) => {
    const newTodo = await todoApi.create(title);
    setTodos(prev => [...prev, newTodo]);
  };

  const handleToggle = async (id) => {
    const updated = await todoApi.toggle(id);
    setTodos(prev => prev.map(t => t.id === id ? updated : t));
  };

  const handleUpdate = async (id, title) => {
    const updated = await todoApi.update(id, { title });
    setTodos(prev => prev.map(t => t.id === id ? updated : t));
  };

  const handleDelete = async (id) => {
    await todoApi.delete(id);
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const filtered = todos.filter(t => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Completed') return t.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="app">
      <div className="background-gradient" />

      <div className="container">
        <header className="app-header">
          <div className="header-icon">✓</div>
          <h1 className="app-title">My Tasks</h1>
          <p className="app-subtitle">Stay organized, stay productive</p>
        </header>

        <div className="stats-bar">
          <div className="stat">
            <span className="stat-number">{todos.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number stat-active">{activeCount}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number stat-done">{completedCount}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>

        <AddTodoForm onAdd={handleAdd} />

        <div className="filter-tabs">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {error && (
          <div className="error-banner">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        <TodoList
          todos={filtered}
          loading={loading}
          onToggle={handleToggle}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;
