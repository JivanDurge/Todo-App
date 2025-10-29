// src/components/TodoItem.jsx
import React, { useState } from 'react';

function formatDue(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch (e) {
    return '';
  }
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete, onSelect, selected }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);
  const [notes, setNotes] = useState(todo.notes || '');
  const [priority, setPriority] = useState(todo.priority || 'medium');

  function save() {
    onUpdate && onUpdate(todo.id, { text: text.trim() || todo.text, notes, priority });
    setEditing(false);
  }

  return (
    <li className="flex items-center p-2 border-b justify-between">
      <div className="flex items-start gap-3">
        <input type="checkbox" checked={selected} onChange={() => onSelect && onSelect(todo.id)} />
        <div>
          <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <input
              type="checkbox"
              checked={!!todo.completed}
              onChange={() => onToggle && onToggle(todo.id)}
            />
            {!editing ? (
              <div>
                <div className={todo.completed ? 'line-through text-gray-400' : ''}>{todo.text}</div>
                <div style={{fontSize: '0.75rem', color: '#8b8b8b'}}>{todo.priority ? `Priority: ${todo.priority}` : ''}</div>
              </div>
            ) : (
              <div style={{display: 'flex', gap: '0.5rem', alignItems: 'center'}}>
                <input value={text} onChange={e => setText(e.target.value)} className="border p-1" />
                <select value={priority} onChange={e => setPriority(e.target.value)}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                <button onClick={save}>Save</button>
                <button onClick={() => setEditing(false)}>Cancel</button>
              </div>
            )}
          </div>
          {todo.due && <div className="text-xs text-gray-500">Due: {formatDue(todo.due)}</div>}
          {!editing && todo.notes && <div className="text-xs text-gray-500">{todo.notes}</div>}
        </div>
      </div>
      <div style={{display: 'flex', gap: '0.5rem', alignItems: 'center'}}>
        {!editing && <button onClick={() => setEditing(true)}>Edit</button>}
        <button onClick={() => onDelete && onDelete(todo.id)}>Delete</button>
      </div>
    </li>
  );
}
