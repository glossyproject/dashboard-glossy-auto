import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Box, Info } from 'lucide-react';
import { MasterBarang, CalculatedBarang } from '../../types';
import { formatRp } from '../../lib/utils';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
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

interface MasterBarangViewProps {
  calculatedBarang: CalculatedBarang[];
  onSaveBarang: (barang: MasterBarang, isEdit: boolean) => void;
  onDeleteBarang: (kode: string) => void;
}

export function MasterBarangView({
  calculatedBarang,
  onSaveBarang,
  onDeleteBarang,
}: MasterBarangViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingKode, setEditingKode] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<MasterBarang>({
    kode: '',
    nama: '',
    kategori: 'Coating & Protection',
    satuan: 'Botol',
    hargaBeli: 0,
    hargaJual: 0,
    stokAwal: 0,
    minStok: 2,
  });

  const filteredBarang = calculatedBarang.filter(
    (b) =>
      b.kode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.kategori.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingKode(null);
    setFormData({
      kode: `GLS-00${calculatedBarang.length + 1}`,
      nama: '',
      kategori: 'Coating & Protection',
      satuan: 'Botol',
      hargaBeli: 0,
      hargaJual: 0,
      stokAwal: 10,
      minStok: 3,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: MasterBarang) => {
    setEditingKode(item.kode);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.kode || !formData.nama) return;
    onSaveBarang(formData, editingKode !== null);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            02. Master Barang & Chemical
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Database pusat material detailing & restorasi. Stok otomatis terkalkulasi secara real-time.
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="gap-1.5 shadow-xs">
          <Plus className="h-4 w-4" /> Tambah Barang Baru
        </Button>
      </div>

      {/* Filter and Formula Bar */}
      <Card className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
          <Input
            type="text"
            placeholder="Cari kode, nama, atau kategori..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-500 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800">
          <Info className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
          <span>
            Rumus: <strong className="text-zinc-800 dark:text-zinc-200">Stok Saat Ini = Stok Awal + Total Masuk - Total Keluar</strong>
          </span>
        </div>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kode</TableHead>
              <TableHead>Nama Barang / Chemical</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead className="text-center">Satuan</TableHead>
              <TableHead className="text-right">Harga Beli</TableHead>
              <TableHead className="text-right">Harga Jual / WO</TableHead>
              <TableHead className="text-center">Stok Awal</TableHead>
              <TableHead className="text-center text-emerald-600 dark:text-emerald-400">Total Masuk</TableHead>
              <TableHead className="text-center text-red-600 dark:text-red-400">Total Keluar</TableHead>
              <TableHead className="text-center font-bold text-zinc-900 dark:text-zinc-100">Stok Saat Ini</TableHead>
              <TableHead className="text-center">Min Stok</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBarang.length === 0 ? (
              <TableRow>
                <TableCell colSpan={13} className="text-center py-8 text-zinc-500">
                  Tidak ada data barang yang ditemukan.
                </TableCell>
              </TableRow>
            ) : (
              filteredBarang.map((item) => (
                <TableRow key={item.kode} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                  <TableCell className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                    {item.kode}
                  </TableCell>
                  <TableCell className="font-medium text-zinc-900 dark:text-zinc-100">
                    {item.nama}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.kategori}</Badge>
                  </TableCell>
                  <TableCell className="text-center text-zinc-600 dark:text-zinc-400">
                    {item.satuan}
                  </TableCell>
                  <TableCell className="text-right">{formatRp(item.hargaBeli)}</TableCell>
                  <TableCell className="text-right">{formatRp(item.hargaJual)}</TableCell>
                  <TableCell className="text-center text-zinc-500">{item.stokAwal}</TableCell>
                  <TableCell className="text-center font-semibold text-emerald-600 dark:text-emerald-400">
                    +{item.totalMasuk}
                  </TableCell>
                  <TableCell className="text-center font-semibold text-red-600 dark:text-red-400">
                    -{item.totalKeluar}
                  </TableCell>
                  <TableCell className="text-center font-bold text-zinc-900 dark:text-zinc-50 bg-zinc-100/60 dark:bg-zinc-900">
                    {item.stokSaatIni}
                  </TableCell>
                  <TableCell className="text-center text-zinc-500">{item.minStok}</TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant={
                        item.status === 'Habis'
                          ? 'destructive'
                          : item.status === 'Hampir Habis'
                          ? 'warning'
                          : 'success'
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleOpenEdit(item)}
                      title="Edit Barang"
                    >
                      <Edit2 className="h-3.5 w-3.5 text-zinc-600 dark:text-zinc-400" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteBarang(item.kode)}
                      title="Hapus Barang"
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

      {/* Add/Edit Modal Dialog */}
      <Dialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingKode ? 'Edit Barang' : 'Tambah Barang Baru'}
        description="Isi rincian barang / chemical inventaris GLOSSY AUTO"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Kode Barang
              </label>
              <Input
                value={formData.kode}
                onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
                readOnly={editingKode !== null}
                required
                placeholder="GLS-001"
              />
            </div>
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Nama Barang / Chemical
              </label>
              <Input
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                required
                placeholder="Ceramic Coating 9H 50ml"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Kategori
              </label>
              <Input
                value={formData.kategori}
                onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                required
                placeholder="Coating / PPF / Polishing / Interior"
              />
            </div>
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Satuan
              </label>
              <Input
                value={formData.satuan}
                onChange={(e) => setFormData({ ...formData, satuan: e.target.value })}
                required
                placeholder="Botol / Roll / Set / Pack / Kaleng"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Harga Beli (Rp)
              </label>
              <Input
                type="number"
                min="0"
                value={formData.hargaBeli}
                onChange={(e) => setFormData({ ...formData, hargaBeli: Number(e.target.value) })}
                required
              />
            </div>
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Harga Jual / Tarip WO (Rp)
              </label>
              <Input
                type="number"
                min="0"
                value={formData.hargaJual}
                onChange={(e) => setFormData({ ...formData, hargaJual: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Stok Awal
              </label>
              <Input
                type="number"
                min="0"
                value={formData.stokAwal}
                onChange={(e) => setFormData({ ...formData, stokAwal: Number(e.target.value) })}
                required
              />
            </div>
            <div>
              <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Minimum Stok Alert
              </label>
              <Input
                type="number"
                min="0"
                value={formData.minStok}
                onChange={(e) => setFormData({ ...formData, minStok: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Data</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
