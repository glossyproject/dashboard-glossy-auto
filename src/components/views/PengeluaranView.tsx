import React, { useState } from 'react';
import { Plus, Trash2, ArrowUpRight, Wrench } from 'lucide-react';
import { CalculatedBarang, PengeluaranItem } from '../../types';
import { formatRp, getTodayString } from '../../lib/utils';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog } from '../ui/dialog';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '../ui/table';

interface PengeluaranViewProps {
  pengeluaranList: PengeluaranItem[];
  calculatedBarang: CalculatedBarang[];
  onSavePengeluaran: (item: PengeluaranItem) => void;
  onDeletePengeluaran: (id: string) => void;
  isOpenModal: boolean;
  onCloseModal: () => void;
  onOpenModal: () => void;
  onShowToast: (msg: string, isError?: boolean) => void;
}

export function PengeluaranView({
  pengeluaranList,
  calculatedBarang,
  onSavePengeluaran,
  onDeletePengeluaran,
  isOpenModal,
  onCloseModal,
  onOpenModal,
  onShowToast,
}: PengeluaranViewProps) {
  const [formData, setFormData] = useState<PengeluaranItem>({
    id: '',
    tanggal: getTodayString(),
    kodeBarang: calculatedBarang[0]?.kode || 'GLS-001',
    namaBarang: calculatedBarang[0]?.nama || '',
    qty: 1,
    harga: calculatedBarang[0]?.hargaJual || 0,
    total: calculatedBarang[0]?.hargaJual || 0,
    keterangan: '',
  });

  const selectedItemStats = calculatedBarang.find(
    (b) => b.kode === formData.kodeBarang
  );

  const handleOpenAdd = () => {
    const firstBarang = calculatedBarang[0];
    const newId = `WO-${Math.floor(3000 + Math.random() * 7000)}`;
    setFormData({
      id: newId,
      tanggal: getTodayString(),
      kodeBarang: firstBarang?.kode || '',
      namaBarang: firstBarang?.nama || '',
      qty: 1,
      harga: firstBarang?.hargaJual || 0,
      total: (firstBarang?.hargaJual || 0) * 1,
      keterangan: '',
    });
    onOpenModal();
  };

  const handleBarangChange = (kode: string) => {
    const barang = calculatedBarang.find((b) => b.kode === kode);
    if (barang) {
      setFormData((prev) => {
        const total = barang.hargaJual * prev.qty;
        return {
          ...prev,
          kodeBarang: barang.kode,
          namaBarang: barang.nama,
          harga: barang.hargaJual,
          total,
        };
      });
    }
  };

  const handleQtyPriceChange = (qty: number, harga: number) => {
    setFormData((prev) => ({
      ...prev,
      qty,
      harga,
      total: qty * harga,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.kodeBarang || formData.qty <= 0) return;

    // Validate Stock Limit
    if (selectedItemStats && selectedItemStats.stokSaatIni < formData.qty) {
      onShowToast(
        `Stok tidak mencukupi! Sisa stok saat ini: ${selectedItemStats.stokSaatIni} ${selectedItemStats.satuan}`,
        true
      );
      return;
    }

    onSavePengeluaran(formData);
    onCloseModal();
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            05. Transaksi Pengeluaran Barang (Stock Out)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Pengeluaran material chemical & sparepart dari gudang untuk pengerjaan unit konsumen.
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="gap-1.5 shadow-xs">
          <Plus className="h-4 w-4" /> Transaksi Pengeluaran Baru
        </Button>
      </div>

      {/* Pengeluaran Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID Pengeluaran</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Kode Item</TableHead>
              <TableHead>Nama Barang / Chemical</TableHead>
              <TableHead className="text-center text-red-600 dark:text-red-400 font-bold">Qty Keluar</TableHead>
              <TableHead className="text-right">Harga / Tarif</TableHead>
              <TableHead className="text-right font-bold">Total Nilai</TableHead>
              <TableHead>Keterangan / Ref Pengerjaan</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pengeluaranList.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-zinc-500">
                  Belum ada riwayat transaksi pengeluaran barang.
                </TableCell>
              </TableRow>
            ) : (
              pengeluaranList.map((item) => (
                <TableRow key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                  <TableCell className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.id}
                  </TableCell>
                  <TableCell className="text-zinc-600 dark:text-zinc-400">{item.tanggal}</TableCell>
                  <TableCell className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                    {item.kodeBarang}
                  </TableCell>
                  <TableCell className="font-medium text-zinc-900 dark:text-zinc-100">
                    {item.namaBarang}
                  </TableCell>
                  <TableCell className="text-center font-bold text-red-600 dark:text-red-400">
                    -{item.qty}
                  </TableCell>
                  <TableCell className="text-right">{formatRp(item.harga)}</TableCell>
                  <TableCell className="text-right font-bold text-zinc-900 dark:text-zinc-100">
                    {formatRp(item.total)}
                  </TableCell>
                  <TableCell className="text-zinc-500 text-xs">{item.keterangan || '-'}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeletePengeluaran(item.id)}
                      title="Hapus Transaksi"
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Add Pengeluaran Dialog */}
      <Dialog
        isOpen={isOpenModal}
        onClose={onCloseModal}
        title="Input Transaksi Pengeluaran Barang (Stock Out)"
        description="Pengeluaran material dari gudang untuk pengerjaan unit konsumen"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                ID Pengeluaran
              </label>
              <Input value={formData.id} readOnly className="font-mono bg-zinc-100 dark:bg-zinc-900" />
            </div>
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Tanggal Transaksi
              </label>
              <Input
                type="date"
                value={formData.tanggal}
                onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Pilih Barang / Chemical (Kode)
            </label>
            <select
              value={formData.kodeBarang}
              onChange={(e) => handleBarangChange(e.target.value)}
              className="flex h-9 w-full rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs shadow-xs font-mono font-bold dark:border-zinc-800 dark:bg-zinc-950"
              required
            >
              {calculatedBarang.map((b) => (
                <option key={b.kode} value={b.kode}>
                  {b.kode} - {b.nama} (Stok: {b.stokSaatIni} {b.satuan})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Nama Barang (Auto)
              </label>
              <Input value={formData.namaBarang} readOnly className="bg-zinc-100 dark:bg-zinc-900" />
            </div>
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Sisa Stok Tersedia
              </label>
              <div className="flex items-center justify-between h-9 px-3 rounded-lg border border-zinc-200 bg-zinc-100 dark:bg-zinc-900 font-bold text-zinc-900 dark:text-zinc-100">
                <span>{selectedItemStats?.stokSaatIni || 0} {selectedItemStats?.satuan}</span>
                <Badge variant={selectedItemStats && selectedItemStats.stokSaatIni > 0 ? "outline" : "destructive"}>
                  {selectedItemStats?.status || 'Aman'}
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Qty Keluar
              </label>
              <Input
                type="number"
                min="1"
                value={formData.qty}
                onChange={(e) => handleQtyPriceChange(Number(e.target.value), formData.harga)}
                required
              />
            </div>
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Harga / Tarif (Rp)
              </label>
              <Input
                type="number"
                min="0"
                value={formData.harga}
                onChange={(e) => handleQtyPriceChange(formData.qty, Number(e.target.value))}
                required
              />
            </div>
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Total (Auto)
              </label>
              <Input
                value={formatRp(formData.total)}
                readOnly
                className="font-bold bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Keterangan / Ref Pengerjaan Unit
            </label>
            <Input
              value={formData.keterangan || ''}
              onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
              placeholder="Contoh: Pengeluaran chemical coating Alphard B 1234 ABC"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800">
            <Button type="button" variant="outline" onClick={onCloseModal}>
              Batal
            </Button>
            <Button type="submit">Simpan & Update Stok (-)</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
