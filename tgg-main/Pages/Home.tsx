import React, { useState, useEffect, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  LayoutDashboard, Coffee, Target, Settings, Users, LogOut, 
  ShoppingCart, Package, Receipt, UserCircle, Printer, DollarSign, Moon, Sun
} from 'lucide-react';

import SidebarItem from '../components/pos/SidebarItem';
import MobileNavItem from '../components/pos/MobileNavItem';
import DashboardScreen from '../components/pos/DashboardScreen';
import BilliardScreen from '../components/pos/BilliardScreen';
import CafeScreen from '../components/pos/CafeScreen';
import TransactionHistoryScreen from '../components/pos/TransactionHistoryScreen';
import InventoryScreen from '../components/pos/InventoryScreen';
import SettingsScreen from '../components/pos/SettingsScreen';
import CartDrawer from '../components/pos/CartDrawer';
import CheckoutModal from '../components/pos/CheckoutModal';
import ShiftModal from '../components/pos/ShiftModal';
import ExpenseModal from '../components/pos/ExpenseModal';
import PrinterSettingsModal from '../components/pos/PrinterSettingsModal';

const STORE_CODE = 'ZYRA-MAIN';
const SHIFT_KEY = 'zyra_active_shift';
const USER_KEY = 'zyra_current_user';

