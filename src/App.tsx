import React, { useEffect, useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WarrantyAndContact } from './components/WarrantyAndContact';
import { Footer } from './components/Footer';
import { PRODUCTS, formatPKR } from './data/products';
import { CartItem, OrderRecord, Product } from './types';

type FilterTab = 'all' | 'earbuds' | 'HP' | 'Dell' | 'Lenovo' | 'laptops';
type PriceTier = 'all' | '3000-5000' | '45000-47000' | '65000-80000';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CART_STORAGE_KEY = 'waseem_electronics_cart_v1';
const ORDERS_STORAGE_KEY = 'waseem_electronics_orders_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [priceTier, setPriceTier] = useState<PriceTier>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const handleAddToCart = (
    product: Product,
    quantity = 1,
    color?: string
  ) => {
    const resolvedColor = color || product.colors?.[0];
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === resolvedColor
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, quantity, selectedColor: resolvedColor }];
    });
    setToastMessage(`Added ${product.name} (${formatPKR(product.price)}) to cart`);
  };

  const handleUpdateQuantity = (
    productId: string,
    color: string | undefined,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedColor === color) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, color: string | undefined) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.selectedColor === color)
      )
    );
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (activeTab === 'earbuds' && p.category !== 'earbuds') return false;
      if (activeTab === 'laptops' && p.category !== 'laptops') return false;
      if (
        (activeTab === 'HP' || activeTab === 'Dell' || activeTab === 'Lenovo') &&
        p.brand !== activeTab
      ) {
        return false;
      }

      if (priceTier === '3000-5000' && (p.price < 3000 || p.price > 5000)) {
        return false;
      }
      if (priceTier === '45000-47000' && (p.price < 45000 || p.price > 47000)) {
        return false;
      }
      if (priceTier === '65000-80000' && (p.price < 65000 || p.price > 80000)) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${p.name} ${p.brand} ${p.shortSpec} ${p.category} ${p.price}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [activeTab, priceTier, sortBy, searchQuery]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigateCategory = (cat: 'all' | 'earbuds' | 'laptops') => {
    setActiveTab(cat);
    setPriceTier('all');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onNavigateCategory={handleNavigateCategory}
      />

      <main className="flex-1">
        <Hero onSelectCollection={(cat) => handleNavigateCategory(cat)} />

        {/* Featured Product Catalog Section */}
        <section
          id="catalog"
          className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#1D4ED8]">
                Official Store Catalog
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Earbuds &amp; Laptops Inventory
              </h2>
            </div>
            <p className="font-mono-tabular text-xs text-slate-500">
              Showing {filteredProducts.length} of {PRODUCTS.length} items
            </p>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Segmented Category Tabs */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
              {(
                [
                  { id: 'all', label: 'All Items' },
                  { id: 'earbuds', label: 'Earbuds' },
                  { id: 'laptops', label: 'All Laptops' },
                  { id: 'HP', label: 'HP' },
                  { id: 'Dell', label: 'Dell' },
                  { id: 'Lenovo', label: 'Lenovo' },
                ] as { id: FilterTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search, Price Tier & Sort */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:flex-initial min-w-[210px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search model, spec, brand..."
                  aria-label="Search products"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              <select
                value={priceTier}
                onChange={(e) => setPriceTier(e.target.value as PriceTier)}
                aria-label="Filter by price tier"
                className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="all">All Price Tiers</option>
                <option value="3000-5000">Earbuds: Rs. 3,000 – 5,000</option>
                <option value="45000-47000">Laptops: Rs. 45,000 – 47,000</option>
                <option value="65000-80000">Laptops: Rs. 65,000 – 80,000</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* 3-Column Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 bg-white border border-slate-200 rounded-xl p-12 text-center">
              <p className="font-display text-base font-semibold text-slate-900">
                No matching products found
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try clearing your search or selecting another brand or price tier.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setPriceTier('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onQuickView={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          )}
        </section>

        <WarrantyAndContact orders={orders} />
      </main>

      <Footer onSelectCategory={handleNavigateCategory} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Non-intrusive Cart Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-lg border border-slate-700 flex items-center gap-3 text-xs font-medium">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-blue-300 hover:text-blue-200 font-semibold underline ml-1 whitespace-nowrap"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
