// src/components/TodoList.jsx
import React from 'react';
import TodoItem from './TodoItem';

function parseDue(a) {
  if (!a || !a.due) return Infinity;
  return new Date(a.due).getTime();
}

export default function TodoList({ todos, onToggle, onUpdate, onDelete, onSelect, selected = new Set() }) {
  // sort by due date (earliest first), then by priority (high first)
  const sorted = [...todos].sort((a, b) => {
    const da = parseDue(a), db = parseDue(b);
    if (da !== db) return da - db;
    const pr = { high: 0, medium: 1, low: 2 };
    return (pr[a.priority || 'medium'] - pr[b.priority || 'medium']);
  });

  return (
    <ul className="bg-black rounded shadow mt-4 w-full">
      {sorted.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onSelect={onSelect}
          selected={selected.has(todo.id)}
        />
      ))}
    </ul>
  );
}
