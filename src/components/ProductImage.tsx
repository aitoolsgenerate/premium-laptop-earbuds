import React, { useEffect, useState } from 'react';
import { Headphones, Laptop } from 'lucide-react';
import { ProductCategory } from '../types';
import { resolveAssetUrl } from '../data/products';

interface ProductImageProps {
  src: string;
  alt: string;
  category: ProductCategory;
  brand?: string;
  className?: string;
  fallbackClassName?: string;
  loading?: 'lazy' | 'eager';
  compact?: boolean;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  category,
  brand,
  className = 'max-h-full max-w-full object-contain',
  fallbackClassName = 'w-full h-full rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/70 flex flex-col items-center justify-center text-slate-400 p-3 text-center',
  loading = 'lazy',
  compact = false,
}) => {
  const resolvedSrc = resolveAssetUrl(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={fallbackClassName}
      >
        <div
          className={`rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 shadow-2xs ${
            compact ? 'w-9 h-9' : 'w-12 h-12 mb-2'
          }`}
        >
          {category === 'earbuds' ? (
            <Headphones className={compact ? 'w-4 h-4' : 'w-6 h-6'} />
          ) : (
            <Laptop className={compact ? 'w-4 h-4' : 'w-6 h-6'} />
          )}
        </div>
        {!compact && (
          <>
            <span className="text-xs font-semibold text-slate-600 line-clamp-1">
              {brand ? `${brand} · ` : ''}
              {category === 'earbuds' ? 'Wireless Earbuds' : 'Business Laptop'}
            </span>
            <span className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
              {alt}
            </span>
          </>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
