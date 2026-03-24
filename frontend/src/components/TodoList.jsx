import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ todos, loading, onToggle, onUpdate, onDelete }) {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p className="loading-text">Loading tasks...</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎉</div>
        <p className="empty-title">All clear!</p>
        <p className="empty-subtitle">No tasks here. Add one above to get started.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
