import React, { useState } from 'react';
import { X, CreditCard, Banknote, QrCode, Check, Printer } from 'lucide-react';

export default function CheckoutModal({
  cart,
  currentUser,
  products,
  ingredients,
  tables,
  activeOperator,
  onClose,
  onSuccess,
  onCreateTransaction,
  onUpdateTable,
  onUpdateProduct,
  onUpdateIngredient,
  onUpdateMasterStock
}) {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cashReceived, setCashReceived] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal - discount;
  const change = paymentMethod === 'cash' ? (Number(cashReceived) || 0) - total : 0;

  const quickAmounts = [50000, 100000, 150000, 200000];

  const handlePayment = async () => {
    if (paymentMethod === 'cash' && (Number(cashReceived) || 0) < total) {
      alert('Uang yang diterima kurang!');
      return;
    }

    setIsProcessing(true);

    try {
      // Process table items
      for (const item of cart.filter(i => i.itemType === 'table')) {
        const table = tables.find(t => t.id === item.tableId);
        if (table) {
          const now = Date.now();
          const durationMs = item.duration * 60 * 1000;
          
          if (table.status === 'occupied') {
            // Topup - extend time
            await onUpdateTable(table.id, {
              endTime: (table.endTime || now) + durationMs,
              duration: (table.duration || 0) + item.duration
            });
          } else {
            // New session
            await onUpdateTable(table.id, {
              status: 'occupied',
              startTime: now,
              endTime: now + durationMs,
              duration: item.duration,
              currentCustomer: ''
            });
            // Turn on lamp
            if (table.remoteOn) {
              try { await fetch(table.remoteOn, { method: 'GET', mode: 'no-cors' }); } catch (e) {}
            }
          }
        }
      }

      // Process product items - update stock
      for (const item of cart.filter(i => i.itemType === 'product')) {
        const product = products.find(p => p.id === item.productId);
        if (product) {
          if (product.stockSource === 'ingredients' && product.ingredients) {
            // Deduct from ingredients
            for (const ing of product.ingredients) {
              const ingredient = ingredients.find(i => i.id === ing.ingredientId);
              if (ingredient) {
                await onUpdateIngredient(ingredient.id, {
                  stock: Math.max(0, (ingredient.stock || 0) - (ing.amount * item.quantity))
                });
              }
            }
          } else if (product.stockSource === 'master') {
            // Deduct from master stock - ALWAYS regardless of variant
            // Karena semua varian menggunakan stok yang sama
            await onUpdateProduct(product.id, {
              stock: Math.max(0, (product.stock || 0) - item.quantity)
            });
            
            // Also update MasterStock if linked
            if (product.masterStockId && onUpdateMasterStock) {
              const masterStock = ingredients.find(m => m.id === product.masterStockId);
              if (masterStock) {
                await onUpdateMasterStock(product.masterStockId, {
                  stock: Math.max(0, (masterStock.stock || 0) - item.quantity)
                });
              }
            }
          }
        }
      }

      // Create transaction
      await onCreateTransaction({
        storeCode: 'ZYRA-MAIN',
        date: new Date().toISOString(),
        items: cart.map(item => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          itemType: item.itemType
        })),
        subtotal,
        discount,
        total,
        paymentMethod,
        cashReceived: paymentMethod === 'cash' ? Number(cashReceived) : total,
        change: paymentMethod === 'cash' ? change : 0,
        operator: activeOperator || currentUser?.name,
        cashier: currentUser?.name
      });

      onSuccess();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Terjadi kesalahan saat memproses pembayaran');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Checkout</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        {/* Items Summary */}
        <div className="bg-gray-50 rounded-xl p-3 mb-4 max-h-40 overflow-y-auto">
          {cart.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm py-1 border-b border-gray-100 last:border-0">
              <span className="text-gray-700">{item.name} x{item.quantity}</span>
              <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        {/* Discount */}
        <div className="mb-4">
          <label className="text-xs text-gray-500 mb-1 block">Diskon</label>
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(Number(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="0"
          />
        </div>

        {/* Total */}
        <div className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-xl p-4 mb-4">
          <div className="flex justify-between text-sm mb-1 opacity-80">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm mb-1 opacity-80">
              <span>Diskon</span>
              <span>-{formatCurrency(discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-xl font-bold pt-2 border-t border-white/20">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>

        {/* Payment Method */}
        <div className="mb-4">
          <label className="text-xs text-gray-500 mb-2 block">Metode Pembayaran</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setPaymentMethod('cash')}
              className={`py-3 rounded-xl text-sm font-medium flex flex-col items-center gap-1 transition-all
                ${paymentMethod === 'cash' ? 'ios-btn' : 'bg-gray-100 text-gray-600'}`}
            >
              <Banknote size={20} />
              Cash
            </button>
            <button
              onClick={() => setPaymentMethod('qris')}
              className={`py-3 rounded-xl text-sm font-medium flex flex-col items-center gap-1 transition-all
                ${paymentMethod === 'qris' ? 'ios-btn' : 'bg-gray-100 text-gray-600'}`}
            >
              <QrCode size={20} />
              QRIS
            </button>
            <button
              onClick={() => setPaymentMethod('transfer')}
              className={`py-3 rounded-xl text-sm font-medium flex flex-col items-center gap-1 transition-all
                ${paymentMethod === 'transfer' ? 'ios-btn' : 'bg-gray-100 text-gray-600'}`}
            >
              <CreditCard size={20} />
              Transfer
            </button>
          </div>
        </div>

        {/* Cash Input */}
        {paymentMethod === 'cash' && (
          <div className="mb-4">
            <label className="text-xs text-gray-500 mb-2 block">Uang Diterima</label>
            <input
              type="number"
              value={cashReceived}
              onChange={(e) => setCashReceived(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-lg font-bold text-center focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="0"
            />
            <div className="grid grid-cols-4 gap-2 mt-2">
              {quickAmounts.map(amt => (
                <button
                  key={amt}
                  onClick={() => setCashReceived(String(amt))}
                  className="py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-medium hover:bg-gray-200 transition"
                >
                  {(amt / 1000)}K
                </button>
              ))}
            </div>
            {change > 0 && (
              <div className="mt-3 bg-green-50 text-green-700 rounded-xl p-3 text-center">
                <p className="text-xs">Kembalian</p>
                <p className="text-xl font-bold">{formatCurrency(change)}</p>
              </div>
            )}
          </div>
        )}

        {/* Pay Button */}
        <button
          onClick={handlePayment}
          disabled={isProcessing || (paymentMethod === 'cash' && (Number(cashReceived) || 0) < total)}
          className="w-full ios-btn py-3 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Memproses...
            </>
          ) : (
            <>
              <Check size={18} />
              Bayar {formatCurrency(total)}
            </>
          )}
        </button>
      </div>
    </div>
  );
}