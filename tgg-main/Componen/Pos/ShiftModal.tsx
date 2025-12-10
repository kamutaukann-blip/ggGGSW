import React, { useState, useMemo } from 'react';
import { X, Play, Square, Clock, DollarSign, TrendingUp, Minus } from 'lucide-react';

export default function ShiftModal({ 
  activeShift, 
  transactions, 
  expenses,
  operators, 
  onStartShift, 
  onEndShift, 
  onClose 
}) {
  const [selectedOperator, setSelectedOperator] = useState('');
  const [startCash, setStartCash] = useState('');

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  const shiftStats = useMemo(() => {
    if (!activeShift) return null;

    const shiftTransactions = transactions.filter(t => {
      const tDate = new Date(t.date).getTime();
      return tDate >= activeShift.startTime && t.operator === activeShift.operatorName;
    });

    const shiftExpenses = expenses.filter(e => {
      const eDate = new Date(e.date).getTime();
      return eDate >= activeShift.startTime && e.operator === activeShift.operatorName;
    });

    const totalSales = shiftTransactions.reduce((sum, t) => sum + (t.total || 0), 0);
    const cashSales = shiftTransactions
      .filter(t => t.paymentMethod === 'cash')
      .reduce((sum, t) => sum + (t.total || 0), 0);
    const totalExpenses = shiftExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);

    const expectedCash = (activeShift.startCash || 0) + cashSales - totalExpenses;

    return {
      transactionCount: shiftTransactions.length,
      totalSales,
      cashSales,
      totalExpenses,
      expectedCash,
      startCash: activeShift.startCash || 0,
      duration: Math.floor((Date.now() - activeShift.startTime) / 60000)
    };
  }, [activeShift, transactions, expenses]);

  const handleStartShift = () => {
    if (!selectedOperator) return alert('Pilih operator');
    onStartShift(selectedOperator, Number(startCash) || 0);
  };

  if (activeShift) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="ios-card w-full max-w-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Shift Aktif</h3>
            <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
          </div>

          <div className="text-center mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-2">
              <Clock size={28} className="text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-900">{activeShift.operatorName}</h4>
            <p className="text-sm text-gray-500">
              Aktif sejak {new Date(activeShift.startTime).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
              {shiftStats && ` (${shiftStats.duration} menit)`}
            </p>
          </div>

          {shiftStats && (
            <div className="space-y-3 mb-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={16} className="text-green-500" />
                    <span className="text-sm text-gray-600">Total Penjualan</span>
                  </div>
                  <span className="font-bold text-gray-900">{formatCurrency(shiftStats.totalSales)}</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign size={16} className="text-blue-500" />
                    <span className="text-sm text-gray-600">Penjualan Cash</span>
                  </div>
                  <span className="font-bold text-gray-900">{formatCurrency(shiftStats.cashSales)}</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Minus size={16} className="text-red-500" />
                    <span className="text-sm text-gray-600">Pengeluaran</span>
                  </div>
                  <span className="font-bold text-red-600">-{formatCurrency(shiftStats.totalExpenses)}</span>
                </div>
              </div>
              <div className="bg-purple-50 rounded-xl p-3 border border-purple-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-purple-700">Kas Seharusnya</span>
                  <span className="font-bold text-purple-700">{formatCurrency(shiftStats.expectedCash)}</span>
                </div>
                <p className="text-xs text-purple-500 mt-1">
                  Modal: {formatCurrency(shiftStats.startCash)} + Cash: {formatCurrency(shiftStats.cashSales)} - Keluar: {formatCurrency(shiftStats.totalExpenses)}
                </p>
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <button onClick={onClose} className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium">
              Tutup
            </button>
            <button 
              onClick={() => { if (confirm('Akhiri shift ini?')) onEndShift(); }}
              className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium flex items-center justify-center gap-1"
            >
              <Square size={14} />
              Akhiri Shift
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Mulai Shift</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 mb-2 block">Pilih Operator</label>
            <div className="grid grid-cols-2 gap-2">
              {operators.map(op => (
                <button
                  key={op.id}
                  onClick={() => setSelectedOperator(op.name)}
                  className={`py-2.5 rounded-xl text-sm font-medium transition-all
                    ${selectedOperator === op.name ? 'ios-btn' : 'bg-gray-100 text-gray-600'}`}
                >
                  {op.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Modal Kas Awal</label>
            <input
              type="number"
              value={startCash}
              onChange={(e) => setStartCash(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="0"
            />
          </div>

          <button
            onClick={handleStartShift}
            disabled={!selectedOperator}
            className="w-full ios-btn py-3 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Play size={16} />
            Mulai Shift
          </button>
        </div>
      </div>
    </div>
  );
}