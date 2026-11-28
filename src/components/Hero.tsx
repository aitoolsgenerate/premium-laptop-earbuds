import React, { useState } from 'react';
import { ArrowRight, Headphones, Laptop } from 'lucide-react';

interface HeroProps {
  onSelectCollection: (category: 'earbuds' | 'laptops') => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectCollection }) => {
  const [heroEarbudError, setHeroEarbudError] = useState(false);
  const [heroLaptopError, setHeroLaptopError] = useState(false);

  const scrollToCatalog = (category: 'earbuds' | 'laptops') => {
    onSelectCollection(category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#1D4ED8] mb-3">
                Waseem Electronics · Audio &amp; Computing
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
                Wireless Earbuds &amp; Certified Business Laptops
              </h1>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                Shop signature wireless earbuds priced from Rs. 3,000 to Rs. 5,000, alongside tested HP, Dell, and Lenovo laptops starting at Rs. 45,000.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToCatalog('earbuds')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Shop Earbuds</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCatalog('laptops')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Browse Laptops</span>
                </button>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-slate-500">Earbuds Range</p>
                <p className="font-mono-tabular text-sm sm:text-base font-semibold text-slate-900 mt-0.5">
                  Rs. 3,000 – 5,000
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Laptops Range</p>
                <p className="font-mono-tabular text-sm sm:text-base font-semibold text-slate-900 mt-0.5">
                  Rs. 45k – 80k
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Checking Warranty</p>
                <p className="font-mono-tabular text-sm sm:text-base font-semibold text-slate-900 mt-0.5">
                  Up to 6 Months
                </p>
              </div>
            </div>
          </div>

          {/* Right Media Showcase */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            <div className="sm:col-span-12 bg-[#F1F5F9] border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="px-5 pt-4 flex items-center justify-between text-xs text-slate-600">
                <span className="font-semibold text-slate-900">
                  Wireless Audio Collection
                </span>
                <span className="font-mono-tabular">
                  Rs. 3,000 · Rs. 4,000 · Rs. 5,000
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-center min-h-[190px] sm:min-h-[220px]">
                {!heroEarbudError ? (
                  <img
                    src="/products/hero-earbuds.png"
                    alt="Waseem Electronics Wireless Earbuds Collection"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroEarbudError(true)}
                    className="w-full max-h-[210px] object-contain rounded-lg"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-slate-400">
                    <Headphones className="w-10 h-10 mb-2" />
                    <span className="text-sm font-medium text-slate-600">
                      Wireless Earbuds Lineup
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="sm:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4">
              <div className="w-28 h-20 shrink-0 bg-white flex items-center justify-center">
                {!heroLaptopError ? (
                  <img
                    src="/products/hero-laptop.png"
                    alt="HP, Dell and Lenovo Business Laptops"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroLaptopError(true)}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <Laptop className="w-8 h-8 text-slate-400" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  HP · Dell · Lenovo
                </p>
                <p className="font-display text-sm font-semibold text-slate-900 mt-0.5">
                  Imported A+ Laptops
                </p>
                <p className="font-mono-tabular text-xs text-[#1D4ED8] font-medium mt-1">
                  Rs. 45,000 / 46,000 / 47,000 / 65,000 / 80,000
                </p>
              </div>
            </div>

            <div className="sm:col-span-5 bg-[#0F172A] text-white rounded-xl p-4 flex flex-col justify-between">
              <p className="text-xs text-slate-400">Direct Store Dispatch</p>
              <p className="font-display text-base font-semibold leading-snug mt-1">
                Verified hardware checked before shipping.
              </p>
              <button
                type="button"
                onClick={() => scrollToCatalog('laptops')}
                className="mt-3 text-left text-xs font-semibold text-blue-300 hover:text-blue-200 transition-colors inline-flex items-center gap-1"
              >
                <span>Explore Laptop Stock</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
