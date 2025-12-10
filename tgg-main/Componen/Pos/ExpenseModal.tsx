import React, { useState } from 'react';
import { X, Check, DollarSign } from 'lucide-react';

export default function ExpenseModal({ operatorName, onClose, onSave }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim() || !amount) {
      alert('Lengkapi semua field');
      return;
    }

    setIsProcessing(true);
    try {
      await onSave({
        storeCode: 'ZYRA-MAIN',
        date: new Date().toISOString(),
        description,
        amount: Number(amount),
        operator: operatorName
      });
      onClose();
    } catch (error) {
      alert('Gagal menyimpan pengeluaran');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <DollarSign size={20} className="text-red-500" />
            Catat Pengeluaran
          </h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Keterangan</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Contoh: Beli es batu"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Jumlah (Rp)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-lg font-bold focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="0"
            />
          </div>

          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500">Operator: <span className="font-medium text-gray-700">{operatorName}</span></p>
            <p className="text-xs text-gray-500">Waktu: <span className="font-medium text-gray-700">{new Date().toLocaleString('id-ID')}</span></p>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full ios-btn py-3 text-sm font-semibold flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Check size={16} />
                Simpan Pengeluaran
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}