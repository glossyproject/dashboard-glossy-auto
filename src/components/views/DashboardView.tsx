import React from 'react';
import {
  Package,
  Layers,
  Wallet,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Plus,
  Minus,
  Receipt,
} from 'lucide-react';
import { AppData, CalculatedBarang } from '../../types';
import { formatRp } from '../../lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface DashboardViewProps {
  appData: AppData;
  calculatedBarang: CalculatedBarang[];
  onNavigate: (tabId: string) => void;
  onOpenPembelian: () => void;
  onOpenPengeluaran: () => void;
  onOpenOperasional: () => void;
}

export function DashboardView({
  appData,
  calculatedBarang,
  onNavigate,
  onOpenPembelian,
  onOpenPengeluaran,
  onOpenOperasional,
}: DashboardViewProps) {
  const today = new Date().toISOString().split('T')[0];

  const totalBarang = calculatedBarang.length;
  const totalStok = calculatedBarang.reduce((sum, item) => sum + item.stokSaatIni, 0);
  const nilaiPersediaan = calculatedBarang.reduce(
    (sum, item) => sum + item.nilaiPersediaan,
    0
  );
  const barangWarningCount = calculatedBarang.filter(
    (i) => i.status !== 'Aman'
  ).length;

  // Today's stats
  const totalPemToday = appData.pembelian
    .filter((p) => p.tanggal === today)
    .reduce((sum, p) => sum + Number(p.total || 0), 0);

  const totalPenToday = appData.pengeluaran
    .filter((p) => p.tanggal === today)
    .reduce((sum, p) => sum + Number(p.total || 0), 0);

  const totalOpsToday = appData.operasional
    .filter((o) => o.tanggal === today)
    .reduce((sum, o) => sum + Number(o.nominal || 0), 0);

  const kasToday = totalPenToday - totalPemToday - totalOpsToday;

  // Chart data
  const totalPembelianAll = appData.pembelian.reduce((sum, p) => sum + p.total, 0);
  const totalPenjualanAll = appData.pengeluaran.reduce((sum, p) => sum + p.total, 0);
  const totalOperasionalAll = appData.operasional.reduce((sum, o) => sum + o.nominal, 0);

  const chartData = [
    { name: 'Pembelian (Stock In)', Jumlah: totalPembelianAll },
    { name: 'Pengeluaran (Stock Out)', Jumlah: totalPenjualanAll },
    { name: 'Operasional', Jumlah: totalOperasionalAll },
  ];

  const alertItems = calculatedBarang.filter((i) => i.status !== 'Aman');

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            01. Executive Dashboard
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Ringkasan real-time operasional, stok barang, dan keuangan GLOSSY AUTO
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={onOpenPembelian} variant="outline" size="sm" className="gap-1.5">
            <Plus className="h-3.5 w-3.5" /> Pembelian
          </Button>
          <Button onClick={onOpenPengeluaran} variant="outline" size="sm" className="gap-1.5">
            <Minus className="h-3.5 w-3.5" /> Pengeluaran Barang
          </Button>
          <Button onClick={onOpenOperasional} size="sm" className="gap-1.5">
            <Receipt className="h-3.5 w-3.5" /> Operasional
          </Button>
        </div>
      </div>

      {/* Main KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:border-zinc-300 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              Total Jenis Barang
            </CardTitle>
            <Package className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {totalBarang}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">Chemical, PPF & Sparepart</p>
          </CardContent>
        </Card>

        <Card className="hover:border-zinc-300 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              Total Stok Fisik
            </CardTitle>
            <Layers className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {totalStok}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">Akumulasi seluruh unit gudang</p>
          </CardContent>
        </Card>

        <Card className="hover:border-zinc-300 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              Nilai Persediaan Aset
            </CardTitle>
            <Wallet className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {formatRp(nilaiPersediaan)}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">Calculated dari harga beli</p>
          </CardContent>
        </Card>

        <Card className="hover:border-zinc-300 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              Barang Kritis / Reorder
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-700 dark:text-amber-400">
              {barangWarningCount}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">Stok &le; Stok Minimum</p>
          </CardContent>
        </Card>
      </div>

      {/* Daily Financials Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-zinc-200 bg-zinc-900 text-zinc-50 p-4 shadow-xs dark:bg-zinc-950 dark:border-zinc-800">
          <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider flex items-center justify-between">
            <span>Pembelian Hari Ini</span>
            <ArrowDownRight className="h-3.5 w-3.5 text-zinc-400" />
          </div>
          <div className="text-lg font-bold text-zinc-100 mt-1">
            {formatRp(totalPemToday)}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-zinc-900 text-zinc-50 p-4 shadow-xs dark:bg-zinc-950 dark:border-zinc-800">
          <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider flex items-center justify-between">
            <span>Pengeluaran Barang Hari Ini</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="text-lg font-bold text-zinc-100 mt-1">
            {formatRp(totalPenToday)}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-zinc-900 text-zinc-50 p-4 shadow-xs dark:bg-zinc-950 dark:border-zinc-800">
          <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider flex items-center justify-between">
            <span>Operasional Hari Ini</span>
            <TrendingUp className="h-3.5 w-3.5 text-zinc-400" />
          </div>
          <div className="text-lg font-bold text-zinc-100 mt-1">
            {formatRp(totalOpsToday)}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-zinc-900 text-zinc-50 p-4 shadow-xs dark:bg-zinc-950 dark:border-zinc-800">
          <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider flex items-center justify-between">
            <span>Kas Net Hari Ini</span>
            <span className="text-[10px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded">Real-time</span>
          </div>
          <div className="text-lg font-bold text-zinc-100 mt-1">
            {formatRp(kasToday)}
          </div>
        </div>
      </div>

      {/* Chart & Low Stock Alert Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recharts Bar Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Grafik Keuangan Akumulatif
            </CardTitle>
            <p className="text-xs text-zinc-500">
              Perbandingan Pembelian (Stock In), Penjualan/WO (Stock Out), dan Biaya Operasional
            </p>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" vertical={false} />
                <XAxis dataKey="name" stroke="#71717a" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#71717a"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(val) => `Rp ${(val / 1000000).toFixed(1)}M`}
                />
                <Tooltip
                  formatter={(value: number) => [formatRp(value), 'Jumlah']}
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderColor: '#27272a',
                    borderRadius: '8px',
                    color: '#f4f4f5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="Jumlah" fill="#18181b" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Reorder / Low Stock Warning Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-sm font-semibold">Barang Kritis</CardTitle>
              <p className="text-xs text-zinc-500">Perlu restok segera</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('masterBarang')}
              className="text-xs text-zinc-600 hover:text-zinc-900"
            >
              Lihat Semua
            </Button>
          </CardHeader>
          <CardContent>
            {alertItems.length === 0 ? (
              <div className="text-center py-8 text-xs text-zinc-500">
                Semua persediaan stok dalam kondisi aman.
              </div>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {alertItems.map((item) => (
                  <div
                    key={item.kode}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-zinc-200/80 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div>
                      <div className="font-semibold text-xs text-zinc-900 dark:text-zinc-100">
                        {item.nama}
                      </div>
                      <div className="text-[11px] text-zinc-500 font-mono">
                        Kode: {item.kode} | Min: {item.minStok} {item.satuan}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                        {item.stokSaatIni} {item.satuan}
                      </div>
                      <Badge
                        variant={item.status === 'Habis' ? 'destructive' : 'warning'}
                        className="mt-0.5"
                      >
                        {item.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
