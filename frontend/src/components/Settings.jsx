import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Settings() {
  const [showModal, setShowModal] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleReset = async () => {
    try {
      await fetch('http://localhost:8000/api/reset/1', { method: 'DELETE' });
      setShowModal(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-red-100 dark:border-red-900/30 max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-2 text-red-600 dark:text-red-400">Danger Zone</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">Permanently delete all your check-in history and habit logs. This action cannot be undone.</p>
        
        <button 
          onClick={() => setShowModal(true)}
          className="w-full py-4 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl font-bold transition-colors"
        >
          Reset All My Data
        </button>
      </div>

      <AnimatePresence>
        {success && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 bg-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl font-bold"
          >
            Data successfully reset. Fresh start! ✨
          </motion.div>
        )}

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl max-w-md w-full border border-slate-200 dark:border-slate-700"
            >
              <h3 className="text-2xl font-bold mb-4">Are you absolutely sure?</h3>
              <p className="mb-8 text-slate-600 dark:text-slate-400">All data will be erased immediately.</p>
              <div className="flex space-x-4">
                <button 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-xl font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleReset}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-red-600/20"
                >
                  Confirm Reset
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
