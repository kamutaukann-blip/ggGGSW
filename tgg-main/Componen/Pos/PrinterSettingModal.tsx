import React, { useState, useEffect } from 'react';
import { X, Printer, Check, Bluetooth, BluetoothOff } from 'lucide-react';

const PRINTER_KEY = 'zyra_printer_settings';

export default function PrinterSettingsModal({ onClose }) {
  const [printerName, setPrinterName] = useState('');
  const [printerAddress, setPrinterAddress] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(PRINTER_KEY);
    if (saved) {
      const settings = JSON.parse(saved);
      setPrinterName(settings.name || '');
      setPrinterAddress(settings.address || '');
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem(PRINTER_KEY, JSON.stringify({
      name: printerName,
      address: printerAddress
    }));
    alert('Pengaturan printer tersimpan');
    onClose();
  };

  const handleScanBluetooth = async () => {
    setIsScanning(true);
    
    // Simulate Bluetooth scan
    setTimeout(() => {
      setIsScanning(false);
      alert('Scan Bluetooth selesai!\n\nCatatan: Fitur Bluetooth memerlukan native app atau Web Bluetooth API.');
    }, 2000);
  };

  const handleTestPrint = async () => {
    if (!printerName && !printerAddress) {
      alert('Masukkan Nama atau MAC Address Printer');
      return;
    }

    setIsTesting(true);
    
    // Simulate test print
    setTimeout(() => {
      setIsTesting(false);
      setIsConnected(true);
      alert('Test print berhasil! (Simulasi)');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Printer size={20} className="text-purple-500" />
            Pengaturan Printer
          </h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Nama Printer Bluetooth</label>
            <input
              type="text"
              value={printerName}
              onChange={(e) => setPrinterName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Thermal Printer"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">MAC Address (Opsional)</label>
            <input
              type="text"
              value={printerAddress}
              onChange={(e) => setPrinterAddress(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="00:11:22:33:44:55"
            />
          </div>

          <button
            onClick={handleScanBluetooth}
            disabled={isScanning}
            className="w-full py-2 bg-blue-50 text-blue-600 rounded-xl text-sm font-medium flex items-center justify-center gap-2"
          >
            {isScanning ? (
              <>
                <div className="w-4 h-4 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                <Bluetooth size={16} />
                Scan Bluetooth
              </>
            )}
          </button>

          <div className={`flex items-center gap-2 p-3 rounded-xl ${isConnected ? 'bg-green-50' : 'bg-gray-50'}`}>
            {isConnected ? (
              <>
                <Bluetooth size={18} className="text-green-500" />
                <span className="text-sm text-green-700">Printer Terhubung</span>
              </>
            ) : (
              <>
                <BluetoothOff size={18} className="text-gray-400" />
                <span className="text-sm text-gray-500">Printer Belum Terhubung</span>
              </>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleTestPrint}
              disabled={isTesting}
              className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium flex items-center justify-center gap-1"
            >
              {isTesting ? (
                <>
                  <div className="w-4 h-4 border-2 border-gray-400/30 border-t-gray-400 rounded-full animate-spin" />
                  Testing...
                </>
              ) : (
                <>
                  <Printer size={14} />
                  Test Print
                </>
              )}
            </button>
            <button
              onClick={handleSave}
              className="flex-1 ios-btn py-2.5 text-sm font-semibold flex items-center justify-center gap-1"
            >
              <Check size={14} />
              Simpan
            </button>
          </div>

          <p className="text-xs text-gray-400 text-center">
            Pastikan Bluetooth aktif dan printer thermal sudah di-pairing
          </p>
        </div>
      </div>
    </div>
  );
}