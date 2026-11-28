import React from 'react';

interface FooterProps {
  onSelectCategory: (category: 'all' | 'earbuds' | 'laptops') => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const jumpTo = (cat: 'all' | 'earbuds' | 'laptops') => {
    onSelectCategory(cat);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold text-white">
              Waseem Electronics
            </p>
            <p className="text-sm text-slate-400 mt-2 max-w-sm leading-relaxed">
              Your trusted destination for genuine wireless earbuds and tested HP, Dell, and Lenovo business and performance laptops.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Catalog
            </p>
            <button
              type="button"
              onClick={() => jumpTo('all')}
              className="block text-slate-300 hover:text-white transition-colors"
            >
              All Products
            </button>
            <button
              type="button"
              onClick={() => jumpTo('earbuds')}
              className="block text-slate-300 hover:text-white transition-colors"
            >
              Wireless Earbuds (Rs. 3k – 5k)
            </button>
            <button
              type="button"
              onClick={() => jumpTo('laptops')}
              className="block text-slate-300 hover:text-white transition-colors"
            >
              HP, Dell &amp; Lenovo Laptops
            </button>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Showroom &amp; Dispatch
            </p>
            <p className="text-slate-300">
              Waseem Electronics Center, Gulberg III, Lahore
            </p>
            <p className="font-mono-tabular text-slate-400">
              Mon – Sat · 11:00 AM – 9:00 PM
            </p>
            <p className="text-slate-400">support@waseemelectronics.pk</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Waseem Electronics. All rights reserved.</p>
          <p>Cash on Delivery · 3-Day Replacement · 3-Month Checking Warranty</p>
        </div>
      </div>
    </footer>
  );
};
