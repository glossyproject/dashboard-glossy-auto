import React from 'react';
import { Download, Upload, RotateCcw, ShieldCheck, Database, Wrench } from 'lucide-react';
import { AppData } from '../../types';
import { Button } from '../ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';

interface SettingViewProps {
  appData: AppData;
  onExportJSON: () => void;
  onImportJSON: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onResetDemoData: () => void;
}

export function SettingView({
  appData,
  onExportJSON,
  onImportJSON,
  onResetDemoData,
}: SettingViewProps) {
  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Header */}
      <div className="border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          10. Pengaturan & Manajemen Data
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Cadangan database JSON, restore, reset simulasi, dan profil bengkel GLOSSY AUTO
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Backup and Restore Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Database className="h-4 w-4 text-zinc-600" /> Backup & Restore Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs text-zinc-600 dark:text-zinc-400">
            <p>
              Unduh seluruh database ERP dalam format file JSON untuk pengarsipan lokal atau memindahkan data ke perangkat lain.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button onClick={onExportJSON} className="gap-1.5 shadow-xs">
                <Download className="h-4 w-4" /> Export Data JSON
              </Button>
              <label className="inline-flex items-center justify-center whitespace-nowrap rounded-lg text-xs font-medium transition-colors border border-zinc-200 bg-white px-4 py-2 shadow-xs hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800 cursor-pointer text-zinc-900 dark:text-zinc-100">
                <Upload className="h-4 w-4 mr-1.5 text-zinc-500" /> Import Data JSON
                <input
                  type="file"
                  accept=".json"
                  onChange={onImportJSON}
                  className="hidden"
                />
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Reset Demo Data Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <RotateCcw className="h-4 w-4 text-zinc-600" /> Reset ke Data Contoh
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs text-zinc-600 dark:text-zinc-400">
            <p>
              Muat ulang dataset awal simulasi bengkel Glossy Auto (Material Ceramic Coating, PPF, Compound, Leather Restoration, dsb).
            </p>
            <div className="pt-2">
              <Button variant="outline" onClick={onResetDemoData} className="gap-1.5">
                <RotateCcw className="h-4 w-4 text-zinc-600" /> Reset Data Demo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bengkel Profile Overview Card */}
      <Card className="bg-zinc-900 text-zinc-50 border-zinc-800 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-xl bg-zinc-800 flex items-center justify-center font-bold text-lg text-zinc-100 border border-zinc-700">
            GA
          </div>
          <div>
            <h3 className="font-bold text-base text-zinc-100 leading-tight">GLOSSY AUTO</h3>
            <span className="text-xs text-zinc-400">Bengkel Detailing & Restorasi Mobil</span>
          </div>
        </div>
        <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">
          Sistem ERP Manajemen Terpadu Glossy Auto mengelola persediaan chemical, material PPF & Coating, supplier, pencatatan work order, operasional studio, serta arus kas harian dan laporan bulanan secara akurat dan terotomatisasi.
        </p>
        <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center gap-2 text-[11px] text-zinc-500">
          <ShieldCheck className="h-3.5 w-3.5 text-zinc-400" />
          <span>GLOSSY AUTO ERP System v1.0 • Modern Corporate Monochrome Edition</span>
        </div>
      </Card>
    </div>
  );
}
