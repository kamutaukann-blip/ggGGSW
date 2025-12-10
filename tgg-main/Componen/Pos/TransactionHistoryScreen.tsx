import React, { useState, useMemo } from 'react';
import { Search, Calendar, Receipt, ChevronRight, X, Printer } from 'lucide-react';

export default function TransactionHistoryScreen({ transactions }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('today');
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  const filteredTransactions = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    return transactions.filter(t => {
      const tDate = new Date(t.date);
      
      // Date filter
      let dateMatch = true;
      if (dateFilter === 'today') {
        dateMatch = tDate >= today;
      } else if (dateFilter === 'week') {
        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);
        dateMatch = tDate >= weekAgo;
      } else if (dateFilter === 'month') {
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        dateMatch = tDate >= monthStart;
      }

      // Search filter
      const searchMatch = !searchTerm || 
        t.items?.some(i => i.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        t.operator?.toLowerCase().includes(searchTerm.toLowerCase());

      return dateMatch && searchMatch;
    });
  }, [transactions, dateFilter, searchTerm]);

  const totalFiltered = filteredTransactions.reduce((sum, t) => sum + (t.total || 0), 0);

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari transaksi..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="flex gap-2">
          {['today', 'week', 'month', 'all'].map(filter => (
            <button
              key={filter}
              onClick={() => setDateFilter(filter)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all
                ${dateFilter === filter 
                  ? 'ios-btn' 
                  : 'bg-white border border-gray-200 text-gray-600'
                }`}
            >
              {filter === 'today' ? 'Hari Ini' : filter === 'week' ? 'Minggu' : filter === 'month' ? 'Bulan' : 'Semua'}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="ios-card bg-gradient-to-r from-purple-500 to-cyan-500 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs opacity-80">Total {filteredTransactions.length} Transaksi</p>
            <p className="text-2xl font-bold">{formatCurrency(totalFiltered)}</p>
          </div>
          <Receipt size={32} className="opacity-50" />
        </div>
      </div>

      {/* Transaction List */}
      <div className="space-y-2">
        {filteredTransactions.length === 0 ? (
          <div className="ios-card text-center py-8">
            <Receipt size={40} className="mx-auto text-gray-300 mb-2" />
            <p className="text-sm text-gray-400">Tidak ada transaksi</p>
          </div>
        ) : (
          filteredTransactions.map(t => (
            <div
              key={t.id}
              onClick={() => setSelectedTransaction(t)}
              className="ios-card flex items-center justify-between cursor-pointer hover:shadow-md transition-all"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {t.items?.map(i => i.name).join(', ')}
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                  <Calendar size={12} />
                  <span>
                    {new Date(t.date).toLocaleString('id-ID', {
                      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                    })}
                  </span>
                  {t.operator && <span>• {t.operator}</span>}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-purple-600">{formatCurrency(t.total)}</span>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Detail Modal */}
      {selectedTransaction && (
        <TransactionDetailModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </div>
  );
}

function TransactionDetailModal({ transaction, onClose }) {
  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-md max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Detail Transaksi</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <div className="space-y-4">
          {/* Info */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-gray-400">Tanggal</p>
              <p className="font-medium">
                {new Date(transaction.date).toLocaleString('id-ID', {
                  day: 'numeric', month: 'long', year: 'numeric',
                  hour: '2-digit', minute: '2-digit'
                })}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Operator</p>
              <p className="font-medium">{transaction.operator || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Kasir</p>
              <p className="font-medium">{transaction.cashier || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Pembayaran</p>
              <p className="font-medium uppercase">{transaction.paymentMethod || '-'}</p>
            </div>
          </div>

          {/* Items */}
          <div className="border-t border-gray-100 pt-3">
            <p className="text-xs text-gray-400 mb-2">Item</p>
            <div className="space-y-2">
              {transaction.items?.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-700">
                    {item.name} x{item.quantity}
                  </span>
                  <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-gray-100 pt-3 space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span>{formatCurrency(transaction.subtotal || transaction.total)}</span>
            </div>
            {transaction.discount > 0 && (
              <div className="flex justify-between text-sm text-red-500">
                <span>Diskon</span>
                <span>-{formatCurrency(transaction.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-100">
              <span>Total</span>
              <span className="text-purple-600">{formatCurrency(transaction.total)}</span>
            </div>
            {transaction.paymentMethod === 'cash' && (
              <>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Tunai</span>
                  <span>{formatCurrency(transaction.cashReceived)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Kembalian</span>
                  <span>{formatCurrency(transaction.change)}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}