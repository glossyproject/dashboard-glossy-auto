export interface BarangItem {
  kode: string;
  nama: string;
  kategori: string;
  satuan: string;
  hargaBeli: number;
  hargaJual: number;
  stokAwal: number;
  minStok: number;
}

export type MasterBarang = BarangItem;

export interface CalculatedBarang extends BarangItem {
  totalMasuk: number;
  totalKeluar: number;
  stokSaatIni: number;
  status: string;
  nilaiPersediaan: number;
}

export interface SupplierItem {
  kode: string;
  nama: string;
  alamat: string;
  noHp: string;
  spesialisasi: string;
}

export type MasterSupplier = SupplierItem;

export interface WorkOrder {
  noSPK: string;
  tanggal: string;
  noPolisi: string;
  tipeMobil: string;
  namaPelanggan: string;
  layanan: string;
  status: 'Antrian' | 'Prep & Wash' | 'Paint Correction' | 'Coating & Finishing' | 'Quality Control' | 'Selesai';
  estimasiSelesai: string;
  totalBiaya: number;
  catatan: string;
}

export interface PembelianItem {
  id: string;
  tanggal: string;
  supplierKode: string;
  supplier?: string;
  kodeBarang: string;
  namaBarang: string;
  satuan: string;
  qty: number;
  harga: number;
  total: number;
  keterangan: string;
}

export interface PengeluaranItem {
  id: string;
  tanggal: string;
  kodeBarang: string;
  namaBarang: string;
  qty: number;
  harga: number;
  total: number;
  keterangan: string;
}

export interface OperasionalItem {
  id: string;
  tanggal: string;
  kategori: string;
  nominal: number;
  keterangan: string;
}

export interface AppData {
  masterBarang: BarangItem[];
  masterSupplier: SupplierItem[];
  workOrders: WorkOrder[];
  pembelian: PembelianItem[];
  pengeluaran: PengeluaranItem[];
  operasional: OperasionalItem[];
}