export default function Home() {
  const queryClient = useQueryClient();
  
  // Load from localStorage to prevent logout on reload
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem(USER_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [activeShift, setActiveShift] = useState(() => {
    const saved = localStorage.getItem(SHIFT_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [cart, setCart] = useState([]);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showShiftModal, setShowShiftModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showPrinterModal, setShowPrinterModal] = useState(false);
  const [inputPin, setInputPin] = useState('');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('zyra_dark_mode');
    return saved === 'true';
  });

  // Save user to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }, [currentUser]);

  // Apply dark mode
  useEffect(() => {
    localStorage.setItem('zyra_dark_mode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Data queries with storeCode filter
  const { data: products = [] } = useQuery({
    queryKey: ['products', STORE_CODE],
    queryFn: () => base44.entities.Product.filter({ storeCode: STORE_CODE }),
  });

  const { data: ingredients = [] } = useQuery({
    queryKey: ['ingredients', STORE_CODE],
    queryFn: () => base44.entities.Ingredient.filter({ storeCode: STORE_CODE }),
  });

  const { data: masterStocks = [] } = useQuery({
    queryKey: ['masterStocks', STORE_CODE],
    queryFn: () => base44.entities.MasterStock.filter({ storeCode: STORE_CODE }),
  });

  const { data: tables = [] } = useQuery({
    queryKey: ['tables', STORE_CODE],
    queryFn: () => base44.entities.Table.filter({ storeCode: STORE_CODE }),
  });

  const { data: transactions = [] } = useQuery({
    queryKey: ['transactions', STORE_CODE],
    queryFn: () => base44.entities.Transaction.filter({ storeCode: STORE_CODE }, '-date', 100),
  });

  const { data: appUsers = [] } = useQuery({
    queryKey: ['appUsers', STORE_CODE],
    queryFn: () => base44.entities.AppUser.filter({ storeCode: STORE_CODE }),
  });

  const { data: operators = [] } = useQuery({
    queryKey: ['operators', STORE_CODE],
    queryFn: () => base44.entities.Operator.filter({ storeCode: STORE_CODE }),
  });

  const { data: storeSettingsArr = [] } = useQuery({
    queryKey: ['storeSettings', STORE_CODE],
    queryFn: () => base44.entities.StoreSettings.filter({ storeCode: STORE_CODE }),
  });
  const storeSettings = storeSettingsArr[0] || {};

  const { data: expenses = [] } = useQuery({
    queryKey: ['expenses', STORE_CODE],
    queryFn: () => base44.entities.Expense.filter({ storeCode: STORE_CODE }, '-date', 100),
  });

  // Auto-stop tables when timer expires
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      tables.forEach(async (t) => {
        if (t.status === 'occupied' && t.endTime && now >= t.endTime) {
          try {
            await base44.entities.Table.update(t.id, {
              status: 'available',
              startTime: null,
              endTime: null,
              duration: 0,
              currentCustomer: ''
            });
            queryClient.invalidateQueries(['tables']);
            // Turn off lamp
            if (t.remoteOff) {
              try { await fetch(t.remoteOff, { method: 'GET', mode: 'no-cors' }); } catch (e) {}
            }
          } catch (e) {
            console.warn('Auto-stop failed', e);
          }
        }
      });
    }, 15000);
    return () => clearInterval(interval);
  }, [tables, queryClient]);

  // Mutations
  const createProductMutation = useMutation({
    mutationFn: (data) => base44.entities.Product.create(data),
    onSuccess: () => queryClient.invalidateQueries(['products']),
  });

  const updateProductMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Product.update(id, data),
    onSuccess: () => queryClient.invalidateQueries(['products']),
  });

  const deleteProductMutation = useMutation({
    mutationFn: (id) => base44.entities.Product.delete(id),
    onSuccess: () => queryClient.invalidateQueries(['products']),
  });

  const createIngredientMutation = useMutation({
    mutationFn: (data) => base44.entities.Ingredient.create(data),
    onSuccess: () => queryClient.invalidateQueries(['ingredients']),
  });

  const updateIngredientMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Ingredient.update(id, data),
    onSuccess: () => queryClient.invalidateQueries(['ingredients']),
  });

  const deleteIngredientMutation = useMutation({
    mutationFn: (id) => base44.entities.Ingredient.delete(id),
    onSuccess: () => queryClient.invalidateQueries(['ingredients']),
  });

  const createMasterStockMutation = useMutation({
    mutationFn: (data) => base44.entities.MasterStock.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['masterStocks']);
      queryClient.invalidateQueries(['products']);
    },
  });

  const updateMasterStockMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.MasterStock.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['masterStocks']);
      queryClient.invalidateQueries(['products']);
    },
  });

  const deleteMasterStockMutation = useMutation({
    mutationFn: (id) => base44.entities.MasterStock.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['masterStocks']);
      queryClient.invalidateQueries(['products']);
    },
  });

  const createTableMutation = useMutation({
    mutationFn: (data) => base44.entities.Table.create(data),
    onSuccess: () => queryClient.invalidateQueries(['tables']),
  });

  const updateTableMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Table.update(id, data),
    onSuccess: () => queryClient.invalidateQueries(['tables']),
  });

  const deleteTableMutation = useMutation({
    mutationFn: (id) => base44.entities.Table.delete(id),
    onSuccess: () => queryClient.invalidateQueries(['tables']),
  });

  const createTransactionMutation = useMutation({
    mutationFn: (data) => base44.entities.Transaction.create(data),
    onSuccess: () => queryClient.invalidateQueries(['transactions']),
  });

  const createUserMutation = useMutation({
    mutationFn: (data) => base44.entities.AppUser.create(data),
    onSuccess: () => queryClient.invalidateQueries(['appUsers']),
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.AppUser.update(id, data),
    onSuccess: () => queryClient.invalidateQueries(['appUsers']),
  });

  const deleteUserMutation = useMutation({
    mutationFn: (id) => base44.entities.AppUser.delete(id),
    onSuccess: () => queryClient.invalidateQueries(['appUsers']),
  });

  const createOperatorMutation = useMutation({
    mutationFn: (data) => base44.entities.Operator.create(data),
    onSuccess: () => queryClient.invalidateQueries(['operators']),
  });

  const deleteOperatorMutation = useMutation({
    mutationFn: (id) => base44.entities.Operator.delete(id),
    onSuccess: () => queryClient.invalidateQueries(['operators']),
  });

  const updateStoreSettingsMutation = useMutation({
    mutationFn: async (data) => {
      if (storeSettings?.id) {
        return base44.entities.StoreSettings.update(storeSettings.id, data);
      } else {
        return base44.entities.StoreSettings.create({ ...data, storeCode: STORE_CODE });
      }
    },
    onSuccess: () => queryClient.invalidateQueries(['storeSettings']),
  });

  const createExpenseMutation = useMutation({
    mutationFn: (data) => base44.entities.Expense.create(data),
    onSuccess: () => queryClient.invalidateQueries(['expenses']),
  });

  // Handlers
  const handleLogin = () => {
    if (appUsers.length === 0) {
      alert("Sedang memuat data...");
      return;
    }
    const user = appUsers.find(u => u.pin === inputPin);
    if (user) {
      setCurrentUser(user);
      setInputPin('');
      if (user.role === 'cashier') {
        setActiveTab('billiard');
        if (!activeShift) setShowShiftModal(true);
      } else {
        setActiveTab('dashboard');
      }
    } else {
      alert("PIN Salah!");
      setInputPin('');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem(USER_KEY);
    setCart([]);
    setShowMobileCart(false);
  };

  const handleStartShift = (name, cash) => {
    const newShift = { operatorName: name, startTime: Date.now(), startCash: cash };
    setActiveShift(newShift);
    localStorage.setItem(SHIFT_KEY, JSON.stringify(newShift));
    setShowShiftModal(false);
  };

  const handleEndShift = () => {
    localStorage.removeItem(SHIFT_KEY);
    setActiveShift(null);
    setShowShiftModal(false);
  };

  const addToCartProduct = (product, price, variantType) => {
    if (!product.isRecipe && (product.stock || 0) <= 0) {
      alert("Stok Habis!");
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => 
        item.itemType === 'product' && 
        item.productId === product.id && 
        item.variantType === variantType
      );
      if (existing) {
        return prev.map(item => item === existing ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { 
        itemType: 'product',
        productId: product.id, 
        name: product.name + (variantType ? ` (${variantType})` : ''), 
        price: price, 
        quantity: 1,
        variantType,
        isRecipe: product.isRecipe
      }];
    });
  };

  const addToCartTable = (table, duration) => {
    const exists = cart.find(item => item.itemType === 'table' && item.tableId === table.id);
    if (exists) {
      alert("Meja sudah di keranjang.");
      return;
    }
    const isTopup = table.status === 'occupied';
    const price = (duration / 60) * (table.costPerHour || 0);
    const itemName = isTopup 
      ? `Topup ${table.name} (+${duration} Menit)`
      : `Sewa ${table.name} (${duration} Menit)`;
    setCart(prev => [...prev, {
      itemType: 'table',
      tableId: table.id,
      name: itemName,
      price: price,
      quantity: 1,
      duration: duration
    }]);
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
    if (cart.length <= 1) setShowMobileCart(false);
  };

  const handleUpdateTable = async (id, data) => {
    if (id) {
      await updateTableMutation.mutateAsync({ id, data });
    } else {
      await createTableMutation.mutateAsync(data);
    }
  };

  // Calculate alerts
  const lowStockProductsCount = products.filter(p => !p.isRecipe && (p.stock || 0) <= 10).length;
  const lowStockIngredientsCount = ingredients.filter(i => (i.stock || 0) <= 100).length;
  const totalAlerts = lowStockProductsCount + lowStockIngredientsCount;

  const activeOperatorName = activeShift ? activeShift.operatorName : currentUser?.name;

  // Login Screen
  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="ios-card w-full max-w-sm text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Zyra POS</h1>
          <p className="text-sm text-gray-500 mb-6">Kode Toko: {STORE_CODE}</p>
          
          <div className="flex justify-center mb-6">
            <input 
              type="password" 
              className="text-center text-3xl tracking-[0.8em] bg-transparent border-b-2 border-gray-300 w-full focus:outline-none focus:border-blue-500 text-gray-900 py-2"
              value={inputPin}
              readOnly
              placeholder="****"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 mb-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button 
                key={num} 
                onClick={() => setInputPin(prev => prev + num)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-900 text-lg font-semibold py-3 rounded-xl active:scale-95 transition"
              >
                {num}
              </button>
            ))}
            <button 
              onClick={() => setInputPin(prev => prev.slice(0, -1))}
              className="bg-gray-100 hover:bg-red-100 text-red-500 text-lg font-semibold py-3 rounded-xl active:scale-95 transition"
            >
              ⌫
            </button>
            <button 
              onClick={() => setInputPin(prev => prev + '0')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-900 text-lg font-semibold py-3 rounded-xl active:scale-95 transition"
            >
              0
            </button>
            <button 
              onClick={handleLogin}
              className="ios-btn text-lg font-semibold py-3 rounded-xl active:scale-95 transition"
            >
              ➜
            </button>
          </div>
          
          {/* Info login disembunyikan, data tetap ada di database */}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans app-container">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-16 lg:w-56 bg-white border-r border-gray-100 flex-col justify-between shrink-0 transition-all">
        <div>
          <div className="p-4 flex items-center justify-center lg:justify-start gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center font-bold text-white text-lg shadow-lg">Z</div>
            <span className="font-semibold text-base hidden lg:block text-gray-900">Zyra POS</span>
          </div>
          
          <nav className="flex flex-col gap-1 px-2 mt-2">
            {currentUser.role === 'admin' && (
              <SidebarItem icon={<LayoutDashboard />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
            )}
            <SidebarItem icon={<Target />} label="Billiard" active={activeTab === 'billiard'} onClick={() => setActiveTab('billiard')} />
            <SidebarItem icon={<Coffee />} label="Cafe" active={activeTab === 'cafe'} onClick={() => setActiveTab('cafe')} />
            <SidebarItem icon={<Receipt />} label="Riwayat" active={activeTab === 'history'} onClick={() => setActiveTab('history')} />
            
            {currentUser.role === 'cashier' && (
              <SidebarItem icon={<DollarSign />} label="Pengeluaran" active={false} onClick={() => setShowExpenseModal(true)} />
            )}
            
            <SidebarItem icon={<Printer />} label="Printer" active={false} onClick={() => setShowPrinterModal(true)} />
            
            {currentUser.role === 'admin' && (
              <>
                <div className="my-2 border-t border-gray-100 mx-2" />
                <SidebarItem icon={<Package />} label="Inventory" active={activeTab === 'inventory'} onClick={() => setActiveTab('inventory')} badge={totalAlerts > 0 ? totalAlerts : undefined} />
                <SidebarItem icon={<Settings />} label="Setting" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
              </>
            )}
          </nav>
        </div>
        
        <div className="p-3 border-t border-gray-100">
          <div 
            className="flex flex-col lg:flex-row items-center gap-2 mb-3 px-2 cursor-pointer hover:bg-gray-50 p-2 rounded-xl transition"
            onClick={() => { if (currentUser.role === 'cashier') setShowShiftModal(true); }}
          >
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white shadow-sm ${activeShift ? 'bg-gradient-to-r from-green-400 to-emerald-500' : (currentUser.role === 'admin' ? 'bg-gradient-to-r from-purple-500 to-purple-600' : 'bg-gray-400')}`}>
              <Users size={12} />
            </div>
            <div className="hidden lg:block overflow-hidden">
              <p className="text-xs font-medium truncate flex items-center gap-1 text-gray-900">
                {activeOperatorName}
                {currentUser.role === 'cashier' && <span className="text-[9px] bg-gray-100 px-1 rounded border border-gray-200">Ganti</span>}
              </p>
              <p className="text-[10px] text-gray-500 capitalize">{currentUser.role === 'admin' ? 'Owner' : 'Kasir'}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center justify-center lg:justify-start gap-2 p-2 rounded-xl text-red-500 hover:bg-red-50 transition text-sm">
            <LogOut size={16} />
            <span className="hidden lg:block">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50 relative w-full flex flex-col">
        {/* Header */}
        <div className="navbar sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div>
            <h1 className="text-sm font-semibold text-gray-900 capitalize flex items-center gap-1.5">
              {activeTab === 'billiard' ? <Target className="text-blue-500" size={14} /> : 
               activeTab === 'cafe' ? <Coffee className="text-orange-500" size={14} /> : 
               activeTab === 'dashboard' ? <LayoutDashboard className="text-blue-500" size={14} /> : null}
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p className="text-[10px] text-gray-400 hidden sm:block">
              {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <p className="text-[9px] text-gray-400">Operator</p>
              <p className="font-medium text-purple-600 text-xs">{activeOperatorName}</p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-2.5 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center gap-1 text-xs font-medium transition"
              title="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center gap-1.5 text-xs font-medium transition border border-red-200"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-3 pb-20 md:p-4 md:pb-4 flex-1">
          {activeTab === 'dashboard' && <DashboardScreen transactions={transactions} />}
          {activeTab === 'billiard' && (
            <BilliardScreen 
              tables={tables} 
              onAddToCart={addToCartTable} 
              isAdmin={currentUser.role === 'admin'}
              onUpdateTable={handleUpdateTable}
              onDeleteTable={(id) => deleteTableMutation.mutate(id)}
              onOpenCafe={() => setActiveTab('cafe')}
            />
          )}
          {activeTab === 'cafe' && <CafeScreen products={products} onAddToCart={addToCartProduct} />}
          {activeTab === 'history' && <TransactionHistoryScreen transactions={transactions} />}
          {activeTab === 'inventory' && currentUser.role === 'admin' && (
            <InventoryScreen 
              products={products} 
              ingredients={ingredients}
              masterStocks={masterStocks}
              onCreateProduct={(data) => createProductMutation.mutate(data)}
              onUpdateProduct={(id, data) => updateProductMutation.mutate({ id, data })}
              onDeleteProduct={(id) => deleteProductMutation.mutate(id)}
              onCreateIngredient={(data) => createIngredientMutation.mutate(data)}
              onUpdateIngredient={(id, data) => updateIngredientMutation.mutate({ id, data })}
              onDeleteIngredient={(id) => deleteIngredientMutation.mutate(id)}
              onCreateMasterStock={(data) => createMasterStockMutation.mutate(data)}
              onUpdateMasterStock={(id, data) => updateMasterStockMutation.mutate({ id, data })}
              onDeleteMasterStock={(id) => deleteMasterStockMutation.mutate(id)}
            />
          )}
          {activeTab === 'settings' && currentUser.role === 'admin' && (
            <SettingsScreen 
              users={appUsers} 
              operators={operators}
              storeSettings={storeSettings}
              tables={tables}
              onCreateUser={(data) => createUserMutation.mutate(data)}
              onUpdateUser={(id, data) => updateUserMutation.mutate({ id, data })}
              onDeleteUser={(id) => deleteUserMutation.mutate(id)}
              onCreateOperator={(data) => createOperatorMutation.mutate(data)}
              onDeleteOperator={(id) => deleteOperatorMutation.mutate(id)}
              onUpdateStoreSettings={(data) => updateStoreSettingsMutation.mutate(data)}
              onUpdateTable={handleUpdateTable}
              onDeleteTable={(id) => deleteTableMutation.mutate(id)}
            />
          )}
        </div>
      </main>

      {/* Cart Sidebar - Desktop */}
      {(activeTab === 'billiard' || activeTab === 'cafe') && (
        <CartDrawer 
          cart={cart} 
          onRemove={removeFromCart} 
          onCheckout={() => setIsCheckoutOpen(true)} 
        />
      )}

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around p-1.5 z-40 pb-safe shadow-lg navbar">
        {currentUser.role === 'admin' && (
          <MobileNavItem icon={<LayoutDashboard />} label="Dash" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
        )}
        <MobileNavItem icon={<Target />} label="Billiard" active={activeTab === 'billiard'} onClick={() => setActiveTab('billiard')} />
        <MobileNavItem icon={<Coffee />} label="Cafe" active={activeTab === 'cafe'} onClick={() => setActiveTab('cafe')} />
        
        {currentUser.role === 'admin' ? (
          <>
            <MobileNavItem icon={<Package />} label="Gudang" active={activeTab === 'inventory'} onClick={() => setActiveTab('inventory')} />
            <MobileNavItem icon={<Settings />} label="Admin" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
          </>
        ) : (
          <>
            <MobileNavItem icon={<Receipt />} label="Riwayat" active={activeTab === 'history'} onClick={() => setActiveTab('history')} />
            <MobileNavItem icon={<DollarSign />} label="Keluar" active={false} onClick={() => setShowExpenseModal(true)} />
          </>
        )}
      </div>

      {/* Mobile Cart FAB */}
      {(activeTab === 'billiard' || activeTab === 'cafe') && cart.length > 0 && (
        <button 
          onClick={() => setShowMobileCart(true)}
          className="lg:hidden fixed bottom-16 right-3 ios-btn p-3 rounded-full shadow-lg z-30 flex items-center gap-1.5"
        >
          <ShoppingCart size={10} />
          <span className="font-semibold text-sm">{cart.length}</span>
        </button>
      )}

      {/* Mobile Cart Drawer */}
      {showMobileCart && (
        <CartDrawer 
          cart={cart} 
          onRemove={removeFromCart} 
          onCheckout={() => { setShowMobileCart(false); setIsCheckoutOpen(true); }} 
          onClose={() => setShowMobileCart(false)}
          isMobile={true}
        />
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal 
          cart={cart}
          currentUser={currentUser}
          products={products}
          ingredients={ingredients}
          tables={tables}
          activeOperator={activeShift?.operatorName}
          onClose={() => setIsCheckoutOpen(false)}
          onSuccess={() => {
            setIsCheckoutOpen(false);
            setCart([]);
            setShowMobileCart(false);
            queryClient.invalidateQueries();
          }}
          onCreateTransaction={(data) => createTransactionMutation.mutateAsync(data)}
          onUpdateTable={(id, data) => updateTableMutation.mutateAsync({ id, data })}
          onUpdateProduct={(id, data) => updateProductMutation.mutateAsync({ id, data })}
          onUpdateIngredient={(id, data) => updateIngredientMutation.mutateAsync({ id, data })}
          onUpdateMasterStock={(id, data) => updateMasterStockMutation.mutateAsync({ id, data })}
        />
      )}

      {/* Shift Modal */}
      {showShiftModal && (
        <ShiftModal 
          activeShift={activeShift}
          transactions={transactions}
          expenses={expenses}
          operators={operators}
          onStartShift={handleStartShift}
          onEndShift={handleEndShift}
          onClose={() => {
            if (activeShift) setShowShiftModal(false);
            else handleLogout();
          }}
        />
      )}

      {/* Expense Modal */}
      {showExpenseModal && (
        <ExpenseModal
          operatorName={activeOperatorName}
          onClose={() => setShowExpenseModal(false)}
          onSave={(data) => createExpenseMutation.mutate(data)}
        />
      )}

      {/* Printer Settings Modal */}
      {showPrinterModal && (
        <PrinterSettingsModal onClose={() => setShowPrinterModal(false)} />
      )}
    </div>
  );
}