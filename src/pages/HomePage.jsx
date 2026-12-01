import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  ArrowRight, 
  ShieldAlert, 
  ShieldCheck, 
  Activity, 
  Target, 
  Grid, 
  Layers, 
  CheckCircle, 
  Phone, 
  Award, 
  Truck, 
  Headphones, 
  FileCheck2,
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, COMPANY_INFO } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function HomePage({ onOpenQuoteModal, onOpenProductDetail }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/products');
    }
  };

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-secondary" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-secondary" />;
      case 'Activity': return <Activity className="w-6 h-6 text-secondary" />;
      case 'Target': return <Target className="w-6 h-6 text-secondary" />;
      case 'Grid': return <Grid className="w-6 h-6 text-secondary" />;
      case 'Layers': return <Layers className="w-6 h-6 text-secondary" />;
      default: return <Activity className="w-6 h-6 text-secondary" />;
    }
  };

  const popularProducts = PRODUCTS.filter(p => p.isPopular);

  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-surface-alt via-white to-white border-b border-surface-border/60 overflow-hidden">
        {/* Subtle geometric background patterns */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary/20 blur-3xl"></div>
          <div className="absolute top-1/2 -left-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 relative">
          
          {/* Redesign Badge Indicator */}
          <div className="flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-secondary/25 shadow-2xs text-xs font-semibold text-secondary">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              <span>Pacific Northwest X-Ray Inc. • Modern Medical Portal</span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight leading-tight">
              Your Trusted Partner in <br className="hidden sm:inline" />
              <span className="text-secondary bg-clip-text text-transparent bg-gradient-to-r from-secondary to-accent">
                X-Ray Equipment
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-dark/80 max-w-2xl mx-auto leading-relaxed">
              Explore quality radiology equipment, accessories, supplies and parts for professional imaging environments.
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-dark text-white font-bold px-7 py-3.5 rounded-xl shadow-subtle hover:shadow-card transition-all active:scale-[0.98] text-base"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/about-contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-surface-alt border border-surface-border text-dark font-bold px-7 py-3.5 rounded-xl shadow-2xs hover:shadow-subtle transition-all text-base"
              >
                <span>Contact Us</span>
              </Link>
            </div>

            {/* PRODUCT SEARCH BAR */}
            <div className="pt-8 max-w-2xl mx-auto">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center shadow-card rounded-2xl bg-white border border-surface-border p-1.5 focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/20 transition-all">
                <div className="pl-4 pr-2 text-slate-400">
                  <Search className="w-5 h-5 text-secondary" />
                </div>
                <input
                  type="text"
                  placeholder="Search X-ray products, lead aprons, grids, phantoms, SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-3 text-sm text-dark placeholder-slate-400 focus:outline-none bg-transparent"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors shrink-0 shadow-xs"
                >
                  Search
                </button>
              </form>

              {/* Quick Search Tags */}
              <div className="flex items-center justify-center gap-2 flex-wrap pt-3 text-xs text-muted">
                <span className="font-medium text-slate-500">Popular Searches:</span>
                {['Lead Aprons', 'Radiation Gloves', 'Lead Glass', 'Test Phantoms', 'X-Ray Grids'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => navigate(`/products?search=${encodeURIComponent(term)}`)}
                    className="hover:text-secondary hover:underline cursor-pointer font-medium text-dark/70 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Key Metric Pillars */}
          <div className="mt-14 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white/80 backdrop-blur-xs p-4 rounded-xl border border-surface-border shadow-2xs">
              <p className="text-2xl lg:text-3xl font-extrabold text-primary">28+ Years</p>
              <p className="text-xs text-muted font-medium mt-1">Established 1997 in Oregon</p>
            </div>
            <div className="bg-white/80 backdrop-blur-xs p-4 rounded-xl border border-surface-border shadow-2xs">
              <p className="text-2xl lg:text-3xl font-extrabold text-secondary">100%</p>
              <p className="text-xs text-muted font-medium mt-1">Medical Grade Specifications</p>
            </div>
            <div className="bg-white/80 backdrop-blur-xs p-4 rounded-xl border border-surface-border shadow-2xs">
              <p className="text-2xl lg:text-3xl font-extrabold text-accent-dark">6+ Categories</p>
              <p className="text-xs text-muted font-medium mt-1">Full Diagnostic Spectrum</p>
            </div>
            <div className="bg-white/80 backdrop-blur-xs p-4 rounded-xl border border-surface-border shadow-2xs">
              <p className="text-2xl lg:text-3xl font-extrabold text-primary">Nationwide</p>
              <p className="text-xs text-muted font-medium mt-1">Direct Freight & PO Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4" />
              <span>Diagnostic Product Spectrum</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
              Product Categories
            </h2>
            <p className="text-sm text-muted mt-1 max-w-xl">
              Browse our comprehensive medical imaging catalog organized by clinical protection, diagnostic hardware, and positioning equipment.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:text-secondary-dark group"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Categories Grid (6 Categories) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group bg-white rounded-xl border border-surface-border p-6 shadow-subtle hover:shadow-card hover:border-secondary/50 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-surface-alt group-hover:bg-blue-50 flex items-center justify-center mb-4 transition-colors">
                  {getCategoryIcon(cat.icon)}
                </div>
                <h3 className="text-lg font-bold text-primary group-hover:text-secondary transition-colors mb-2">
                  {cat.name}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-surface-border/50 flex items-center justify-between text-xs font-semibold text-secondary">
                <span>Explore {cat.name}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. POPULAR PRODUCTS SECTION */}
      <section className="bg-surface-alt/70 border-y border-surface-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-dark uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4 text-accent" />
                <span>Facility Essentials</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                Popular Products
              </h2>
              <p className="text-sm text-muted mt-1 max-w-xl">
                High-demand radiology protective apparel, test phantoms, and shielding glass trusted by imaging facilities nationwide.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:text-secondary-dark group"
            >
              <span>Explore Complete Catalogue ({PRODUCTS.length} items)</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Popular Products Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onOpenProductDetail}
                onRequestQuote={onOpenQuoteModal}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3.5 rounded-xl shadow-subtle hover:shadow-card transition-all text-sm"
            >
              <span>View All Radiology Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE PNWX SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary uppercase tracking-wider mb-2">
            <Award className="w-4 h-4" />
            <span>Dedicated Radiology Equipment Partner</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
            Why Choose PNWX
          </h2>
          <p className="text-sm text-muted mt-2">
            Pacific Northwest X-Ray Inc. has served the radiographic community for nearly three decades with specialized focus and personal service.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Pillar 1: Quality Products */}
          <div className="bg-white p-6 rounded-xl border border-surface-border shadow-subtle flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center mb-4">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-primary mb-2">Quality Products</h3>
            <p className="text-xs text-muted leading-relaxed">
              Every lead apron, barrier, phantom, and accessory adheres to rigorous diagnostic radiographic standards and certified lead-equivalence attenuation.
            </p>
          </div>

          {/* Pillar 2: Reliable Service */}
          <div className="bg-white p-6 rounded-xl border border-surface-border shadow-subtle flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-accent flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-primary mb-2">Reliable Service</h3>
            <p className="text-xs text-muted leading-relaxed">
              In business continuously since 1997. We partner with hospitals, clinics, veterinary practices, and universities for dependable recurring fulfillment.
            </p>
          </div>

          {/* Pillar 3: Easy Ordering */}
          <div className="bg-white p-6 rounded-xl border border-surface-border shadow-subtle flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-primary mb-2">Easy Ordering</h3>
            <p className="text-xs text-muted leading-relaxed">
              Streamlined institutional quote workflows, purchase order (PO) acceptance, flexible freight arrangements, and straightforward price verification.
            </p>
          </div>

          {/* Pillar 4: Customer Support */}
          <div className="bg-white p-6 rounded-xl border border-surface-border shadow-subtle flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <Headphones className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-primary mb-2">Customer Support</h3>
            <p className="text-xs text-muted leading-relaxed">
              Direct access to knowledgeable equipment specialists via toll-free phone and email without automated phone trees or endless waiting.
            </p>
          </div>
        </div>
      </section>

      {/* 5. CONTACT CALL-TO-ACTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary via-primary-dark to-primary text-white rounded-2xl p-8 sm:p-12 shadow-card relative overflow-hidden">
          {/* Subtle accent glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/15 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl">
            <span className="text-accent text-xs font-bold uppercase tracking-wider">
              Procurement & Technical Assistance
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-2 leading-tight">
              Ready to Upgrade Your Imaging Facility or Request an Official Quote?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
              Our specialists assist medical departments, surgery centers, and imaging clinics in specifying the exact radiation shielding, grids, and QA phantoms required for your practice.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8">
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-dark text-white font-bold px-6 py-3.5 rounded-xl shadow-subtle transition-colors text-sm"
              >
                <span>Request a Fast Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/about-contact"
                className="inline-flex items-center justify-center gap-2 bg-primary-light/70 hover:bg-primary-light border border-slate-600 text-white font-bold px-6 py-3.5 rounded-xl transition-colors text-sm"
              >
                <span>Speak with an Imaging Specialist</span>
              </Link>

              <a
                href={`tel:${COMPANY_INFO.contact.tollFree.replace(/-/g, '')}`}
                className="inline-flex items-center justify-center gap-2 text-accent hover:text-white font-semibold text-sm px-4 py-2 transition-colors ml-auto"
              >
                <Phone className="w-4 h-4" />
                <span>Call {COMPANY_INFO.contact.tollFree}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