export const INITIAL_DATA: AppData = {
  masterBarang: [
    { kode: 'CHM-001', nama: 'Gtechniq Crystal Serum Ultra 50ml', kategori: 'Coating & Protection', satuan: 'Botol', hargaBeli: 1850000, hargaJual: 3500000, stokAwal: 8, minStok: 3 },
    { kode: 'CHM-002', nama: 'Menzerna Heavy Cut Compound 400 1L', kategori: 'Polishing & Compound', satuan: 'Botol', hargaBeli: 480000, hargaJual: 650000, stokAwal: 12, minStok: 4 },
    { kode: 'CHM-003', nama: 'Koch Chemie Leather Star 1L', kategori: 'Detailing Chemicals', satuan: 'Botol', hargaBeli: 320000, hargaJual: 450000, stokAwal: 15, minStok: 5 },
    { kode: 'CHM-004', nama: 'Sonax Wheel Cleaner Full Effect 5L', kategori: 'Detailing Chemicals', satuan: 'Jerigen', hargaBeli: 850000, hargaJual: 1100000, stokAwal: 4, minStok: 2 },
    { kode: 'RST-001', nama: 'Automotive Clear Coat High Gloss 5L', kategori: 'Restoration Materials', satuan: 'Set', hargaBeli: 1200000, hargaJual: 1650000, stokAwal: 6, minStok: 2 },
    { kode: 'RST-002', nama: 'Microfiber Buffing Towel 40x40 (Pack 10)', kategori: 'Consumables', satuan: 'Pack', hargaBeli: 120000, hargaJual: 180000, stokAwal: 25, minStok: 8 },
    { kode: 'SRV-001', nama: 'Paket Full Nano Ceramic Coating 9H (3 Layer)', kategori: 'Layanan Detailing', satuan: 'Paket', hargaBeli: 1500000, hargaJual: 5500000, stokAwal: 999, minStok: 0 },
    { kode: 'SRV-002', nama: 'Restorasi Cat & Multi-Stage Paint Correction', kategori: 'Layanan Restorasi', satuan: 'Unit', hargaBeli: 1000000, hargaJual: 4000000, stokAwal: 999, minStok: 0 }
  ],
  masterSupplier: [
    { kode: 'SUP-001', nama: 'PT Gtechniq Indonesia Utama', alamat: 'Kawasan Industri Selatan No. 18, Jakarta', noHp: '081122334455', spesialisasi: 'Nanotechnology Coatings' },
    { kode: 'SUP-002', nama: 'CV Auto Chemical Suplier', alamat: 'Jl. Raya Otomotif B4/12, Surabaya', noHp: '081987654321', spesialisasi: 'Polishing Compounds & Detailing Supplies' },
    { kode: 'SUP-003', nama: 'PT Restorasi Klassik Paint', alamat: 'Jl. Industri Cat & Bodywork No. 8', noHp: '081234567890', spesialisasi: 'Clear Coat & Restorasi Bodi' }
  ],
  workOrders: [
    { noSPK: 'SPK-2026-001', tanggal: '2026-08-01', noPolisi: 'B 911 GSY', tipeMobil: 'Porsche 911 Carrera 4S', namaPelanggan: 'Bpk. Hendra S.', layanan: 'Paket Full Nano Ceramic Coating 9H + Paint Correction', status: 'Coating & Finishing', estimasiSelesai: '2026-08-05', totalBiaya: 8500000, catatan: 'Fokus pengerjaan swirl mark kap mesin dan coating velg.' },
    { noSPK: 'SPK-2026-002', tanggal: '2026-08-02', noPolisi: 'D 1888 GLA', tipeMobil: 'Mercedes-Benz E300 AMG', namaPelanggan: 'Ibu Clarissa', layanan: 'Interior Deep Clean & Leather Restoration', status: 'Prep & Wash', estimasiSelesai: '2026-08-04', totalBiaya: 3200000, catatan: 'Pembersihan jok kulit & re-dye bagian driver seat.' },
    { noSPK: 'SPK-2026-003', tanggal: '2026-08-03', noPolisi: 'B 1930 E30', tipeMobil: 'BMW E30 M3 Classic Restoration', namaPelanggan: 'Bpk. Rayhan', layanan: 'Full Body Paint Restoration & Clear Coat Gloss', status: 'Paint Correction', estimasiSelesai: '2026-08-10', totalBiaya: 18500000, catatan: 'Restorasi cat merah original BMW + wet sanding 3000 grit.' }
  ],
  pembelian: [
    { id: 'PEM-1001', tanggal: '2026-08-01', supplierKode: 'SUP-001', supplier: 'SUP-001', kodeBarang: 'CHM-001', namaBarang: 'Gtechniq Crystal Serum Ultra 50ml', satuan: 'Botol', qty: 5, harga: 1850000, total: 9250000, keterangan: 'Restok bulanan cairan coating' },
    { id: 'PEM-1002', tanggal: '2026-08-02', supplierKode: 'SUP-002', supplier: 'SUP-002', kodeBarang: 'CHM-002', namaBarang: 'Menzerna Heavy Cut Compound 400 1L', satuan: 'Botol', qty: 4, harga: 480000, total: 1920000, keterangan: 'Restok obat kompon paint correction' }
  ],
  pengeluaran: [
    { id: 'OUT-1001', tanggal: '2026-08-02', kodeBarang: 'CHM-001', namaBarang: 'Gtechniq Crystal Serum Ultra 50ml', qty: 1, harga: 3500000, total: 3500000, keterangan: 'Dipakai untuk SPK-2026-001 (Porsche 911)' },
    { id: 'OUT-1002', tanggal: '2026-08-03', kodeBarang: 'CHM-003', namaBarang: 'Koch Chemie Leather Star 1L', qty: 1, harga: 450000, total: 450000, keterangan: 'Dipakai untuk SPK-2026-002 (Mercy E300)' }
  ],
  operasional: [
    { id: 'OPS-1001', tanggal: '2026-08-01', kategori: 'Listrik & Water Jet', nominal: 1850000, keterangan: 'Listrik & pompa air workshop bulan Juli' },
    { id: 'OPS-1002', tanggal: '2026-08-02', kategori: 'Gaji Detailer & Mechanic', nominal: 12500000, keterangan: 'Gaji tim teknisi detailing & restorasi' },
    { id: 'OPS-1003', tanggal: '2026-08-03', kategori: 'Maintenance Machine', nominal: 650000, keterangan: 'Servis mesin rotary polisher Rupes' }
  ]
};
