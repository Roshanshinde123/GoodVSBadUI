import React from 'react';
import { Eye, FileText, Award, Shield } from 'lucide-react';
import ProductImage from './ProductImage';

export default function ProductCard({ product, onViewDetails, onRequestQuote }) {
  return (
    <div className="group bg-white rounded-xl border border-surface-border shadow-subtle hover:shadow-card hover:border-secondary/40 transition-all duration-200 flex flex-col h-full overflow-hidden">
      {/* Product Image & Badges */}
      <div className="relative overflow-hidden">
        <ProductImage 
          type={product.svgType} 
          name={product.name} 
        />

        {/* Badge (e.g. Fast Shipping, Most Popular, etc.) */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/95 text-primary shadow-xs border border-surface-border backdrop-blur-xs">
              <Award className="w-3 h-3 text-secondary" />
              <span>{product.badge}</span>
            </span>
          </div>
        )}

        {/* Quick Lead Equiv / Spec Tag */}
        {product.leadEquiv && (
          <div className="absolute bottom-3 right-3">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-dark/80 text-white backdrop-blur-xs">
              <Shield className="w-3 h-3 text-accent" />
              <span>{product.leadEquiv}</span>
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-1">
        {/* Category & SKU */}
        <div className="flex items-center justify-between text-xs text-muted mb-1.5">
          <span className="font-semibold text-secondary uppercase tracking-wider text-[11px]">
            {product.category}
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            {product.sku}
          </span>
        </div>

        {/* Product Title */}
        <h3 className="font-bold text-dark text-base leading-snug group-hover:text-secondary transition-colors mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-muted leading-relaxed mb-4 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Key Feature bullet tags */}
        <div className="mt-auto pt-3 border-t border-surface-border/60">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.features?.slice(0, 2).map((feat, i) => (
              <span key={i} className="text-[11px] text-slate-600 bg-surface-alt px-2 py-0.5 rounded border border-surface-border/50 truncate max-w-full">
                • {feat}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="inline-flex items-center justify-center gap-1.5 border border-surface-border hover:border-secondary hover:bg-surface-alt text-dark hover:text-secondary font-semibold text-xs py-2 px-2.5 rounded-lg transition-all"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Details</span>
            </button>

            <button
              type="button"
              onClick={() => onRequestQuote(product)}
              className="inline-flex items-center justify-center gap-1.5 bg-secondary hover:bg-secondary-dark text-white font-semibold text-xs py-2 px-2.5 rounded-lg shadow-2xs hover:shadow-subtle transition-all active:scale-[0.98]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Quote</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
