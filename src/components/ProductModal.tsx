import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, Truck, X } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, color?: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedColor(product.colors?.[0]);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedColor);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider font-medium text-slate-500">
            {product.brand} ·{' '}
            {product.category === 'earbuds' ? 'Wireless Audio' : 'Laptop'}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Gallery */}
          <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex items-center justify-center min-h-[240px]">
            <ProductImage
              src={product.image}
              alt={product.name}
              category={product.category}
              brand={product.brand}
              loading="eager"
              className="max-h-56 w-auto object-contain"
            />
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-7 flex flex-col gap-5">
            <div>
              <h2
                id="modal-product-title"
                className="font-display text-2xl font-bold text-slate-900"
              >
                {product.name}
              </h2>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-mono-tabular text-2xl font-bold text-[#1D4ED8]">
                  {formatPKR(product.price)}
                </span>
                <span className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>In Stock</span>
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Finish / Variant
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                        selectedColor === color
                          ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications */}
            <div className="border-t border-b border-slate-200 py-4">
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2.5">
                Specifications
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="flex justify-between sm:block">
                    <dt className="text-slate-500">{key}</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Quantity + CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-slate-300 rounded-lg">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-slate-600 hover:text-slate-900"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-mono-tabular px-3 text-sm font-semibold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2.5 text-slate-600 hover:text-slate-900"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
              >
                Add to Cart · {formatPKR(product.price * quantity)}
              </button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-slate-700" />
                <span>{product.warranty}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-slate-700" />
                <span>Cash on Delivery Nationwide</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
