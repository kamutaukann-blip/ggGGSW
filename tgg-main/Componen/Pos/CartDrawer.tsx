import React from 'react';
import { X, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';

export default function CartDrawer({ cart, onRemove, onCheckout, onClose, isMobile = false }) {
  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (isMobile) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
        <div className="bg-white w-full rounded-t-3xl max-h-[80vh] flex flex-col animate-slide-up">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Keranjang ({cart.length})</h3>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart size={40} className="mx-auto text-gray-300 mb-2" />
                <p className="text-sm text-gray-400">Keranjang kosong</p>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">{formatCurrency(item.price)} x {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold text-purple-600">{formatCurrency(item.price * item.quantity)}</span>
                  <button
                    onClick={() => onRemove(idx)}
                    className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-4 border-t border-gray-100 bg-white">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">Total</span>
                <span className="text-xl font-bold text-gray-900">{formatCurrency(total)}</span>
              </div>
              <button
                onClick={onCheckout}
                className="w-full ios-btn py-3 text-sm font-semibold"
              >
                Bayar Sekarang
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Desktop sidebar
  return (
    <aside className="hidden lg:flex w-72 bg-white border-l border-gray-100 flex-col shrink-0">
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
          <ShoppingCart size={10} />
          Keranjang ({cart.length})
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {cart.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingCart size={32} className="mx-auto text-gray-300 mb-2" />
            <p className="text-xs text-gray-400">Keranjang kosong</p>
          </div>
        ) : (
          cart.map((item, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">{formatCurrency(item.price)}</p>
                </div>
                <button
                  onClick={() => onRemove(idx)}
                  className="p-1 text-gray-400 hover:text-red-500 transition"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-400">Qty: {item.quantity}</span>
                <span className="text-sm font-bold text-purple-600">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">Total</span>
            <span className="text-lg font-bold text-gray-900">{formatCurrency(total)}</span>
          </div>
          <button
            onClick={onCheckout}
            className="w-full ios-btn py-2.5 text-sm font-semibold"
          >
            Bayar
          </button>
        </div>
      )}
    </aside>
  );
}