import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function GuidanceCard({ data }) {
  const [playing, setPlaying] = useState(false);

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.onstart = () => setPlaying(true);
      utterance.onend = () => setPlaying(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handlePlay = () => {
    speak(`${data.quran_verse}. ${data.hadith_text}`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-700 p-8 rounded-2xl shadow-xl border border-emerald-100 dark:border-slate-600 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4">
        <button 
          onClick={handlePlay}
          className={`flex items-center justify-center p-3 rounded-full shadow-lg transition-transform ${playing ? 'bg-emerald-500 text-white scale-110 animate-pulse' : 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 hover:scale-105'}`}
        >
          {playing ? '🔊' : '▶️'}
        </button>
      </div>
      
      <div className="mb-6 border-b border-emerald-200 dark:border-slate-600 pb-4">
        <span className="inline-block px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 rounded-full text-sm font-bold tracking-wide mb-3">
          MOOD DETECTED: {data.detected_mood}
        </span>
        <p className="text-lg leading-relaxed">{data.emotion_analysis}</p>
      </div>
      
      <div className="space-y-6">
        <div className="bg-white/60 dark:bg-slate-900/40 p-5 rounded-xl border border-emerald-100/50 dark:border-slate-600/50">
          <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-2 font-serif text-xl">Quran</h4>
          <p className="italic text-lg">"{data.quran_verse}"</p>
        </div>
        
        <div className="bg-white/60 dark:bg-slate-900/40 p-5 rounded-xl border border-emerald-100/50 dark:border-slate-600/50">
          <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-2 font-serif text-xl">Hadith</h4>
          <p className="italic text-lg">"{data.hadith_text}"</p>
        </div>
        
        <div className="bg-emerald-600 dark:bg-emerald-700 text-white p-5 rounded-xl shadow-inner">
          <h4 className="font-bold mb-1 opacity-90">Actionable Tip</h4>
          <p className="font-medium text-lg">{data.actionable_tip}</p>
        </div>
      </div>
    </motion.div>
  );
}
