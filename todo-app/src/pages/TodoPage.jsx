// src/pages/TodoPage.jsx
import React, { useEffect, useMemo, useState } from 'react';
import TodoList from '../components/TodoList';

const STORAGE_KEY = 'my-todos-v1';

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [
      { id: 1, text: 'Sample Task', completed: false, priority: 'medium', notes: '', due: null }
    ];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load todos', e);
    return [{ id: 1, text: 'Sample Task', completed: false, priority: 'medium', notes: '', due: null }];
  }
}

export default function TodoPage() {
  const [todos, setTodos] = useState(() => loadTodos());
  const [input, setInput] = useState('');
  const [due, setDue] = useState('');
  const [priority, setPriority] = useState('medium');
  const [notes, setNotes] = useState('');

  // Filters/search/bulk selection
  const [filter, setFilter] = useState('all'); // all | completed | active | important
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(new Set());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.error('Failed to save todos', e);
    }
  }, [todos]);

  function addTodo(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
      due: due ? new Date(due).toISOString() : null,
      priority: priority || 'medium',
      notes: notes || '',
      attachments: [],
    };
    setTodos(prev => [...prev, newTodo]);
    setInput('');
    setDue('');
    setPriority('medium');
    setNotes('');
  }

  function toggleTodo(id) {
    setTodos(todos => 
      todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function updateTodo(id, patch) {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, ...patch } : t)));
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
    setSelected(s => { const n = new Set(s); n.delete(id); return n; });
  }

  // Bulk actions
  function toggleSelect(id) {
    setSelected(s => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  }

  function bulkDelete() {
    setTodos(prev => prev.filter(t => !selected.has(t.id)));
    setSelected(new Set());
  }

  function bulkComplete() {
    setTodos(prev => prev.map(t => selected.has(t.id) ? { ...t, completed: true } : t));
    setSelected(new Set());
  }

  // Derived
  const filtered = useMemo(() => {
    return todos.filter(t => {
      if (filter === 'completed' && !t.completed) return false;
      if (filter === 'active' && t.completed) return false;
      if (filter === 'important' && t.priority !== 'high') return false;
      if (query && !(`${t.text} ${t.notes}`.toLowerCase().includes(query.toLowerCase()))) return false;
      return true;
    });
  }, [todos, filter, query]);

  const completedCount = todos.filter(t => t.completed).length;
  const progress = todos.length ? Math.round((completedCount / todos.length) * 100) : 0;

  return (
    <main className="p-4 w-full max-w-4xl mx-auto main-content">
      <div className="content-card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h2 className="text-xl mb-2">Your Todo List</h2>
          <div className="text-sm text-gray-300">Progress: {progress}% ({completedCount}/{todos.length})</div>
        </div>

        <form onSubmit={addTodo} className="mb-4 flex flex-col md:flex-row gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            className="border p-2 flex-1"
            placeholder="Add a new todo"
          />
          <select value={priority} onChange={e => setPriority(e.target.value)} className="border p-2">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <input
            type="datetime-local"
            value={due}
            onChange={e => setDue(e.target.value)}
            className="border p-2"
            title="Optional due date and time"
          />
          <input
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Notes (optional)"
            className="border p-2"
          />
          <button className="mt-2 md:mt-0 md:ml-2 bg-blue-500 text-white px-4 py-2 rounded">Add</button>
        </form>

        <div style={{display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', alignItems: 'center'}}>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..." className="border p-2" />
          <select value={filter} onChange={e => setFilter(e.target.value)} className="border p-2">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="important">Important</option>
          </select>
          <button onClick={bulkComplete} className="border p-2">Complete Selected</button>
          <button onClick={bulkDelete} className="border p-2">Delete Selected</button>
        </div>

        <TodoList todos={filtered} onToggle={toggleTodo} onUpdate={updateTodo} onDelete={deleteTodo} onSelect={toggleSelect} selected={selected} />
      </div>
    </main>
  );
}
