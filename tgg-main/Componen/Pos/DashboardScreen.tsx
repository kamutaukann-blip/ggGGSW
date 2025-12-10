import React, { useMemo } from 'react';
import { TrendingUp, Receipt, DollarSign, Clock, ArrowUp, ArrowDown } from 'lucide-react';

export default function DashboardScreen({ transactions }) {
  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayTransactions = transactions.filter(t => new Date(t.date) >= today);
    const todayTotal = todayTransactions.reduce((sum, t) => sum + (t.total || 0), 0);
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayTransactions = transactions.filter(t => {
      const d = new Date(t.date);
      return d >= yesterday && d < today;
    });
    const yesterdayTotal = yesterdayTransactions.reduce((sum, t) => sum + (t.total || 0), 0);
    
    const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const monthTransactions = transactions.filter(t => new Date(t.date) >= thisMonth);
    const monthTotal = monthTransactions.reduce((sum, t) => sum + (t.total || 0), 0);
    
    const percentChange = yesterdayTotal > 0 
      ? ((todayTotal - yesterdayTotal) / yesterdayTotal * 100).toFixed(0)
      : 0;
    
    return {
      todayTotal,
      todayCount: todayTransactions.length,
      monthTotal,
      monthCount: monthTransactions.length,
      percentChange: Number(percentChange),
      avgTransaction: todayTransactions.length > 0 
        ? Math.round(todayTotal / todayTransactions.length) 
        : 0
    };
  }, [transactions]);

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  const recentTransactions = transactions.slice(0, 8);

  return (
    <div className="space-y-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="ios-card">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
              <DollarSign size={16} className="text-white" />
            </div>
            <span className="text-xs text-gray-500">Hari Ini</span>
          </div>
          <p className="text-lg font-bold text-gray-900">{formatCurrency(stats.todayTotal)}</p>
          <div className={`flex items-center gap-1 text-xs mt-1 ${stats.percentChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {stats.percentChange >= 0 ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            <span>{Math.abs(stats.percentChange)}% dari kemarin</span>
          </div>
        </div>

        <div className="ios-card">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
              <Receipt size={16} className="text-white" />
            </div>
            <span className="text-xs text-gray-500">Transaksi</span>
          </div>
          <p className="text-lg font-bold text-gray-900">{stats.todayCount}</p>
          <p className="text-xs text-gray-400 mt-1">transaksi hari ini</p>
        </div>

        <div className="ios-card">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
              <TrendingUp size={16} className="text-white" />
            </div>
            <span className="text-xs text-gray-500">Bulan Ini</span>
          </div>
          <p className="text-lg font-bold text-gray-900">{formatCurrency(stats.monthTotal)}</p>
          <p className="text-xs text-gray-400 mt-1">{stats.monthCount} transaksi</p>
        </div>

        <div className="ios-card">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center">
              <Clock size={16} className="text-white" />
            </div>
            <span className="text-xs text-gray-500">Rata-rata</span>
          </div>
          <p className="text-lg font-bold text-gray-900">{formatCurrency(stats.avgTransaction)}</p>
          <p className="text-xs text-gray-400 mt-1">per transaksi</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="ios-card">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Transaksi Terakhir</h3>
        <div className="space-y-2">
          {recentTransactions.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">Belum ada transaksi</p>
          ) : (
            recentTransactions.map((t, idx) => (
              <div key={t.id || idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {t.items?.map(i => i.name).join(', ').slice(0, 30)}...
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(t.date).toLocaleString('id-ID', { 
                      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' 
                    })}
                    {t.operator && ` • ${t.operator}`}
                  </p>
                </div>
                <span className="text-sm font-semibold text-gray-900">{formatCurrency(t.total)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}