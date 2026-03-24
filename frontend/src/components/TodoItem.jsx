import React, { useState } from 'react';

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [saving, setSaving] = useState(false);

  const handleEdit = () => {
    setEditTitle(todo.title);
    setEditing(true);
  };

  const handleSave = async () => {
    const trimmed = editTitle.trim();
    if (!trimmed || trimmed === todo.title) {
      setEditing(false);
      return;
    }
    setSaving(true);
    try {
      await onUpdate(todo.id, trimmed);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditTitle(todo.title);
      setEditing(false);
    }
  };

  const createdAt = todo.createdAt
    ? new Date(todo.createdAt).toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: 'numeric' })
    : '';

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button
        className={`checkbox ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label="Toggle complete"
      >
        {todo.completed && <svg viewBox="0 0 12 10" fill="none">
          <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>}
      </button>

      <div className="todo-content">
        {editing ? (
          <input
            className="edit-input"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            autoFocus
            disabled={saving}
          />
        ) : (
          <>
            <span className="todo-title" onDoubleClick={handleEdit}>{todo.title}</span>
            {createdAt && <span className="todo-date">{createdAt}</span>}
          </>
        )}
      </div>

      <div className="todo-actions">
        {!editing && (
          <button className="action-btn edit-btn" onClick={handleEdit} title="Edit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
        )}
        <button className="action-btn delete-btn" onClick={() => onDelete(todo.id)} title="Delete">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14H6L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4h6v2"/>
          </svg>
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
