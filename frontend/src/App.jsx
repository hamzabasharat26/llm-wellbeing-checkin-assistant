import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import CheckIn from './components/CheckIn';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 transition-colors duration-300 font-sans">
        <nav className="p-4 flex justify-between items-center shadow-md bg-white dark:bg-slate-800">
          <div className="flex items-center space-x-4">
            <img src="/logo.png" alt="Qalbix Logo" className="h-10 w-10 object-contain" onError={(e) => e.target.style.display='none'}/>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-400">Qalbix</h1>
            <span className="hidden md:inline text-sm text-slate-500 dark:text-slate-400 font-medium">Understand Your Emotions. Strengthen Your Habits. Grow Your Faith.</span>
          </div>
          <div className="flex space-x-6 items-center">
            <Link to="/" className="hover:text-emerald-500 font-semibold transition-colors">Check-In</Link>
            <Link to="/dashboard" className="hover:text-emerald-500 font-semibold transition-colors">Dashboard</Link>
            <Link to="/settings" className="hover:text-emerald-500 font-semibold transition-colors">Settings</Link>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-slate-200 dark:bg-slate-700 focus:outline-none"
            >
              {darkMode ? '🌙' : '☀️'}
            </button>
          </div>
        </nav>

        <main className="p-8 max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<CheckIn />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}
