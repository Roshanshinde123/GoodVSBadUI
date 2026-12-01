import React from 'react';
import { X, CheckCircle2, Shield, Phone, FileText, Package, ArrowRight, Award } from 'lucide-react';
import ProductImage from './ProductImage';
import { COMPANY_INFO } from '../data/products';

export default function ProductDetailModal({ product, isOpen, onClose, onRequestQuote }) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-dark/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-surface-border text-dark animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-muted hover:text-dark hover:bg-surface-alt transition-colors z-10"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Visual & Badges */}
          <div className="space-y-4">
            <div className="border border-surface-border rounded-xl overflow-hidden bg-surface-alt">
              <ProductImage type={product.svgType} name={product.name} className="aspect-square" />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-secondary/10 text-secondary border border-secondary/20">
                {product.category}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-accent/10 text-accent-dark border border-accent/20">
                {product.leadEquiv}
              </span>
              {product.badge && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  <span>{product.badge}</span>
                </span>
              )}
            </div>

            <div className="bg-surface-alt rounded-xl p-4 border border-surface-border text-xs space-y-2">
              <div className="flex items-center justify-between text-muted">
                <span>Catalog Item Number:</span>
                <span className="font-mono font-bold text-dark">{product.sku}</span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span>Procurement Status:</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Active in PNWX Catalog
                </span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span>Institutional PO:</span>
                <span className="font-medium text-dark">Net 30 / Credit Card</span>
              </div>
            </div>
          </div>

          {/* Right Column: Descriptions & Specs */}
          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-secondary">
                {product.category}
              </p>
              <h2 className="text-2xl font-bold text-primary mt-1 leading-snug">
                {product.name}
              </h2>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Key Clinical & QA Advantages */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-dark mb-2.5 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-accent" />
                <span>Key Product Advantages</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-dark">
                {product.features?.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specifications Table */}
            {product.specs && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-dark mb-2 flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-secondary" />
                  <span>Technical Specifications</span>
                </h3>
                <div className="bg-surface-alt rounded-lg border border-surface-border divide-y divide-surface-border text-xs">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="px-3 py-2 flex justify-between gap-4">
                      <span className="font-medium text-muted">{key}</span>
                      <span className="text-dark font-semibold text-right">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(product);
                }}
                className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-dark text-white font-semibold py-3 px-6 rounded-xl shadow-subtle hover:shadow-card transition-all active:scale-[0.98]"
              >
                <FileText className="w-4 h-4" />
                <span>Request a Quote for this Item</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <div className="flex items-center justify-between text-xs text-muted px-1">
                <span>Need immediate verification?</span>
                <a 
                  href={`tel:${COMPANY_INFO.contact.phone.replace(/-/g, '')}`}
                  className="text-secondary hover:underline font-semibold flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" />
                  <span>Direct: {COMPANY_INFO.contact.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
