import React, { useState } from 'react';
import { Package, Beaker, Plus, Edit2, Trash2, X, Check, AlertTriangle, Warehouse, ClipboardCheck } from 'lucide-react';

const STORE_CODE = 'ZYRA-MAIN';

export default function InventoryScreen({ 
  products, 
  ingredients,
  masterStocks,
  onCreateProduct, 
  onUpdateProduct, 
  onDeleteProduct,
  onCreateIngredient,
  onUpdateIngredient,
  onDeleteIngredient,
  onCreateMasterStock,
  onUpdateMasterStock,
  onDeleteMasterStock
}) {
  const [activeTab, setActiveTab] = useState('products');
  const [showProductModal, setShowProductModal] = useState(false);
  const [showIngredientModal, setShowIngredientModal] = useState(false);
  const [showMasterStockModal, setShowMasterStockModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  const lowStockProducts = products.filter(p => p.stockSource === 'master' && (p.stock || 0) <= 10);
  const lowStockIngredients = ingredients.filter(i => (i.stock || 0) <= 100);
  const lowStockMaster = masterStocks?.filter(m => (m.stock || 0) <= 10) || [];

  return (
    <div className="space-y-4">
      {/* Alerts */}
      {(lowStockProducts.length > 0 || lowStockIngredients.length > 0 || lowStockMaster.length > 0) && (
        <div className="ios-card bg-yellow-50 border border-yellow-200">
          <div className="flex items-center gap-2 text-yellow-700">
            <AlertTriangle size={18} />
            <span className="text-sm font-medium">
              Stok Rendah: {lowStockProducts.length} produk, {lowStockIngredients.length} bahan, {lowStockMaster.length} master
            </span>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        <button
          onClick={() => setActiveTab('products')}
          className={`py-2 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all whitespace-nowrap
            ${activeTab === 'products' ? 'ios-btn' : 'bg-white border border-gray-200 text-gray-600'}`}
        >
          <Package size={16} />
          Produk ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('masterStock')}
          className={`py-2 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all whitespace-nowrap
            ${activeTab === 'masterStock' ? 'ios-btn' : 'bg-white border border-gray-200 text-gray-600'}`}
        >
          <Warehouse size={16} />
          Stok Master ({masterStocks?.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('ingredients')}
          className={`py-2 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all whitespace-nowrap
            ${activeTab === 'ingredients' ? 'ios-btn' : 'bg-white border border-gray-200 text-gray-600'}`}
        >
          <Beaker size={16} />
          Bahan ({ingredients.length})
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`py-2 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all whitespace-nowrap
            ${activeTab === 'audit' ? 'ios-btn' : 'bg-white border border-gray-200 text-gray-600'}`}
        >
          <ClipboardCheck size={16} />
          Audit
        </button>
      </div>

      {/* Content */}
      {activeTab === 'products' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button
              onClick={() => { setEditItem(null); setShowProductModal(true); }}
              className="px-3 py-1.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-medium flex items-center gap-1 border border-purple-200"
            >
              <Plus size={14} />
              Tambah Produk
            </button>
          </div>

          <div className="space-y-2">
            {products.map(product => (
              <div key={product.id} className="ios-card flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-gray-900 truncate">{product.name}</h3>
                    {product.stockSource === 'ingredients' && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-600 rounded">Bahan</span>
                    )}
                    {product.stockSource === 'master' && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-purple-100 text-purple-600 rounded">Master</span>
                    )}
                    {product.priceVariants && product.priceVariants.length > 0 && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-orange-100 text-orange-600 rounded">{product.priceVariants.length} varian</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{product.category || 'Lainnya'} • {formatCurrency(product.price)}</p>
                </div>
                <div className="flex items-center gap-3">
                  {product.stockSource === 'master' && (
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full
                      ${(product.stock || 0) <= 10 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}
                    >
                      {product.stock || 0} pcs
                    </span>
                  )}
                  <button
                    onClick={() => { setEditItem(product); setShowProductModal(true); }}
                    className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition"
                  >
                    <Edit2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'masterStock' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button
              onClick={() => { setEditItem(null); setShowMasterStockModal(true); }}
              className="px-3 py-1.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-medium flex items-center gap-1 border border-purple-200"
            >
              <Plus size={14} />
              Tambah Stok Master
            </button>
          </div>

          <div className="space-y-2">
            {(masterStocks || []).map(master => {
              const isLowStock = (master.stock || 0) <= 10;
              return (
                <div key={master.id} className={`ios-card flex items-center justify-between ${isLowStock ? 'ring-2 ring-red-300 bg-red-50/30' : ''}`}>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-medium text-gray-900">{master.name}</h3>
                      {isLowStock && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-red-500 text-white rounded font-semibold animate-pulse">
                          STOK RENDAH!
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{master.unit || 'pcs'}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full
                      ${isLowStock ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}
                    >
                      {master.stock || 0} {master.unit || 'pcs'}
                    </span>
                    <button
                      onClick={() => { setEditItem(master); setShowMasterStockModal(true); }}
                      className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition"
                    >
                      <Edit2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'audit' && (
        <AuditTab 
          products={products}
          masterStocks={masterStocks || []}
          onUpdateProduct={(id, data) => onUpdateProduct(id, data)}
          onUpdateMasterStock={(id, data) => onUpdateMasterStock(id, data)}
        />
      )}

      {activeTab === 'ingredients' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button
              onClick={() => { setEditItem(null); setShowIngredientModal(true); }}
              className="px-3 py-1.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-medium flex items-center gap-1 border border-purple-200"
            >
              <Plus size={14} />
              Tambah Bahan
            </button>
          </div>

          <div className="space-y-2">
            {ingredients.map(ingredient => {
              const isLowStock = (ingredient.stock || 0) <= 10;
              return (
                <div key={ingredient.id} className={`ios-card flex items-center justify-between ${isLowStock ? 'ring-2 ring-red-300 bg-red-50/30' : ''}`}>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-medium text-gray-900">{ingredient.name}</h3>
                      {isLowStock && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-red-500 text-white rounded font-semibold animate-pulse">
                          STOK RENDAH!
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{formatCurrency(ingredient.costPerUnit || 0)}/{ingredient.unit}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full
                      ${isLowStock ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}
                    >
                      {ingredient.stock || 0} {ingredient.unit}
                    </span>
                    <button
                      onClick={() => { setEditItem(ingredient); setShowIngredientModal(true); }}
                      className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition"
                    >
                      <Edit2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Product Modal */}
      {showProductModal && (
        <ProductFormModal
          product={editItem}
          ingredients={ingredients}
          masterStocks={masterStocks || []}
          onSave={(data) => {
            if (editItem) {
              onUpdateProduct(editItem.id, data);
            } else {
              onCreateProduct({ ...data, storeCode: STORE_CODE });
            }
            setShowProductModal(false);
          }}
          onDelete={editItem ? () => { onDeleteProduct(editItem.id); setShowProductModal(false); } : null}
          onClose={() => setShowProductModal(false)}
        />
      )}

      {/* Master Stock Modal */}
      {showMasterStockModal && (
        <MasterStockFormModal
          masterStock={editItem}
          onSave={(data) => {
            if (editItem) {
              onUpdateMasterStock(editItem.id, data);
            } else {
              onCreateMasterStock({ ...data, storeCode: STORE_CODE });
            }
            setShowMasterStockModal(false);
          }}
          onDelete={editItem ? () => { onDeleteMasterStock(editItem.id); setShowMasterStockModal(false); } : null}
          onClose={() => setShowMasterStockModal(false)}
        />
      )}

      {/* Ingredient Modal */}
      {showIngredientModal && (
        <IngredientFormModal
          ingredient={editItem}
          onSave={(data) => {
            if (editItem) {
              onUpdateIngredient(editItem.id, data);
            } else {
              onCreateIngredient({ ...data, storeCode: STORE_CODE });
            }
            setShowIngredientModal(false);
          }}
          onDelete={editItem ? () => { onDeleteIngredient(editItem.id); setShowIngredientModal(false); } : null}
          onClose={() => setShowIngredientModal(false)}
        />
      )}
    </div>
  );
}

function AuditTab({ products, masterStocks, onUpdateProduct, onUpdateMasterStock }) {
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const masterProducts = products.filter(p => p.stockSource === 'master');

  const handleSave = async (type, id, currentStock) => {
    const newStock = Number(editValue);
    if (isNaN(newStock) || newStock < 0) {
      alert('Stok harus berupa angka positif');
      return;
    }

    if (type === 'product') {
      await onUpdateProduct(id, { stock: newStock });
    } else {
      await onUpdateMasterStock(id, { stock: newStock });
    }

    setEditingId(null);
    setEditValue('');
  };

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="space-y-4">
      <div className="ios-card bg-blue-50 border border-blue-200">
        <div className="flex items-start gap-2">
          <ClipboardCheck size={18} className="text-blue-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-blue-900">Audit Stok</h3>
            <p className="text-xs text-blue-700 mt-1">
              Bandingkan stok di aplikasi dengan stok real di gudang. Klik stok untuk update.
            </p>
          </div>
        </div>
      </div>

      {/* Master Stock Section */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
          <Warehouse size={16} />
          Stok Master ({masterStocks.length})
        </h3>
        <div className="space-y-2">
          {masterStocks.map(master => (
            <div key={master.id} className="ios-card">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{master.name}</h4>
                  <p className="text-xs text-gray-500">{master.unit || 'pcs'}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400">Stok Aplikasi</p>
                    {editingId === `master-${master.id}` ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-16 px-2 py-1 border border-purple-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSave('master', master.id, master.stock)}
                          className="p-1 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                          <Check size={12} />
                        </button>
                        <button
                          onClick={() => { setEditingId(null); setEditValue(''); }}
                          className="p-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => { setEditingId(`master-${master.id}`); setEditValue(master.stock || 0); }}
                        className={`text-sm font-bold px-2 py-1 rounded hover:bg-purple-50 transition
                          ${(master.stock || 0) <= 10 ? 'text-red-600' : 'text-gray-900'}`}
                      >
                        {master.stock || 0} {master.unit || 'pcs'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Products (Master Stock Source) Section */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
          <Package size={16} />
          Produk (Sumber: Master) ({masterProducts.length})
        </h3>
        <div className="space-y-2">
          {masterProducts.map(product => (
            <div key={product.id} className="ios-card">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{product.name}</h4>
                  <p className="text-xs text-gray-500">{product.category || 'Lainnya'} • {formatCurrency(product.price)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400">Stok Aplikasi</p>
                    {editingId === `product-${product.id}` ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-16 px-2 py-1 border border-purple-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSave('product', product.id, product.stock)}
                          className="p-1 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                          <Check size={12} />
                        </button>
                        <button
                          onClick={() => { setEditingId(null); setEditValue(''); }}
                          className="p-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => { setEditingId(`product-${product.id}`); setEditValue(product.stock || 0); }}
                        className={`text-sm font-bold px-2 py-1 rounded hover:bg-purple-50 transition
                          ${(product.stock || 0) <= 10 ? 'text-red-600' : 'text-gray-900'}`}
                      >
                        {product.stock || 0} pcs
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MasterStockFormModal({ masterStock, onSave, onDelete, onClose }) {
  const [name, setName] = useState(masterStock?.name || '');
  const [stock, setStock] = useState(masterStock?.stock || 0);
  const [unit, setUnit] = useState(masterStock?.unit || 'pcs');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Nama stok harus diisi');
    onSave({ name, stock: Number(stock), unit });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">{masterStock ? 'Edit' : 'Tambah'} Stok Master</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Nama Produk</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Contoh: Air Mineral Botol"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Stok di Gudang</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Satuan</label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="pcs">pcs</option>
              <option value="box">box</option>
              <option value="pack">pack</option>
              <option value="botol">botol</option>
              <option value="sachet">sachet</option>
            </select>
          </div>

          <div className="flex gap-2 pt-2">
            {onDelete && (
              <button
                type="button"
                onClick={() => { if (confirm('Hapus stok ini?')) onDelete(); }}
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

function ProductFormModal({ product, ingredients, masterStocks, onSave, onDelete, onClose }) {
  const [name, setName] = useState(product?.name || '');
  const [category, setCategory] = useState(product?.category || '');
  const [price, setPrice] = useState(product?.price || 0);
  const [stock, setStock] = useState(product?.stock || 0);
  const [stockSource, setStockSource] = useState(product?.stockSource || 'master');
  const [masterStockId, setMasterStockId] = useState(product?.masterStockId || '');
  const [priceVariants, setPriceVariants] = useState(product?.priceVariants || []);
  const [imageUrl, setImageUrl] = useState(product?.imageUrl || '');

  const addVariant = () => {
    setPriceVariants([...priceVariants, { type: '', price: 0 }]);
  };

  const removeVariant = (index) => {
    setPriceVariants(priceVariants.filter((_, i) => i !== index));
  };

  const updateVariant = (index, field, value) => {
    const updated = [...priceVariants];
    updated[index][field] = field === 'price' ? Number(value) : value;
    setPriceVariants(updated);
  };

  // Sync stock from selected master stock
  React.useEffect(() => {
    if (stockSource === 'master' && masterStockId) {
      const selectedMaster = masterStocks.find(m => m.id === masterStockId);
      if (selectedMaster) {
        setStock(selectedMaster.stock || 0);
      }
    }
  }, [masterStockId, stockSource, masterStocks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Nama produk harus diisi');
    const cleanedVariants = priceVariants.filter(v => v.type.trim() !== '');
    onSave({ 
      name, 
      category, 
      price: Number(price), 
      stock: Number(stock), 
      stockSource,
      masterStockId: stockSource === 'master' ? masterStockId : '',
      priceVariants: cleanedVariants,
      isRecipe: stockSource === 'ingredients',
      imageUrl 
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-md max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">{product ? 'Edit' : 'Tambah'} Produk</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Nama Produk</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Kategori</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Minuman, Makanan, dll"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Harga Dasar</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Varian Manual */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs text-gray-500">Varian Harga (Opsional)</label>
              <button
                type="button"
                onClick={addVariant}
                className="text-xs text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1"
              >
                <Plus size={12} /> Tambah Varian
              </button>
            </div>
            {priceVariants.map((variant, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={variant.type}
                  onChange={(e) => updateVariant(idx, 'type', e.target.value)}
                  placeholder="Nama varian (contoh: Panas)"
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="number"
                  value={variant.price}
                  onChange={(e) => updateVariant(idx, 'price', e.target.value)}
                  placeholder="Harga"
                  className="w-24 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onClick={() => removeVariant(idx)}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Sumber Stok */}
          <div>
            <label className="text-xs text-gray-500 mb-2 block">Sumber Stok</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStockSource('master')}
                className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all
                  ${stockSource === 'master' ? 'ios-btn' : 'bg-gray-100 text-gray-600'}`}
              >
                Stok Master
              </button>
              <button
                type="button"
                onClick={() => setStockSource('ingredients')}
                className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all
                  ${stockSource === 'ingredients' ? 'ios-btn' : 'bg-gray-100 text-gray-600'}`}
              >
                Dari Bahan
              </button>
            </div>
          </div>

          {stockSource === 'master' && (
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Pilih Stok Master</label>
              <select
                value={masterStockId}
                onChange={(e) => setMasterStockId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">-- Pilih Stok Master --</option>
                {masterStocks.map(m => (
                  <option key={m.id} value={m.id}>{m.name} ({m.stock} {m.unit || 'pcs'})</option>
                ))}
              </select>
              {masterStockId && (
                <p className="text-xs text-gray-500 mt-1">
                  Stok akan otomatis sinkron: {stock} pcs
                </p>
              )}
            </div>
          )}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">URL Gambar (Opsional)</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="https://..."
            />
          </div>

          <div className="flex gap-2 pt-2">
            {onDelete && (
              <button
                type="button"
                onClick={() => { if (confirm('Hapus produk ini?')) onDelete(); }}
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

function IngredientFormModal({ ingredient, onSave, onDelete, onClose }) {
  const [name, setName] = useState(ingredient?.name || '');
  const [unit, setUnit] = useState(ingredient?.unit || 'g');
  const [stock, setStock] = useState(ingredient?.stock || 0);
  const [costPerUnit, setCostPerUnit] = useState(ingredient?.costPerUnit || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Nama bahan harus diisi');
    onSave({ name, unit, stock: Number(stock), costPerUnit: Number(costPerUnit) });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="ios-card w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">{ingredient ? 'Edit' : 'Tambah'} Bahan</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Nama Bahan</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Satuan</label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="g">gram (g)</option>
              <option value="ml">mililiter (ml)</option>
              <option value="pcs">pcs</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Stok</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Harga per {unit}</label>
            <input
              type="number"
              value={costPerUnit}
              onChange={(e) => setCostPerUnit(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="flex gap-2 pt-2">
            {onDelete && (
              <button
                type="button"
                onClick={() => { if (confirm('Hapus bahan ini?')) onDelete(); }}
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