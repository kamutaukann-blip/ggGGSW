import React, { useState, useMemo } from 'react';
import { Search, Plus, Coffee } from 'lucide-react';

export default function CafeScreen({ products, onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category).filter(Boolean));
    return ['all', ...Array.from(cats)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [products, searchTerm, activeCategory]);

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  const handleAddProduct = (product) => {
    if (product.priceVariants && product.priceVariants.length > 0) {
      // Show variant selection - for simplicity, use first variant
      const variant = product.priceVariants[0];
      onAddToCart(product, variant.price, variant.type);
    } else {
      onAddToCart(product, product.price, null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Cari menu..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all
              ${activeCategory === cat 
                ? 'ios-btn' 
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
          >
            {cat === 'all' ? 'Semua' : cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center py-8">
            <Coffee size={40} className="mx-auto text-gray-300 mb-2" />
            <p className="text-sm text-gray-400">Tidak ada produk ditemukan</p>
          </div>
        ) : (
          filteredProducts.map(product => {
            const isOutOfStock = !product.isRecipe && (product.stock || 0) <= 0;
            const hasVariants = product.priceVariants && product.priceVariants.length > 0;
            const displayPrice = hasVariants 
              ? Math.min(...product.priceVariants.map(v => v.price))
              : product.price;

            return (
              <div
                key={product.id}
                className={`ios-card flex flex-col transition-all
                  ${isOutOfStock ? 'opacity-50' : 'hover:shadow-md cursor-pointer'}`}
                onClick={() => !isOutOfStock && handleAddProduct(product)}
              >
                {/* Image */}
                {product.imageUrl ? (
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-24 object-cover rounded-xl mb-2"
                  />
                ) : (
                  <div className="w-full h-24 bg-gradient-to-br from-purple-100 to-cyan-100 rounded-xl mb-2 flex items-center justify-center">
                    <Coffee size={24} className="text-purple-400" />
                  </div>
                )}

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-900 truncate">{product.name}</h3>
                  <p className="text-xs text-gray-500">{product.category || 'Lainnya'}</p>
                </div>

                {/* Price & Stock */}
                <div className="flex items-center justify-between mt-2">
                  <div>
                    <span className="text-sm font-bold text-purple-600">
                      {hasVariants && 'dari '}
                      {formatCurrency(displayPrice)}
                    </span>
                  </div>
                  {!product.isRecipe && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full
                      ${isOutOfStock 
                        ? 'bg-red-100 text-red-600' 
                        : (product.stock || 0) <= 10 
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-600'
                      }`}
                    >
                      {isOutOfStock ? 'Habis' : `${product.stock || 0} pcs`}
                    </span>
                  )}
                </div>

                {/* Add Button */}
                {!isOutOfStock && (
                  <button
                    className="mt-2 w-full py-1.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-medium flex items-center justify-center gap-1 hover:bg-purple-100 transition"
                  >
                    <Plus size={14} />
                    Tambah
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}