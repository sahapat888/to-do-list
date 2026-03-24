import React, { useState } from 'react';

function AddTodoForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setLoading(true);
    try {
      await onAdd(trimmed);
      setTitle('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        className="add-input"
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={e => setTitle(e.target.value)}
        disabled={loading}
        autoFocus
      />
      <button
        className="add-btn"
        type="submit"
        disabled={!title.trim() || loading}
      >
        {loading ? '...' : '+'}
      </button>
    </form>
  );
}

export default AddTodoForm;
