import React, { useState } from 'react';
import { Plus, Trash2, ArrowDownLeft, ShoppingBag } from 'lucide-react';
import { MasterBarang, MasterSupplier, PembelianItem } from '../../types';
import { formatRp, getTodayString } from '../../lib/utils';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Dialog } from '../ui/dialog';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '../ui/table';

interface PembelianViewProps {
  pembelianList: PembelianItem[];
  masterBarang: MasterBarang[];
  masterSupplier: MasterSupplier[];
  onSavePembelian: (item: PembelianItem) => void;
  onDeletePembelian: (id: string) => void;
  isOpenModal: boolean;
  onCloseModal: () => void;
  onOpenModal: () => void;
}

export function PembelianView({
  pembelianList,
  masterBarang,
  masterSupplier,
  onSavePembelian,
  onDeletePembelian,
  isOpenModal,
  onCloseModal,
  onOpenModal,
}: PembelianViewProps) {
  const [formData, setFormData] = useState<PembelianItem>({
    id: '',
    tanggal: getTodayString(),
    supplier: masterSupplier[0]?.kode || 'SUP-101',
    kodeBarang: masterBarang[0]?.kode || 'GLS-001',
    namaBarang: masterBarang[0]?.nama || '',
    satuan: masterBarang[0]?.satuan || 'Botol',
    qty: 1,
    harga: masterBarang[0]?.hargaBeli || 0,
    total: masterBarang[0]?.hargaBeli || 0,
    keterangan: '',
  });

  const handleOpenAdd = () => {
    const firstBarang = masterBarang[0];
    const newId = `PEM-${Math.floor(2000 + Math.random() * 8000)}`;
    setFormData({
      id: newId,
      tanggal: getTodayString(),
      supplier: masterSupplier[0]?.kode || '',
      kodeBarang: firstBarang?.kode || '',
      namaBarang: firstBarang?.nama || '',
      satuan: firstBarang?.satuan || 'Botol',
      qty: 1,
      harga: firstBarang?.hargaBeli || 0,
      total: (firstBarang?.hargaBeli || 0) * 1,
      keterangan: '',
    });
    onOpenModal();
  };

  const handleBarangChange = (kode: string) => {
    const barang = masterBarang.find((b) => b.kode === kode);
    if (barang) {
      setFormData((prev) => {
        const total = barang.hargaBeli * prev.qty;
        return {
          ...prev,
          kodeBarang: barang.kode,
          namaBarang: barang.nama,
          satuan: barang.satuan,
          harga: barang.hargaBeli,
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
    onSavePembelian(formData);
    onCloseModal();
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            04. Transaksi Pembelian (Stock In)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Pencatatan pasokan masuk dari supplier. Stok barang bertambah otomatis secara otomatis.
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="gap-1.5 shadow-xs">
          <Plus className="h-4 w-4" /> Transaksi Pembelian Baru
        </Button>
      </div>

      {/* Pembelian Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID Pembelian</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead>Kode Item</TableHead>
              <TableHead>Nama Barang / Chemical</TableHead>
              <TableHead className="text-center">Satuan</TableHead>
              <TableHead className="text-center text-emerald-600 dark:text-emerald-400 font-bold">Qty Masuk</TableHead>
              <TableHead className="text-right">Harga Beli</TableHead>
              <TableHead className="text-right font-bold">Total Pembelian</TableHead>
              <TableHead>Keterangan</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pembelianList.length === 0 ? (
              <TableRow>
                <TableCell colSpan={11} className="text-center py-8 text-zinc-500">
                  Belum ada riwayat transaksi pembelian.
                </TableCell>
              </TableRow>
            ) : (
              pembelianList.map((item) => (
                <TableRow key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                  <TableCell className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.id}
                  </TableCell>
                  <TableCell className="text-zinc-600 dark:text-zinc-400">{item.tanggal}</TableCell>
                  <TableCell className="font-medium text-zinc-700 dark:text-zinc-300">
                    {item.supplier}
                  </TableCell>
                  <TableCell className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                    {item.kodeBarang}
                  </TableCell>
                  <TableCell className="font-medium text-zinc-900 dark:text-zinc-100">
                    {item.namaBarang}
                  </TableCell>
                  <TableCell className="text-center text-zinc-500">{item.satuan}</TableCell>
                  <TableCell className="text-center font-bold text-emerald-600 dark:text-emerald-400">
                    +{item.qty}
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
                      onClick={() => onDeletePembelian(item.id)}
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

      {/* Add Pembelian Dialog */}
      <Dialog
        isOpen={isOpenModal}
        onClose={onCloseModal}
        title="Input Transaksi Pembelian (Stock In)"
        description="Pilih kode barang untuk auto-lookup nama, satuan, & harga"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                ID Transaksi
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
              Supplier Pemasok
            </label>
            <select
              value={formData.supplier}
              onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
              className="flex h-9 w-full rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs shadow-xs dark:border-zinc-800 dark:bg-zinc-950"
              required
            >
              {masterSupplier.map((s) => (
                <option key={s.kode} value={s.kode}>
                  {s.kode} - {s.nama}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Pilih Barang (Kode)
            </label>
            <select
              value={formData.kodeBarang}
              onChange={(e) => handleBarangChange(e.target.value)}
              className="flex h-9 w-full rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs shadow-xs font-mono font-bold dark:border-zinc-800 dark:bg-zinc-950"
              required
            >
              {masterBarang.map((b) => (
                <option key={b.kode} value={b.kode}>
                  {b.kode} - {b.nama}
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
                Satuan (Auto)
              </label>
              <Input value={formData.satuan} readOnly className="bg-zinc-100 dark:bg-zinc-900" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Qty Masuk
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
                Harga Beli (Rp)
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
              Catatan / Keterangan
            </label>
            <Input
              value={formData.keterangan || ''}
              onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
              placeholder="Contoh: Pasokan restok mingguan coating"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800">
            <Button type="button" variant="outline" onClick={onCloseModal}>
              Batal
            </Button>
            <Button type="submit">Simpan & Update Stok (+)</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
