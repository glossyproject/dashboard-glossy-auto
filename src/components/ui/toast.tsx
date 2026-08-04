import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface ToastNotification {
  id: string;
  message: string;
  type?: 'success' | 'error' | 'info';
}

interface ToastProps {
  toast: ToastNotification | null;
  onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-900 px-4 py-3 text-xs font-medium text-zinc-50 shadow-lg dark:border-zinc-800 dark:bg-zinc-950 transition-all duration-200 animate-in slide-in-from-bottom-5",
        isError && "border-red-500/50 bg-red-950 text-red-100"
      )}
    >
      {isError ? (
        <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
      ) : (
        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
      )}
      <span>{toast.message}</span>
      <button
        onClick={onClose}
        className="ml-2 rounded-md p-1 hover:bg-zinc-800 dark:hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
