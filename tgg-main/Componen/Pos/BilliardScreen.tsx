import React, { useState, useEffect } from 'react';
import { Play, Square, Plus, Clock, Coffee, Edit2, Trash2, X, Check, Zap, ArrowRightLeft } from 'lucide-react';

const STORE_CODE = 'ZYRA-MAIN';

export default function BilliardScreen({ tables, onAddToCart, isAdmin, onUpdateTable, onDeleteTable, onOpenCafe }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editTable, setEditTable] = useState(null);
  const [showStartModal, setShowStartModal] = useState(null);
  const [showMoveModal, setShowMoveModal] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [customerName, setCustomerName] = useState('');
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (ms) => {
    if (!ms || ms <= 0) return '00:00';
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  const handleStartTable = (table) => {
    setShowStartModal(table);
    setSelectedDuration(60);
    setCustomerName('');
  };

  const confirmStart = () => {
    if (showStartModal) {
      onAddToCart(showStartModal, selectedDuration);
      setShowStartModal(null);
    }
  };

  const handleTopup = (table) => {
    setShowStartModal(table);
    setSelectedDuration(30);
    setCustomerName('');
  };

  const handleStopTable = async (table) => {
    if (!confirm(`Stop meja ${table.name}?`)) return;
    try {
      await onUpdateTable(table.id, {
        status: 'available',
        startTime: null,
        endTime: null,
        duration: 0,
        currentCustomer: ''
      });
      if (table.remoteOff) {
        try { await fetch(table.remoteOff, { method: 'GET', mode: 'no-cors' }); } catch (e) {}
      }
    } catch (e) {
      alert('Gagal stop meja');
    }
  };

  const handleSaveTable = async (data) => {
    await onUpdateTable(editTable?.id || null, { ...data, storeCode: STORE_CODE });
    setEditTable(null);
    setShowAddModal(false);
  };

  const handleMoveTable = async (fromTable, toTable) => {
    if (!toTable || toTable.status === 'occupied') {
      alert('Meja tujuan tidak tersedia');
      return;
    }
    
    try {
      // Pindahkan data ke meja baru
      await onUpdateTable(toTable.id, {
        status: 'occupied',
        startTime: fromTable.startTime,
        endTime: fromTable.endTime,
        duration: fromTable.duration,
        currentCustomer: fromTable.currentCustomer
      });

      // Kosongkan meja lama
      await onUpdateTable(fromTable.id, {
        status: 'available',
        startTime: null,
        endTime: null,
        duration: 0,
        currentCustomer: ''
      });

      // Remote control
      if (fromTable.remoteOff) {
        try { await fetch(fromTable.remoteOff, { method: 'GET', mode: 'no-cors' }); } catch (e) {}
      }
      if (toTable.remoteOn) {
        try { await fetch(toTable.remoteOn, { method: 'GET', mode: 'no-cors' }); } catch (e) {}
      }

      setShowMoveModal(null);
      alert('Meja berhasil dipindahkan');
    } catch (e) {
      alert('Gagal memindahkan meja');
    }
  };

  const durations = [30, 60, 90, 120, 180];

  return (
    <div className="space-y-4">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900">Meja Billiard</h2>
        <div className="flex gap-2">
          <button 
            onClick={onOpenCafe}
            className="px-3 py-1.5 bg-orange-50 text-orange-600 rounded-xl text-xs font-medium flex items-center gap-1 border border-orange-200"
          >
            <Coffee size={14} />
            <span className="hidden sm:inline">Cafe</span>
          </button>
          {isAdmin && (
            <button 
              onClick={() => { setEditTable(null); setShowAddModal(true); }}
              className="px-3 py-1.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-medium flex items-center gap-1 border border-purple-200"
            >
              <Plus size={14} />
              <span className="hidden sm:inline">Tambah</span>
            </button>
          )}
        </div>
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {tables.map((table) => {
          const isOccupied = table.status === 'occupied';
          const timeRemaining = isOccupied && table.endTime ? table.endTime - now : 0;
          const isExpiring = timeRemaining > 0 && timeRemaining < 5 * 60 * 1000;

          return (
            <div 
              key={table.id}
              className={`ios-card relative overflow-hidden transition-all
                ${isOccupied 
                  ? isExpiring 
                    ? 'ring-2 ring-red-400 bg-red-50/50' 
                    : 'ring-2 ring-green-400 bg-green-50/50'
                  : 'hover:shadow-md'
                }`}
            >
              {/* Status Badge */}
              <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold
                ${isOccupied 
                  ? isExpiring ? 'bg-red-500 text-white animate-pulse' : 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-600'
                }`}
              >
                {isOccupied ? (isExpiring ? 'Habis!' : 'Aktif') : 'Kosong'}
              </div>

              {/* Table Info */}
              <div className="mb-3">
                <h3 className="text-base font-bold text-gray-900">{table.name}</h3>
                <p className="text-xs text-gray-500">{formatCurrency(table.costPerHour || 0)}/jam</p>
              </div>

              {/* Timer */}
              {isOccupied && (
                <div className="mb-3">
                  <div className={`text-2xl font-mono font-bold ${isExpiring ? 'text-red-500' : 'text-green-600'}`}>
                    {formatTime(timeRemaining)}
                  </div>
                  {table.currentCustomer && (
                    <p className="text-xs text-gray-500 truncate">{table.currentCustomer}</p>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                {isOccupied ? (
                  <>
                    <button
                      onClick={() => handleTopup(table)}
                      className="flex-1 py-2 bg-blue-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
                    >
                      <Plus size={14} />
                      Topup
                    </button>
                    <button
                      onClick={() => setShowMoveModal(table)}
                      className="py-2 px-3 bg-purple-500 text-white rounded-xl"
                      title="Pindah Meja"
                    >
                      <ArrowRightLeft size={14} />
                    </button>
                    <button
                      onClick={() => handleStopTable(table)}
                      className="py-2 px-3 bg-red-500 text-white rounded-xl"
                    >
                      <Square size={14} />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => handleStartTable(table)}
                    className="flex-1 py-2 ios-btn text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <Play size={14} />
                    Mulai
                  </button>
                )}
                {isAdmin && !isOccupied && (
                  <button
                    onClick={() => { setEditTable(table); setShowAddModal(true); }}
                    className="py-2 px-3 bg-gray-100 text-gray-600 rounded-xl"
                  >
                    <Edit2 size={14} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Start Modal */}
      {showStartModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="ios-card w-full max-w-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {showStartModal.status === 'occupied' ? 'Topup' : 'Mulai'} {showStartModal.name}
              </h3>
              <button onClick={() => setShowStartModal(null)} className="p-1 text-gray-400">
                <X size={20} />
              </button>
            </div>

            <div className="mb-4">
              <label className="text-xs text-gray-500 mb-2 block">Nama Pelanggan (Opsional)</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama pelanggan..."
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="mb-4">
              <label className="text-xs text-gray-500 mb-2 block">Durasi</label>
              <div className="grid grid-cols-5 gap-2">
                {durations.map(d => (
                  <button
                    key={d}
                    onClick={() => setSelectedDuration(d)}
                    className={`py-2 rounded-xl text-sm font-medium transition-all
                      ${selectedDuration === d 
                        ? 'ios-btn' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                  >
                    {d}m
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Durasi</span>
                <span className="font-medium">{selectedDuration} menit</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-gray-500">Total</span>
                <span className="font-bold text-purple-600">
                  {formatCurrency((selectedDuration / 60) * (showStartModal.costPerHour || 0))}
                </span>
              </div>
            </div>

            <button
              onClick={confirmStart}
              className="w-full ios-btn py-3 text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Zap size={16} />
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      )}

      {/* Move Table Modal */}
      {showMoveModal && (
        <MoveTableModal
          fromTable={showMoveModal}
          allTables={tables}
          onMove={handleMoveTable}
          onClose={() => setShowMoveModal(null)}
        />
      )}

      {/* Add/Edit Table Modal */}
      {showAddModal && (
        <TableFormModal
          table={editTable}
          onSave={handleSaveTable}
          onDelete={editTable ? () => { onDeleteTable(editTable.id); setShowAddModal(false); } : null}
          onClose={() => { setShowAddModal(false); setEditTable(null); }}
        />
      )}
    </div>
  );
}

function MoveTableModal({ fromTable, allTables, onMove, onClose }) {
  const [selectedTableId, setSelectedTableId] = useState('');

  const availableTables = allTables.filter(t => 
    t.id !== fromTable.id && t.status === 'available'
  );

  const handleMove = () => {
    const toTable = allTables.find(t => t.id === selectedTableId);
    if (!toTable) {
      alert('Pilih meja tujuan');
      return;
    }
    onMove(fromTable, toTable);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <ArrowRightLeft size={20} className="text-purple-500" />
            Pindah Meja
          </h3>
          <button onClick={onClose} className="p-1 text-gray-400">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 mb-1">Dari:</p>
            <p className="text-lg font-bold text-gray-900">{fromTable.name}</p>
            {fromTable.currentCustomer && (
              <p className="text-xs text-gray-500">{fromTable.currentCustomer}</p>
            )}
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-2 block">Pindah Ke:</label>
            {availableTables.length === 0 ? (
              <div className="text-center py-4 text-sm text-gray-400">
                Tidak ada meja yang tersedia
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {availableTables.map(table => (
                  <button
                    key={table.id}
                    onClick={() => setSelectedTableId(table.id)}
                    className={`py-3 rounded-xl text-sm font-medium transition-all
                      ${selectedTableId === table.id 
                        ? 'ios-btn' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                  >
                    {table.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleMove}
            disabled={!selectedTableId}
            className="w-full ios-btn py-3 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <ArrowRightLeft size={16} />
            Pindahkan
          </button>
        </div>
      </div>
    </div>
  );
}

function TableFormModal({ table, onSave, onDelete, onClose }) {
  const [name, setName] = useState(table?.name || '');
  const [costPerHour, setCostPerHour] = useState(table?.costPerHour || 50000);
  const [remoteOn, setRemoteOn] = useState(table?.remoteOn || '');
  const [remoteOff, setRemoteOff] = useState(table?.remoteOff || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Nama meja harus diisi');
    onSave({ name, costPerHour: Number(costPerHour), remoteOn, remoteOff, status: 'available' });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">{table ? 'Edit' : 'Tambah'} Meja</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Nama Meja</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Meja 1"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Harga per Jam</label>
            <input
              type="number"
              value={costPerHour}
              onChange={(e) => setCostPerHour(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">URL Remote On (Opsional)</label>
            <input
              type="text"
              value={remoteOn}
              onChange={(e) => setRemoteOn(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="http://..."
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">URL Remote Off (Opsional)</label>
            <input
              type="text"
              value={remoteOff}
              onChange={(e) => setRemoteOff(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="http://..."
            />
          </div>

          <div className="flex gap-2 pt-2">
            {onDelete && (
              <button
                type="button"
                onClick={() => { if (confirm('Hapus meja ini?')) onDelete(); }}
                className="py-2 px-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium"
              >
                <Trash2 size={16} />
              </button>
            )}
            <button type="submit" className="flex-1 ios-btn py-2 text-sm font-semibold flex items-center justify-center gap-1">
              <Check size={16} />
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}