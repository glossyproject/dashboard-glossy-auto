import React, { useState } from 'react';
import { Plus, Trash2, Truck, Phone, MapPin } from 'lucide-react';
import { MasterSupplier } from '../../types';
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

interface MasterSupplierViewProps {
  suppliers: MasterSupplier[];
  onSaveSupplier: (supplier: MasterSupplier) => void;
  onDeleteSupplier: (kode: string) => void;
}

export function MasterSupplierView({
  suppliers,
  onSaveSupplier,
  onDeleteSupplier,
}: MasterSupplierViewProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<MasterSupplier>({
    kode: '',
    nama: '',
    alamat: '',
    noHp: '',
  });

  const handleOpenAdd = () => {
    setFormData({
      kode: `SUP-10${suppliers.length + 1}`,
      nama: '',
      alamat: '',
      noHp: '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.kode || !formData.nama) return;
    onSaveSupplier(formData);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            03. Master Supplier & Vendor
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Daftar mitra distributor chemical, sparepart, dan perlengkapan GLOSSY AUTO
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="gap-1.5 shadow-xs">
          <Plus className="h-4 w-4" /> Tambah Supplier Baru
        </Button>
      </div>

      {/* Supplier Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kode Supplier</TableHead>
              <TableHead>Nama Perusahaan / Supplier</TableHead>
              <TableHead>Alamat Gudang / Kantor</TableHead>
              <TableHead>No HP / WhatsApp</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {suppliers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-zinc-500">
                  Belum ada data supplier terdaftar.
                </TableCell>
              </TableRow>
            ) : (
              suppliers.map((sup) => (
                <TableRow key={sup.kode} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                  <TableCell className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                    {sup.kode}
                  </TableCell>
                  <TableCell className="font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <Truck className="h-4 w-4 text-zinc-500 shrink-0" />
                    <span>{sup.nama}</span>
                  </TableCell>
                  <TableCell className="text-zinc-600 dark:text-zinc-400">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                      <span>{sup.alamat}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-zinc-700 dark:text-zinc-300">
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                      <span>{sup.noHp}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteSupplier(sup.kode)}
                      title="Hapus Supplier"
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

      {/* Add Supplier Modal */}
      <Dialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Tambah Supplier Baru"
        description="Masukkan informasi pemasok material / chemical GLOSSY AUTO"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Kode Supplier
            </label>
            <Input
              value={formData.kode}
              onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
              required
              placeholder="SUP-101"
            />
          </div>

          <div>
            <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Nama Perusahaan / Distributor
            </label>
            <Input
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              required
              placeholder="PT Glossy Chemical Indonesia"
            />
          </div>

          <div>
            <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Alamat Lengkap
            </label>
            <Input
              value={formData.alamat}
              onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
              required
              placeholder="Jl. Raya Industri Otomotif No. 88, Jakarta"
            />
          </div>

          <div>
            <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              No HP / WhatsApp
            </label>
            <Input
              value={formData.noHp}
              onChange={(e) => setFormData({ ...formData, noHp: e.target.value })}
              required
              placeholder="0812-3456-7890"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Supplier</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
