import React from 'react';
import {
  LayoutDashboard,
  Boxes,
  Truck,
  ShoppingCart,
  Receipt,
  FileSpreadsheet,
  Clock,
  CreditCard,
  BarChart3,
  Settings,
  X,
  Car,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export interface SidebarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

const navItems = [
  { id: 'dashboard', label: '01. Dashboard Utama', icon: LayoutDashboard },
  { id: 'masterBarang', label: '02. Master Barang', icon: Boxes },
  { id: 'masterSupplier', label: '03. Master Supplier', icon: Truck },
  { id: 'pembelian', label: '04. Pembelian', icon: ShoppingCart },
  { id: 'pengeluaran', label: '05. Pengeluaran Barang', icon: Receipt },
  { id: 'operasional', label: '06. Operasional', icon: FileSpreadsheet },
  { id: 'catatanHarian', label: '07. Catatan Harian', icon: Clock },
  { id: 'kartuStok', label: '08. Kartu Stok', icon: CreditCard },
  { id: 'laporanBulanan', label: '09. Laporan Bulanan', icon: BarChart3 },
  { id: 'setting', label: '10. Setting', icon: Settings },
];

export function Sidebar({
  activeTab,
  onSelectTab,
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-zinc-800 bg-zinc-950 text-zinc-300 transition-transform duration-200 lg:static lg:translate-x-0',
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Mobile Header Close */}
        <div className="flex h-14 items-center justify-between border-b border-zinc-800 px-4 lg:hidden">
          <div className="flex items-center gap-2 font-bold text-zinc-100 text-sm">
            <Car className="h-4 w-4 text-zinc-100" />
            <span>GLOSSY AUTO</span>
          </div>
          <button
            onClick={onCloseMobile}
            className="rounded-md p-1 hover:bg-zinc-800 text-zinc-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* System Subtitle */}
        <div className="p-4 border-b border-zinc-800/80">
          <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
            Modul ERP Bengkel
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1 p-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'bg-zinc-800 text-zinc-50 font-semibold shadow-xs border border-zinc-700'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                )}
              >
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0',
                    isActive ? 'text-zinc-50' : 'text-zinc-500'
                  )}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-zinc-900 text-[11px] text-zinc-500 text-center">
          GLOSSY AUTO • Detailing & Restorasi
        </div>
      </aside>
    </>
  );
}
