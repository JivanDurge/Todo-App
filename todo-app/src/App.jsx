// src/App.jsx
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AppRoutes from './routes';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="main-content content-card flex-grow">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}
