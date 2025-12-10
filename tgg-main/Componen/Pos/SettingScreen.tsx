import React, { useState } from 'react';
import { Users, User, Store, Plus, Edit2, Trash2, X, Check, Target } from 'lucide-react';

const STORE_CODE = 'ZYRA-MAIN';

export default function SettingsScreen({ 
  users, 
  operators,
  storeSettings,
  tables,
  onCreateUser,
  onUpdateUser,
  onDeleteUser,
  onCreateOperator,
  onDeleteOperator,
  onUpdateStoreSettings,
  onUpdateTable,
  onDeleteTable
}) {
  const [activeTab, setActiveTab] = useState('users');
  const [showUserModal, setShowUserModal] = useState(false);
  const [showOperatorModal, setShowOperatorModal] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [showTableModal, setShowTableModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all
            ${activeTab === 'users' ? 'ios-btn' : 'bg-white border border-gray-200 text-gray-600'}`}
        >
          <User size={14} />
          User Login
        </button>
        <button
          onClick={() => setActiveTab('operators')}
          className={`px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all
            ${activeTab === 'operators' ? 'ios-btn' : 'bg-white border border-gray-200 text-gray-600'}`}
        >
          <Users size={14} />
          Operator
        </button>
        <button
          onClick={() => setActiveTab('tables')}
          className={`px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all
            ${activeTab === 'tables' ? 'ios-btn' : 'bg-white border border-gray-200 text-gray-600'}`}
        >
          <Target size={14} />
          Meja
        </button>
        <button
          onClick={() => setActiveTab('store')}
          className={`px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all
            ${activeTab === 'store' ? 'ios-btn' : 'bg-white border border-gray-200 text-gray-600'}`}
        >
          <Store size={14} />
          Toko
        </button>
      </div>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">{users.length} user terdaftar</p>
            <button
              onClick={() => { setEditItem(null); setShowUserModal(true); }}
              className="px-3 py-1.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-medium flex items-center gap-1 border border-purple-200"
            >
              <Plus size={14} />
              Tambah User
            </button>
          </div>

          <div className="space-y-2">
            {users.map(user => (
              <div key={user.id} className="ios-card flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">{user.name}</h3>
                  <p className="text-xs text-gray-500">
                    PIN: {user.pin} • <span className="capitalize">{user.role}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setEditItem(user); setShowUserModal(true); }}
                    className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => { if (confirm('Hapus user ini?')) onDeleteUser(user.id); }}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Operators Tab */}
      {activeTab === 'operators' && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">{operators.length} operator</p>
            <button
              onClick={() => setShowOperatorModal(true)}
              className="px-3 py-1.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-medium flex items-center gap-1 border border-purple-200"
            >
              <Plus size={14} />
              Tambah Operator
            </button>
          </div>

          <div className="space-y-2">
            {operators.map(op => (
              <div key={op.id} className="ios-card flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-900">{op.name}</h3>
                <button
                  onClick={() => { if (confirm('Hapus operator ini?')) onDeleteOperator(op.id); }}
                  className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tables Tab */}
      {activeTab === 'tables' && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">{tables.length} meja</p>
            <button
              onClick={() => { setEditItem(null); setShowTableModal(true); }}
              className="px-3 py-1.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-medium flex items-center gap-1 border border-purple-200"
            >
              <Plus size={14} />
              Tambah Meja
            </button>
          </div>

          <div className="space-y-2">
            {tables.map(table => (
              <div key={table.id} className="ios-card flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">{table.name}</h3>
                  <p className="text-xs text-gray-500">
                    Rp {(table.costPerHour || 0).toLocaleString()}/jam
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setEditItem(table); setShowTableModal(true); }}
                    className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => { if (confirm('Hapus meja ini?')) onDeleteTable(table.id); }}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Store Tab */}
      {activeTab === 'store' && (
        <div className="space-y-3">
          <button
            onClick={() => setShowStoreModal(true)}
            className="ios-card w-full text-left hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">{storeSettings.storeName || 'Nama Toko'}</h3>
                <p className="text-xs text-gray-500">{storeSettings.address || 'Alamat toko'}</p>
                <p className="text-xs text-gray-500">{storeSettings.phone || 'Telepon'}</p>
              </div>
              <Edit2 size={16} className="text-gray-400" />
            </div>
          </button>
        </div>
      )}

      {/* User Modal */}
      {showUserModal && (
        <UserFormModal
          user={editItem}
          onSave={(data) => {
            if (editItem) {
              onUpdateUser(editItem.id, data);
            } else {
              onCreateUser({ ...data, storeCode: STORE_CODE });
            }
            setShowUserModal(false);
          }}
          onClose={() => setShowUserModal(false)}
        />
      )}

      {/* Operator Modal */}
      {showOperatorModal && (
        <OperatorFormModal
          onSave={(data) => {
            onCreateOperator({ ...data, storeCode: STORE_CODE });
            setShowOperatorModal(false);
          }}
          onClose={() => setShowOperatorModal(false)}
        />
      )}

      {/* Store Modal */}
      {showStoreModal && (
        <StoreFormModal
          settings={storeSettings}
          onSave={(data) => {
            onUpdateStoreSettings(data);
            setShowStoreModal(false);
          }}
          onClose={() => setShowStoreModal(false)}
        />
      )}

      {/* Table Modal */}
      {showTableModal && (
        <TableFormModal
          table={editItem}
          onSave={(data) => {
            onUpdateTable(editItem?.id || null, { ...data, storeCode: STORE_CODE });
            setShowTableModal(false);
          }}
          onDelete={editItem ? () => { onDeleteTable(editItem.id); setShowTableModal(false); } : null}
          onClose={() => setShowTableModal(false)}
        />
      )}
    </div>
  );
}

function UserFormModal({ user, onSave, onClose }) {
  const [name, setName] = useState(user?.name || '');
  const [pin, setPin] = useState(user?.pin || '');
  const [role, setRole] = useState(user?.role || 'cashier');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !pin.trim()) return alert('Nama dan PIN harus diisi');
    onSave({ name, pin, role });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">{user ? 'Edit' : 'Tambah'} User</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Nama</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">PIN</label>
            <input
              type="text"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="4 digit"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="cashier">Kasir</option>
              <option value="admin">Admin/Owner</option>
            </select>
          </div>

          <button type="submit" className="w-full ios-btn py-2 text-sm font-semibold flex items-center justify-center gap-1">
            <Check size={16} />
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
}

function OperatorFormModal({ onSave, onClose }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Nama operator harus diisi');
    onSave({ name });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Tambah Operator</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Nama Operator</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button type="submit" className="w-full ios-btn py-2 text-sm font-semibold flex items-center justify-center gap-1">
            <Check size={16} />
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
}

function StoreFormModal({ settings, onSave, onClose }) {
  const [storeName, setStoreName] = useState(settings?.storeName || '');
  const [address, setAddress] = useState(settings?.address || '');
  const [phone, setPhone] = useState(settings?.phone || '');
  const [qrisImageUrl, setQrisImageUrl] = useState(settings?.qrisImageUrl || '');
  const [receiptFooter, setReceiptFooter] = useState(settings?.receiptFooter || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ storeName, address, phone, qrisImageUrl, receiptFooter });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-md max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Pengaturan Toko</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Nama Toko</label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Alamat</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Telepon</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">URL Gambar QRIS</label>
            <input
              type="text"
              value={qrisImageUrl}
              onChange={(e) => setQrisImageUrl(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Footer Struk</label>
            <textarea
              value={receiptFooter}
              onChange={(e) => setReceiptFooter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows={2}
              placeholder="Terima kasih..."
            />
          </div>

          <button type="submit" className="w-full ios-btn py-2 text-sm font-semibold flex items-center justify-center gap-1">
            <Check size={16} />
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
}

function TableFormModal({ table, onSave, onDelete, onClose }) {
  const [name, setName] = useState(table?.name || '');
  const [costPerHour, setCostPerHour] = useState(table?.costPerHour || 50000);
  const [useRemote, setUseRemote] = useState(table?.useRemote || false);
  const [remoteOn, setRemoteOn] = useState(table?.remoteOn || '');
  const [remoteOff, setRemoteOff] = useState(table?.remoteOff || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Nama meja harus diisi');
    onSave({ 
      name, 
      costPerHour: Number(costPerHour), 
      useRemote,
      remoteOn: useRemote ? remoteOn : '', 
      remoteOff: useRemote ? remoteOff : '', 
      status: 'available' 
    });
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
          
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
            <label className="flex items-center gap-2 cursor-pointer flex-1">
              <input
                type="checkbox"
                checked={useRemote}
                onChange={(e) => setUseRemote(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              <span className="text-sm text-gray-700">Gunakan Remote Control</span>
            </label>
          </div>

          {useRemote && (
            <>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">URL Remote On</label>
                <input
                  type="text"
                  value={remoteOn}
                  onChange={(e) => setRemoteOn(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="http://..."
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">URL Remote Off</label>
                <input
                  type="text"
                  value={remoteOff}
                  onChange={(e) => setRemoteOff(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="http://..."
                />
              </div>
            </>
          )}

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