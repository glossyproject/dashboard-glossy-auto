import React, { useState } from 'react';
import { Calendar, DollarSign, PieChart, TrendingUp, Wallet } from 'lucide-react';
import { AppData, CalculatedBarang } from '../../types';
import { formatRp } from '../../lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Input } from '../ui/input';

interface LaporanBulananViewProps {
  appData: AppData;
  calculatedBarang: CalculatedBarang[];
}

export function LaporanBulananView({
  appData,
  calculatedBarang,
}: LaporanBulananViewProps) {
  const currentMonthStr = new Date().toISOString().slice(0, 7); // YYYY-MM
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonthStr);

  let filteredPembelian = appData.pembelian;
  let filteredPengeluaran = appData.pengeluaran;
  let filteredOperasional = appData.operasional;

  if (selectedMonth) {
    filteredPembelian = filteredPembelian.filter((p) =>
      p.tanggal.startsWith(selectedMonth)
    );
    filteredPengeluaran = filteredPengeluaran.filter((p) =>
      p.tanggal.startsWith(selectedMonth)
    );
    filteredOperasional = filteredOperasional.filter((o) =>
      o.tanggal.startsWith(selectedMonth)
    );
  }

  const totalPembelian = filteredPembelian.reduce((sum, p) => sum + p.total, 0);
  const totalPengeluaran = filteredPengeluaran.reduce((sum, p) => sum + p.total, 0);
  const totalOperasional = filteredOperasional.reduce((sum, o) => sum + o.nominal, 0);

  const nilaiPersediaan = calculatedBarang.reduce(
    (sum, b) => sum + b.nilaiPersediaan,
    0
  );

  const estimasiLabaOps = totalPengeluaran - totalOperasional;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Header & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            09. Laporan Bulanan & Keuangan
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Rekapitulasi total pembelian, omset pengeluaran barang, operasional, dan estimasi laba bersih
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            Pilih Bulan:
          </label>
          <Input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-auto"
          />
        </div>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold uppercase text-zinc-500">
              Total Pembelian Material
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {formatRp(totalPembelian)}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">
              Pengeluaran modal beli stok persediaan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold uppercase text-zinc-500">
              Total Omset Pengeluaran Barang
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {formatRp(totalPengeluaran)}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">
              Pemasukan dari pengeluaran barang untuk pengerjaan unit
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold uppercase text-zinc-500">
              Total Biaya Operasional
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {formatRp(totalOperasional)}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">
              Gaji detailer, PLN, PDAM, & overhead
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Financial Statement Analysis Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-zinc-200 bg-zinc-900 text-zinc-50 p-6 shadow-sm dark:bg-zinc-950 dark:border-zinc-800">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4">
            Estimasi Laba Kotor Operasional ({selectedMonth || 'Semua Periode'})
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between border-b border-zinc-800 pb-2">
              <span className="text-zinc-400">Pendapatan Pengeluaran Barang:</span>
              <span className="font-mono font-bold text-emerald-400">
                {formatRp(totalPengeluaran)}
              </span>
            </div>
            <div className="flex justify-between border-b border-zinc-800 pb-2">
              <span className="text-zinc-400">Beban Biaya Operasional:</span>
              <span className="font-mono font-bold text-red-400">
                - {formatRp(totalOperasional)}
              </span>
            </div>
            <div className="flex justify-between pt-2 text-sm">
              <span className="font-bold text-zinc-200">Estimasi Laba Operasional:</span>
              <span className="font-mono font-extrabold text-zinc-50">
                {formatRp(estimasiLabaOps)}
              </span>
            </div>
          </div>
        </div>

        <Card className="p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
              Nilai Persediaan Aset Saat Ini
            </h3>
            <div className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-100">
              {formatRp(nilaiPersediaan)}
            </div>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              Total akumulasi nilai persediaan barang/chemical yang saat ini tersimpan di gudang studio Glossy Auto berdasarkan harga beli.
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
            <span>Status Aset Gudang</span>
            <span className="font-bold text-zinc-800 dark:text-zinc-200">
              {calculatedBarang.length} Jenis Item Terdaftar
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
}
