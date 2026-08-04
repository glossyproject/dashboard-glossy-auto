import React, { useState } from 'react';
import { Plus, Trash2, Receipt } from 'lucide-react';
import { OperasionalItem } from '../../types';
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

interface OperasionalViewProps {
  operasionalList: OperasionalItem[];
  onSaveOperasional: (item: OperasionalItem) => void;
  onDeleteOperasional: (id: string) => void;
  isOpenModal: boolean;
  onCloseModal: () => void;
  onOpenModal: () => void;
}

export function OperasionalView({
  operasionalList,
  onSaveOperasional,
  onDeleteOperasional,
  isOpenModal,
  onCloseModal,
  onOpenModal,
}: OperasionalViewProps) {
  const [formData, setFormData] = useState<OperasionalItem>({
    id: '',
    tanggal: getTodayString(),
    kategori: 'Gaji Karyawan/Detailer',
    nominal: 0,
    keterangan: '',
  });

  const handleOpenAdd = () => {
    const newId = `OPS-${Math.floor(4000 + Math.random() * 6000)}`;
    setFormData({
      id: newId,
      tanggal: getTodayString(),
      kategori: 'Gaji Karyawan/Detailer',
      nominal: 500000,
      keterangan: '',
    });
    onOpenModal();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || formData.nominal <= 0) return;
    onSaveOperasional(formData);
    onCloseModal();
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            06. Biaya Operasional Bengkel
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Pencatatan beban operasional non-stok (Gaji Detailer, PLN lighting, PDAM wash bay, sewa, dsb)
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="gap-1.5 shadow-xs">
          <Plus className="h-4 w-4" /> Catat Biaya Operasional
        </Button>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID Ops</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Kategori Biaya</TableHead>
              <TableHead className="text-right font-bold">Nominal (Rp)</TableHead>
              <TableHead>Keterangan / Rincian</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {operasionalList.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-zinc-500">
                  Belum ada pencatatan operasional.
                </TableCell>
              </TableRow>
            ) : (
              operasionalList.map((item) => (
                <TableRow key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                  <TableCell className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.id}
                  </TableCell>
                  <TableCell className="text-zinc-600 dark:text-zinc-400">{item.tanggal}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.kategori}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-bold text-zinc-900 dark:text-zinc-100">
                    {formatRp(item.nominal)}
                  </TableCell>
                  <TableCell className="text-zinc-500 text-xs">{item.keterangan || '-'}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteOperasional(item.id)}
                      title="Hapus Biaya"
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

      {/* Add Modal */}
      <Dialog
        isOpen={isOpenModal}
        onClose={onCloseModal}
        title="Catat Biaya Operasional"
        description="Masukkan informasi pengeluaran kas operasional bengkel"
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
                Tanggal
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
              Kategori Operasional
            </label>
            <select
              value={formData.kategori}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  kategori: e.target.value as OperasionalItem['kategori'],
                })
              }
              className="flex h-9 w-full rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs shadow-xs dark:border-zinc-800 dark:bg-zinc-950"
              required
            >
              <option value="Gaji Karyawan/Detailer">Gaji Karyawan / Detailer</option>
              <option value="Listrik / PLN">Listrik / PLN Lighting</option>
              <option value="Air / PDAM">Air / PDAM High Pressure</option>
              <option value="BBM & Transportasi">BBM & Transportasi Towing</option>
              <option value="Sewa Tempat & Maintenance">Sewa Tempat & Maintenance Studio</option>
              <option value="Perlengkapan & Tools">Perlengkapan & Polishing Tools</option>
              <option value="Pemasaran & Ads">Pemasaran, Instagram & Ads</option>
              <option value="Lain-lain">Lain-lain</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Nominal Pengeluaran (Rp)
            </label>
            <Input
              type="number"
              min="0"
              value={formData.nominal}
              onChange={(e) => setFormData({ ...formData, nominal: Number(e.target.value) })}
              required
            />
          </div>

          <div>
            <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Keterangan / Rincian
            </label>
            <Input
              value={formData.keterangan || ''}
              onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
              placeholder="Contoh: Pembayaran listrik studio & kompresor angin bulan ini"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800">
            <Button type="button" variant="outline" onClick={onCloseModal}>
              Batal
            </Button>
            <Button type="submit">Simpan Operasional</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
