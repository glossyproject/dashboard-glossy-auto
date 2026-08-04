import React, { useState } from 'react';
import { CreditCard, History, PackageCheck } from 'lucide-react';
import { AppData, CalculatedBarang } from '../../types';
import { formatRp } from '../../lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '../ui/table';

interface KartuStokViewProps {
  appData: AppData;
  calculatedBarang: CalculatedBarang[];
}

export function KartuStokView({ appData, calculatedBarang }: KartuStokViewProps) {
  const [selectedKode, setSelectedKode] = useState<string>(
    calculatedBarang[0]?.kode || ''
  );

  const activeBarang = calculatedBarang.find((b) => b.kode === selectedKode);

  // Build Mutasi Ledger for selected item
  let ledger: Array<{
    id: string;
    tanggal: string;
    jenis: string;
    masuk: number;
    keluar: number;
    ref: string;
    isInitial?: boolean;
  }> = [];

  if (activeBarang) {
    // Initial Stock row
    ledger.push({
      id: 'INIT',
      tanggal: '-',
      jenis: 'Stok Awal Master',
      masuk: activeBarang.stokAwal,
      keluar: 0,
      ref: 'Initial Stock System',
      isInitial: true,
    });

    // Stock In
    appData.pembelian
      .filter((p) => p.kodeBarang === selectedKode)
      .forEach((p) => {
        ledger.push({
          id: p.id,
          tanggal: p.tanggal,
          jenis: 'Pembelian (+)',
          masuk: p.qty,
          keluar: 0,
          ref: `Supplier: ${p.supplier} ${p.keterangan ? ' - ' + p.keterangan : ''}`,
        });
      });

    // Stock Out
    appData.pengeluaran
      .filter((p) => p.kodeBarang === selectedKode)
      .forEach((p) => {
        ledger.push({
          id: p.id,
          tanggal: p.tanggal,
          jenis: 'Pengeluaran (-)',
          masuk: 0,
          keluar: p.qty,
          ref: p.keterangan || 'Pengeluaran Barang',
        });
      });

    // Sort chronologically
    ledger.sort((a, b) => {
      if (a.isInitial) return -1;
      if (b.isInitial) return 1;
      return new Date(a.tanggal).getTime() - new Date(b.tanggal).getTime();
    });
  }

  let runningBalance = 0;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Header & Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            08. Kartu Stok (Audit Mutasi Barang)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Laporan riwayat audit mutasi masuk, keluar, dan saldo running total per item
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            Pilih Material:
          </label>
          <select
            value={selectedKode}
            onChange={(e) => setSelectedKode(e.target.value)}
            className="flex h-9 rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs shadow-xs font-mono font-bold dark:border-zinc-800 dark:bg-zinc-950"
          >
            {calculatedBarang.map((b) => (
              <option key={b.kode} value={b.kode}>
                {b.kode} - {b.nama}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Item Info Summary Card */}
      {activeBarang && (
        <Card className="bg-zinc-900 text-zinc-50 dark:bg-zinc-950 border-zinc-800 p-5">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs">
            <div>
              <span className="text-zinc-400 block text-[11px] uppercase">Kode Item</span>
              <span className="font-mono font-bold text-sm text-zinc-100">
                {activeBarang.kode}
              </span>
            </div>
            <div>
              <span className="text-zinc-400 block text-[11px] uppercase">Nama Barang</span>
              <span className="font-semibold text-sm text-zinc-100">
                {activeBarang.nama}
              </span>
            </div>
            <div>
              <span className="text-zinc-400 block text-[11px] uppercase">Satuan / Kategori</span>
              <span className="font-medium text-zinc-200">
                {activeBarang.satuan} ({activeBarang.kategori})
              </span>
            </div>
            <div>
              <span className="text-zinc-400 block text-[11px] uppercase">Harga Beli / Jual</span>
              <span className="font-medium text-zinc-200">
                {formatRp(activeBarang.hargaBeli)} / {formatRp(activeBarang.hargaJual)}
              </span>
            </div>
            <div>
              <span className="text-zinc-400 block text-[11px] uppercase">Saldo Stok Saat Ini</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="font-extrabold text-base text-zinc-50">
                  {activeBarang.stokSaatIni} {activeBarang.satuan}
                </span>
                <Badge variant={activeBarang.status === 'Habis' ? 'destructive' : 'secondary'}>
                  {activeBarang.status}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Audit Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tanggal</TableHead>
              <TableHead>Jenis Mutasi</TableHead>
              <TableHead className="text-center text-emerald-600 dark:text-emerald-400 font-bold">Masuk (+)</TableHead>
              <TableHead className="text-center text-red-600 dark:text-red-400 font-bold">Keluar (-)</TableHead>
              <TableHead className="text-center font-extrabold text-zinc-900 dark:text-zinc-100">Saldo Running</TableHead>
              <TableHead>Keterangan / Ref ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ledger.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-zinc-500">
                  Belum ada mutasi stok untuk barang ini.
                </TableCell>
              </TableRow>
            ) : (
              ledger.map((item, idx) => {
                if (item.isInitial) {
                  runningBalance = item.masuk;
                } else {
                  runningBalance += item.masuk - item.keluar;
                }

                return (
                  <TableRow key={`${item.id}-${idx}`} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                    <TableCell className="font-mono text-zinc-600 dark:text-zinc-400">
                      {item.tanggal}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          item.isInitial
                            ? 'outline'
                            : item.masuk > 0
                            ? 'success'
                            : 'destructive'
                        }
                      >
                        {item.jenis}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                      {item.masuk > 0 ? `+${item.masuk}` : '-'}
                    </TableCell>
                    <TableCell className="text-center font-bold text-red-600 dark:text-red-400 font-mono">
                      {item.keluar > 0 ? `-${item.keluar}` : '-'}
                    </TableCell>
                    <TableCell className="text-center font-extrabold text-zinc-900 dark:text-zinc-50 bg-zinc-100/60 dark:bg-zinc-900 font-mono">
                      {runningBalance}
                    </TableCell>
                    <TableCell className="text-zinc-500 text-xs">{item.ref}</TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
