import React, { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';

interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  tone?: 'cyan' | 'crimson';
}

interface ToastContextValue {
  showToast: (title: string, description?: string, tone?: 'cyan' | 'crimson') => void;
  copyToClipboard: (value: string, label: string) => Promise<void>;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, description?: string, tone: 'cyan' | 'crimson' = 'cyan') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, title, description, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const copyToClipboard = useCallback(
    async (value: string, label: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = value;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        showToast(`${label} copied`, value, 'cyan');
      } catch {
        showToast(`Copy ${label}`, value, 'crimson');
      }
    },
    [showToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, copyToClipboard }}>
      {children}
      <div
        aria-live="polite"
        className="no-print pointer-events-none fixed bottom-24 left-4 right-4 z-[100] flex flex-col gap-3 sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-sm"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.94 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-white/10 bg-[#0D1117]/95 px-4 py-3 shadow-2xl backdrop-blur-xl"
              style={{
                boxShadow:
                  toast.tone === 'crimson'
                    ? '0 10px 35px -10px rgba(239, 68, 68, 0.45)'
                    : '0 10px 35px -10px rgba(56, 189, 248, 0.45)',
              }}
            >
              <div
                className={
                  toast.tone === 'crimson'
                    ? 'mt-0.5 rounded-lg bg-[#EF4444]/15 p-1.5 text-[#EF4444]'
                    : 'mt-0.5 rounded-lg bg-[#38BDF8]/15 p-1.5 text-[#38BDF8]'
                }
              >
                {toast.tone === 'crimson' ? <Info className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 truncate font-mono text-xs text-slate-300">{toast.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="rounded-md p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
