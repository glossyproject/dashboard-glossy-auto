import React, { useState, useEffect } from 'react';
import { Menu, Car, RotateCcw, Clock, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  onResetDemoData: () => void;
}

export function Header({ onOpenMobileMenu, onResetDemoData }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('id-ID'));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-zinc-200/80 bg-white/95 px-4 backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-950/95 shrink-0">
      {/* Brand & Mobile Menu */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden rounded-lg p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
          title="Buka Menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-zinc-50 shadow-xs dark:bg-zinc-50 dark:text-zinc-900 font-bold text-sm">
            <Car className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold leading-none tracking-tight text-zinc-900 dark:text-zinc-100">
              GLOSSY AUTO
            </h1>
            <span className="text-[10px] font-semibold text-zinc-500 tracking-wider uppercase">
              Detailing & Restoration ERP
            </span>
          </div>
        </div>
      </div>

      {/* Clock & Demo Reset */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-500 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1 rounded-md border border-zinc-200/80 dark:border-zinc-800 font-mono">
          <Clock className="h-3.5 w-3.5 text-zinc-400" />
          <span>{currentTime || '--:--:--'}</span>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onResetDemoData}
          className="gap-1.5 text-xs text-zinc-700 dark:text-zinc-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Reset Data Demo</span>
        </Button>
      </div>
    </header>
  );
}
