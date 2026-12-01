import React, { useState, useEffect } from 'react';
import { X, CheckCircle, FileText, Building2, User, Mail, Phone, Hash, MessageSquare, AlertCircle } from 'lucide-react';
import { PRODUCTS, COMPANY_INFO } from '../data/products';

export default function QuoteModal({ isOpen, onClose, initialProduct = null }) {
  const [formData, setFormData] = useState({
    productName: '',
    productId: '',
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    quantity: '1',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [quoteRef, setQuoteRef] = useState('');

  useEffect(() => {
    if (initialProduct) {
      setFormData((prev) => ({
        ...prev,
        productName: initialProduct.name,
        productId: initialProduct.id,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        productName: PRODUCTS[0]?.name || '',
        productId: PRODUCTS[0]?.id || '',
      }));
    }
    setErrors({});
    setSubmitted(false);
  }, [initialProduct, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Contact name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required for quote verification';
    if (!formData.organization.trim()) newErrors.organization = 'Facility or company name is required';
    if (!formData.quantity || parseInt(formData.quantity, 10) < 1) newErrors.quantity = 'Quantity must be at least 1';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const generatedId = `RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
      setQuoteRef(generatedId);
      setSubmitted(true);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-dark/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-surface-border text-dark animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-5 right-5 p-2 rounded-full text-muted hover:text-dark hover:bg-surface-alt transition-colors"
          aria-label="Close quote modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50/50">
              <CheckCircle className="w-10 h-10" />
            </div>
            
            <h3 className="text-2xl font-bold text-primary">Quote Request Submitted</h3>
            <p className="text-muted text-sm max-w-md mx-auto">
              Thank you, <span className="font-semibold text-dark">{formData.fullName}</span>. Your request has been assigned reference ID:
            </p>

            <div className="bg-surface-alt border border-secondary/30 rounded-xl py-3 px-6 inline-block font-mono font-bold text-lg text-secondary">
              {quoteRef}
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-left text-slate-600 space-y-2 max-w-md mx-auto">
              <p className="font-semibold text-dark text-sm border-b pb-1">Request Summary:</p>
              <p><span className="font-medium">Item:</span> {formData.productName}</p>
              <p><span className="font-medium">Quantity:</span> {formData.quantity}</p>
              <p><span className="font-medium">Facility:</span> {formData.organization}</p>
              <p><span className="font-medium">Delivery Notice:</span> A PNWX technical imaging representative will review availability and dispatch formal pricing to <strong className="text-dark">{formData.email}</strong> within 1 business day.</p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={resetAndClose}
                className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors"
              >
                Done
              </button>
              <a
                href={`tel:${COMPANY_INFO.contact.tollFree.replace(/-/g, '')}`}
                className="inline-flex items-center justify-center gap-1.5 border border-surface-border hover:bg-surface-alt text-dark font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-secondary" />
                <span>Call Expedited: {COMPANY_INFO.contact.tollFree}</span>
              </a>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-primary">Request an Equipment Quote</h2>
            </div>
            <p className="text-sm text-muted mb-6">
              Official institutional pricing for hospitals, imaging centers, and private practices.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Product Selection */}
              <div>
                <label className="block text-xs font-semibold text-dark mb-1">
                  Selected Equipment / Item <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  className="w-full text-sm bg-surface-alt border border-surface-border rounded-lg px-3 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                >
                  {PRODUCTS.map((prod) => (
                    <option key={prod.id} value={prod.name}>
                      {prod.name} ({prod.sku})
                    </option>
                  ))}
                  <option value="Custom X-Ray Parts / Special Request">Custom X-Ray Parts / Special Request</option>
                </select>
              </div>

              {/* Two-column inputs: Name & Organization */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Dr. Jane Smith / Tech Lead"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full text-sm bg-surface-alt border rounded-lg pl-9 pr-3 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 ${
                        errors.fullName ? 'border-rose-400 ring-1 ring-rose-300' : 'border-surface-border'
                      }`}
                    />
                  </div>
                  {errors.fullName && <p className="text-rose-600 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Facility / Clinic Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="e.g. Cascade Regional Hospital"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className={`w-full text-sm bg-surface-alt border rounded-lg pl-9 pr-3 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 ${
                        errors.organization ? 'border-rose-400 ring-1 ring-rose-300' : 'border-surface-border'
                      }`}
                    />
                  </div>
                  {errors.organization && <p className="text-rose-600 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.organization}</p>}
                </div>
              </div>

              {/* Two-column inputs: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      placeholder="name@hospital.org"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full text-sm bg-surface-alt border rounded-lg pl-9 pr-3 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 ${
                        errors.email ? 'border-rose-400 ring-1 ring-rose-300' : 'border-surface-border'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-rose-600 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      placeholder="503-555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full text-sm bg-surface-alt border rounded-lg pl-9 pr-3 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 ${
                        errors.phone ? 'border-rose-400 ring-1 ring-rose-300' : 'border-surface-border'
                      }`}
                    />
                  </div>
                  {errors.phone && <p className="text-rose-600 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.phone}</p>}
                </div>
              </div>

              {/* Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Quantity <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="number"
                      min="1"
                      max="1000"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className={`w-full text-sm bg-surface-alt border rounded-lg pl-9 pr-3 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 ${
                        errors.quantity ? 'border-rose-400' : 'border-surface-border'
                      }`}
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Specific Size / Requirements (Optional)
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="e.g. Size Large, 0.5mm Pb, custom track height"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full text-sm bg-surface-alt border border-surface-border rounded-lg pl-9 pr-3 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                </div>
              </div>

              {/* Trust Badge note */}
              <div className="p-3 bg-surface-alt rounded-lg text-xs text-muted flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1 shrink-0"></span>
                <span>PNWX responds promptly with certified institutional price sheets, manufacturer lead times, and freight calculations.</span>
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 text-sm font-semibold text-muted hover:text-dark hover:bg-surface-alt rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-secondary hover:bg-secondary-dark text-white font-semibold px-6 py-2.5 rounded-lg text-sm shadow-subtle hover:shadow-card transition-all active:scale-[0.98]"
                >
                  Submit Quote Request
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
