import React, { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateCategory: (category: 'all' | 'earbuds' | 'laptops') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onNavigateCategory,
}) => {
  const [bannerVisible, setBannerVisible] = useState(true);

  const handleCatalogJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    category: 'all' | 'earbuds' | 'laptops'
  ) => {
    e.preventDefault();
    onNavigateCategory(category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {bannerVisible && (
        <div className="bg-[#0F172A] text-slate-100 h-9 px-4 flex items-center justify-center relative text-xs font-medium tracking-wide">
          <p className="truncate pr-8">
            Cash on Delivery Nationwide · 3-Day Replacement &amp; 3-Month Checking Warranty
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          Waseem Electronics
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a
            href="#catalog"
            onClick={(e) => handleCatalogJump(e, 'all')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            All Products
          </a>
          <a
            href="#catalog"
            onClick={(e) => handleCatalogJump(e, 'earbuds')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Earbuds
          </a>
          <a
            href="#catalog"
            onClick={(e) => handleCatalogJump(e, 'laptops')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Laptops
          </a>
          <a
            href="#warranty"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Warranty
          </a>
          <a
            href="#contact"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            <span className="font-mono-tabular">({cartCount})</span>
          </button>
        </div>
      </header>
    </div>
  );
};
