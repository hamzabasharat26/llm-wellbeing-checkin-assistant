import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GuidanceCard from './GuidanceCard';

export default function CheckIn() {
  const [mode, setMode] = useState('direct'); // 'direct' or 'text'
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [text, setText] = useState('');
  const [mood, setMood] = useState('Calm');
  const [stress, setStress] = useState(5);

  const handleSubmit = async () => {
    setLoading(true);
    setResult(null);
    try {
      const payload = mode === 'text' 
        ? { input_type: 'text', text_input: text }
        : { input_type: 'direct', mood, stress_level: stress };
        
      const res = await fetch('http://localhost:8000/api/checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="flex space-x-4 mb-6">
        <button onClick={() => setMode('direct')} className={`px-4 py-2 rounded-lg font-medium transition-colors ${mode === 'direct' ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800'}`}>Direct Selection</button>
        <button onClick={() => setMode('text')} className={`px-4 py-2 rounded-lg font-medium transition-colors ${mode === 'text' ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800'}`}>Free-Form Text</button>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700">
        {mode === 'text' ? (
          <div>
            <label className="block text-lg font-semibold mb-2">What is weighing on your mind today?</label>
            <textarea 
              className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              rows={4} value={text} onChange={(e) => setText(e.target.value)}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-lg font-semibold mb-2">How are you feeling?</label>
              <select value={mood} onChange={(e) => setMood(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none">
                <option>Calm</option>
                <option>Stressed</option>
                <option>Sad</option>
                <option>Angry</option>
              </select>
            </div>
            <div>
              <label className="block text-lg font-semibold mb-2">Stress Level (1-10): {stress}</label>
              <input type="range" min="1" max="10" value={stress} onChange={(e) => setStress(Number(e.target.value))} className="w-full accent-emerald-500" />
            </div>
          </div>
        )}
        <button onClick={handleSubmit} disabled={loading} className="mt-6 w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg disabled:opacity-50">
          {loading ? 'Analyzing...' : 'Get Guidance'}
        </button>
      </div>

      {loading && (
        <div className="animate-pulse space-y-4 bg-white dark:bg-slate-800 p-6 rounded-2xl">
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
          <div className="h-16 bg-slate-200 dark:bg-slate-700 rounded w-full mt-4"></div>
        </div>
      )}

      {result && <GuidanceCard data={result} />}
    </motion.div>
  );
}
