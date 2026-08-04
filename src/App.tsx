import React, { useState, useEffect, useMemo } from 'react';
import { AppData, MasterBarang, MasterSupplier, PembelianItem, PengeluaranItem, OperasionalItem, CalculatedBarang } from './types';
import { sampleData } from './data/initialData';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardView } from './components/views/DashboardView';
import { MasterBarangView } from './components/views/MasterBarangView';
import { MasterSupplierView } from './components/views/MasterSupplierView';
import { PembelianView } from './components/views/PembelianView';
import { PengeluaranView } from './components/views/PengeluaranView';
import { OperasionalView } from './components/views/OperasionalView';
import { CatatanHarianView } from './components/views/CatatanHarianView';
import { KartuStokView } from './components/views/KartuStokView';
import { LaporanBulananView } from './components/views/LaporanBulananView';
import { SettingView } from './components/views/SettingView';
import { Toast, ToastNotification } from './components/ui/toast';

const STORAGE_KEY = 'ERP_GLOSSY_AUTO_DATA_V2';

export default function App() {
  const [appData, setAppData] = useState<AppData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load local storage data', e);
    }
    return sampleData;
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isOpenMobile, setIsOpenMobile] = useState<boolean>(false);

  // Modal Dialog states
  const [isOpenPembelianModal, setIsOpenPembelianModal] = useState<boolean>(false);
  const [isOpenPengeluaranModal, setIsOpenPengeluaranModal] = useState<boolean>(false);
  const [isOpenOperasionalModal, setIsOpenOperasionalModal] = useState<boolean>(false);

  // Toast notification
  const [toast, setToast] = useState<ToastNotification | null>(null);

  const showToast = (message: string, isError = false) => {
    setToast({
      id: Date.now().toString(),
      message,
      type: isError ? 'error' : 'success',
    });
  };

  // Sync to LocalStorage
  const updateData = (newData: AppData, toastMessage?: string) => {
    setAppData(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    if (toastMessage) {
      showToast(toastMessage);
    }
  };

  const handleResetDemoData = () => {
    updateData(sampleData, 'Data berhasil di-reset ke data sampel GLOSSY AUTO!');
  };

  // Auto calculate inventory metrics for every item
  const calculatedBarang: CalculatedBarang[] = useMemo(() => {
    return appData.masterBarang.map((item) => {
      const totalMasuk = appData.pembelian
        .filter((p) => p.kodeBarang === item.kode)
        .reduce((sum, p) => sum + Number(p.qty || 0), 0);

      const totalKeluar = appData.pengeluaran
        .filter((p) => p.kodeBarang === item.kode)
        .reduce((sum, p) => sum + Number(p.qty || 0), 0);

      const stokSaatIni = Number(item.stokAwal || 0) + totalMasuk - totalKeluar;

      let status: CalculatedBarang['status'] = 'Aman';
      if (stokSaatIni <= 0) {
        status = 'Habis';
      } else if (stokSaatIni <= Number(item.minStok || 0)) {
        status = 'Hampir Habis';
      }

      const nilaiPersediaan = stokSaatIni * Number(item.hargaBeli || 0);

      return {
        ...item,
        totalMasuk,
        totalKeluar,
        stokSaatIni,
        status,
        nilaiPersediaan,
      };
    });
  }, [appData]);

  // Master Barang Handlers
  const handleSaveBarang = (barang: MasterBarang, isEdit: boolean) => {
    if (isEdit) {
      const nextList = appData.masterBarang.map((b) =>
        b.kode === barang.kode ? barang : b
      );
      updateData(
        { ...appData, masterBarang: nextList },
        `Data barang ${barang.kode} berhasil diperbarui!`
      );
    } else {
      if (appData.masterBarang.some((b) => b.kode === barang.kode)) {
        showToast(`Kode barang ${barang.kode} sudah terdaftar!`, true);
        return;
      }
      updateData(
        { ...appData, masterBarang: [...appData.masterBarang, barang] },
        `Barang baru ${barang.kode} berhasil ditambahkan!`
      );
    }
  };

  const handleDeleteBarang = (kode: string) => {
    const nextList = appData.masterBarang.filter((b) => b.kode !== kode);
    updateData({ ...appData, masterBarang: nextList }, `Barang ${kode} berhasil dihapus.`);
  };

  // Master Supplier Handlers
  const handleSaveSupplier = (supplier: MasterSupplier) => {
    if (appData.masterSupplier.some((s) => s.kode === supplier.kode)) {
      showToast(`Kode supplier ${supplier.kode} sudah ada!`, true);
      return;
    }
    updateData(
      { ...appData, masterSupplier: [...appData.masterSupplier, supplier] },
      `Supplier ${supplier.nama} berhasil disimpan!`
    );
  };

  const handleDeleteSupplier = (kode: string) => {
    const nextList = appData.masterSupplier.filter((s) => s.kode !== kode);
    updateData({ ...appData, masterSupplier: nextList }, `Supplier ${kode} berhasil dihapus.`);
  };

  // Pembelian Handlers
  const handleSavePembelian = (item: PembelianItem) => {
    updateData(
      { ...appData, pembelian: [item, ...appData.pembelian] },
      `Transaksi pembelian ${item.id} tersimpan! Stok bertambah.`
    );
  };

  const handleDeletePembelian = (id: string) => {
    const nextList = appData.pembelian.filter((p) => p.id !== id);
    updateData({ ...appData, pembelian: nextList }, `Transaksi pembelian ${id} dihapus.`);
  };

  // Pengeluaran Handlers
  const handleSavePengeluaran = (item: PengeluaranItem) => {
    updateData(
      { ...appData, pengeluaran: [item, ...appData.pengeluaran] },
      `Work order ${item.id} tersimpan! Stok berkurang.`
    );
  };

  const handleDeletePengeluaran = (id: string) => {
    const nextList = appData.pengeluaran.filter((p) => p.id !== id);
    updateData({ ...appData, pengeluaran: nextList }, `Work order ${id} dihapus.`);
  };

  // Operasional Handlers
  const handleSaveOperasional = (item: OperasionalItem) => {
    updateData(
      { ...appData, operasional: [item, ...appData.operasional] },
      `Biaya operasional ${item.id} berhasil dicatat!`
    );
  };

  const handleDeleteOperasional = (id: string) => {
    const nextList = appData.operasional.filter((o) => o.id !== id);
    updateData({ ...appData, operasional: nextList }, `Pencatatan operasional ${id} dihapus.`);
  };

  // Import / Export JSON
  const handleExportJSON = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(appData, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute(
      'download',
      `ERP_GLOSSY_AUTO_${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
    showToast('File backup database JSON berhasil diunduh!');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.masterBarang && parsed.pembelian) {
          updateData(parsed, 'Database JSON berhasil di-restore!');
        } else {
          showToast('Format JSON tidak valid!', true);
        }
      } catch (err) {
        showToast('Gagal membaca file JSON!', true);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex h-screen w-full flex-col bg-zinc-50 font-sans text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 overflow-hidden">
      {/* Top Corporate Header */}
      <Header
        onOpenMobileMenu={() => setIsOpenMobile(true)}
        onResetDemoData={handleResetDemoData}
      />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          isOpenMobile={isOpenMobile}
          onCloseMobile={() => setIsOpenMobile(false)}
        />

        {/* Main Workspace Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && (
              <DashboardView
                appData={appData}
                calculatedBarang={calculatedBarang}
                onNavigate={setActiveTab}
                onOpenPembelian={() => setIsOpenPembelianModal(true)}
                onOpenPengeluaran={() => setIsOpenPengeluaranModal(true)}
                onOpenOperasional={() => setIsOpenOperasionalModal(true)}
              />
            )}

            {activeTab === 'masterBarang' && (
              <MasterBarangView
                calculatedBarang={calculatedBarang}
                onSaveBarang={handleSaveBarang}
                onDeleteBarang={handleDeleteBarang}
              />
            )}

            {activeTab === 'masterSupplier' && (
              <MasterSupplierView
                suppliers={appData.masterSupplier}
                onSaveSupplier={handleSaveSupplier}
                onDeleteSupplier={handleDeleteSupplier}
              />
            )}

            {activeTab === 'pembelian' && (
              <PembelianView
                pembelianList={appData.pembelian}
                masterBarang={appData.masterBarang}
                masterSupplier={appData.masterSupplier}
                onSavePembelian={handleSavePembelian}
                onDeletePembelian={handleDeletePembelian}
                isOpenModal={isOpenPembelianModal}
                onCloseModal={() => setIsOpenPembelianModal(false)}
                onOpenModal={() => setIsOpenPembelianModal(true)}
              />
            )}

            {activeTab === 'pengeluaran' && (
              <PengeluaranView
                pengeluaranList={appData.pengeluaran}
                calculatedBarang={calculatedBarang}
                onSavePengeluaran={handleSavePengeluaran}
                onDeletePengeluaran={handleDeletePengeluaran}
                isOpenModal={isOpenPengeluaranModal}
                onCloseModal={() => setIsOpenPengeluaranModal(false)}
                onOpenModal={() => setIsOpenPengeluaranModal(true)}
                onShowToast={showToast}
              />
            )}

            {activeTab === 'operasional' && (
              <OperasionalView
                operasionalList={appData.operasional}
                onSaveOperasional={handleSaveOperasional}
                onDeleteOperasional={handleDeleteOperasional}
                isOpenModal={isOpenOperasionalModal}
                onCloseModal={() => setIsOpenOperasionalModal(false)}
                onOpenModal={() => setIsOpenOperasionalModal(true)}
              />
            )}

            {activeTab === 'catatanHarian' && (
              <CatatanHarianView appData={appData} />
            )}

            {activeTab === 'kartuStok' && (
              <KartuStokView
                appData={appData}
                calculatedBarang={calculatedBarang}
              />
            )}

            {activeTab === 'laporanBulanan' && (
              <LaporanBulananView
                appData={appData}
                calculatedBarang={calculatedBarang}
              />
            )}

            {activeTab === 'setting' && (
              <SettingView
                appData={appData}
                onExportJSON={handleExportJSON}
                onImportJSON={handleImportJSON}
                onResetDemoData={handleResetDemoData}
              />
            )}
          </div>
        </main>
      </div>

      {/* Global Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
