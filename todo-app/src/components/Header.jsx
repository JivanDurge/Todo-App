// src/components/Header.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [theme]);

  function toggleTheme() {
    setTheme(t => (t === 'dark' ? 'light' : 'dark'));
  }

  return (
    <header className="header">
      <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
        <h1 className="text-2xl font-bold">Todo's</h1>
        <nav>
          <Link to="/" className="mr-4">Home</Link>
          <Link to="/todos">Todos</Link>
        </nav>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
        <button onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme">
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
}
