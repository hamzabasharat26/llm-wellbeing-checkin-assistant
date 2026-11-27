import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [habits, setHabits] = useState({ salah: false, quran: false, dhikr: false, reflection: false });

  useEffect(() => {
    fetch('http://localhost:8000/api/dashboard/1')
      .then(res => res.json())
      .then(d => setData(d));
  }, []);

  if (!data) return <div className="text-center p-10 animate-pulse">Loading Dashboard...</div>;

  const { adaptive_mode } = data;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
      {adaptive_mode === 'simplified' && (
        <div className="bg-orange-100 dark:bg-orange-900/30 border-l-4 border-orange-500 p-4 rounded-r-lg shadow-sm">
          <h3 className="text-orange-800 dark:text-orange-300 font-bold mb-1">Rest Mode Activated</h3>
          <p className="text-orange-700 dark:text-orange-400/90">We noticed things have been tough. To prevent burnout, let's just focus on the foundational Fard Salah today. May Allah make it easy.</p>
        </div>
      )}

      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
        <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Daily Habits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <HabitToggle label="Fard Salah" val={habits.salah} onChange={(v) => setHabits({...habits, salah: v})} pts={40} alwaysShow={true} />
          {adaptive_mode !== 'simplified' && (
            <>
              <HabitToggle label="Quran Reading" val={habits.quran} onChange={(v) => setHabits({...habits, quran: v})} pts={25} />
              <HabitToggle label="Dhikr" val={habits.dhikr} onChange={(v) => setHabits({...habits, dhikr: v})} pts={20} />
              <HabitToggle label="Reflection" val={habits.reflection} onChange={(v) => setHabits({...habits, reflection: v})} pts={15} />
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function HabitToggle({ label, val, onChange, pts, alwaysShow }) {
  return (
    <motion.div 
      whileTap={{ scale: 0.98 }}
      onClick={() => onChange(!val)}
      className={`cursor-pointer flex justify-between items-center p-4 rounded-xl border-2 transition-all ${val ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900'}`}
    >
      <div className="flex items-center space-x-4">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${val ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>
          {val && '✓'}
        </div>
        <span className={`font-semibold text-lg ${val ? 'text-emerald-800 dark:text-emerald-300' : ''}`}>{label}</span>
      </div>
      <span className="text-sm font-bold opacity-50">{pts} pts</span>
    </motion.div>
  );
}
