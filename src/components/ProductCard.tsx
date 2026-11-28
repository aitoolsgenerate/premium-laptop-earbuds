import React, { useState } from 'react';
import { Headphones, Laptop, Plus } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Product Image Surface (~65% visual height, pure white backdrop) */}
      <button
        type="button"
        onClick={() => onQuickView(product)}
        aria-label={`View details for ${product.name}`}
        className="relative w-full h-56 bg-white border-b border-slate-100 p-5 flex items-center justify-center overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8]"
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full rounded-lg bg-slate-50 flex flex-col items-center justify-center text-slate-400">
            {product.category === 'earbuds' ? (
              <Headphones className="w-10 h-10 mb-2" />
            ) : (
              <Laptop className="w-10 h-10 mb-2" />
            )}
            <span className="text-xs font-medium text-slate-500">
              {product.brand}
            </span>
          </div>
        )}
      </button>

      {/* Product Metadata & Actions */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-slate-500">
            <span>
              {product.brand} ·{' '}
              {product.category === 'earbuds' ? 'Earbuds' : 'Laptop'}
            </span>
            {product.tag && (
              <span className="text-[#1D4ED8] font-semibold">{product.tag}</span>
            )}
          </div>

          <h3 className="font-display text-base font-semibold text-slate-900 mt-1.5 leading-snug">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="text-left hover:text-[#1D4ED8] transition-colors"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-xs text-slate-500 mt-1 line-clamp-1">
            {product.shortSpec}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <p className="font-mono-tabular text-base font-bold text-slate-900">
              {formatPKR(product.price)}
            </p>
            <p className="text-[11px] text-slate-500">{product.warranty}</p>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
};
