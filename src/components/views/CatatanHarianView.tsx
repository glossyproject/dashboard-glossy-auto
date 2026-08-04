import React, { useState } from 'react';
import { Calendar, Filter, RotateCcw } from 'lucide-react';
import { AppData } from '../../types';
import { formatRp } from '../../lib/utils';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '../ui/table';

interface CatatanHarianViewProps {
  appData: AppData;
}

export function CatatanHarianView({ appData }: CatatanHarianViewProps) {
  const [filterDate, setFilterDate] = useState<string>('');

  // Combine into unified journal timeline
  let timeline: Array<{
    id: string;
    tanggal: string;
    jenis: 'Pembelian (Stock In)' | 'Pengeluaran (Stock Out)' | 'Operasional';
    keterangan: string;
    qty: string;
    nominal: number;
    isPositive: boolean;
  }> = [];

  appData.pembelian.forEach((p) => {
    timeline.push({
      id: p.id,
      tanggal: p.tanggal,
      jenis: 'Pembelian (Stock In)',
      keterangan: `Restok ${p.namaBarang} (${p.supplier}) ${p.keterangan ? ' - ' + p.keterangan : ''}`,
      qty: `+${p.qty} ${p.satuan}`,
      nominal: p.total,
      isPositive: false, // Cash outflow
    });
  });

  appData.pengeluaran.forEach((p) => {
    timeline.push({
      id: p.id,
      tanggal: p.tanggal,
      jenis: 'Pengeluaran (Stock Out)',
      keterangan: `Pengeluaran ${p.namaBarang} ${p.keterangan ? ' - ' + p.keterangan : ''}`,
      qty: `-${p.qty}`,
      nominal: p.total,
      isPositive: true, // Revenue inflow
    });
  });

  appData.operasional.forEach((o) => {
    timeline.push({
      id: o.id,
      tanggal: o.tanggal,
      jenis: 'Operasional',
      keterangan: `[${o.kategori}] ${o.keterangan || 'Pengeluaran operasional'}`,
      qty: '-',
      nominal: o.nominal,
      isPositive: false, // Expense outflow
    });
  });

  // Sort descending by date
  timeline.sort(
    (a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
  );

  if (filterDate) {
    timeline = timeline.filter((t) => t.tanggal === filterDate);
  }

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            07. Catatan Harian (Journal Transaksi)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Jurnal gabungan terpadu seluruh aktivitas masuk/keluar stok dan pengeluaran kas
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="w-auto"
          />
          {filterDate && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFilterDate('')}
              className="gap-1"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Filter
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tanggal</TableHead>
              <TableHead>Ref ID</TableHead>
              <TableHead>Jenis Transaksi</TableHead>
              <TableHead>Keterangan & Rincian</TableHead>
              <TableHead className="text-center">Perubahan Qty</TableHead>
              <TableHead className="text-right font-bold">Arus Kas / Nilai (Rp)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {timeline.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-zinc-500">
                  Tidak ada catatan transaksi pada filter tanggal ini.
                </TableCell>
              </TableRow>
            ) : (
              timeline.map((item, idx) => (
                <TableRow key={`${item.id}-${idx}`} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                  <TableCell className="font-mono text-zinc-600 dark:text-zinc-400">
                    {item.tanggal}
                  </TableCell>
                  <TableCell className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.id}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.jenis === 'Pengeluaran (Stock Out)'
                          ? 'success'
                          : item.jenis === 'Pembelian (Stock In)'
                          ? 'secondary'
                          : 'outline'
                      }
                    >
                      {item.jenis}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-zinc-800 dark:text-zinc-200">
                    {item.keterangan}
                  </TableCell>
                  <TableCell className="text-center font-bold font-mono">
                    {item.qty}
                  </TableCell>
                  <TableCell
                    className={`text-right font-bold font-mono ${
                      item.isPositive
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {item.isPositive ? `+ ${formatRp(item.nominal)}` : `- ${formatRp(item.nominal)}`}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
