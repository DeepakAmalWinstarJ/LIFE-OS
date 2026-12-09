import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const ToastNotification = ({ toast }) => {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl border ${
          isError
            ? 'bg-red-950/80 border-red-500/40 text-red-200'
            : 'bg-slate-900/90 border-blue-500/40 text-white'
        }`}
      >
        {isError ? (
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
        )}
        <span className="text-sm font-medium">{toast.text}</span>
      </motion.div>
    </AnimatePresence>
  );
};

export default ToastNotification;
