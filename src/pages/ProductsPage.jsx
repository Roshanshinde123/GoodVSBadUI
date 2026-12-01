import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  X, 
  RotateCcw, 
  ShieldCheck, 
  Grid3X3, 
  Grid2X2,
  PackageSearch,
  Check
} from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ProductsPage({ onOpenQuoteModal, onOpenProductDetail }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Parse URL query parameters
  const queryParams = new URLSearchParams(location.search);
  const initialCategoryParam = queryParams.get('category') || 'All';
  const initialSearchParam = queryParams.get('search') || '';

  const [searchTerm, setSearchTerm] = useState(initialSearchParam);
  const [selectedCategory, setSelectedCategory] = useState(initialCategoryParam);
  const [sortBy, setSortBy] = useState('featured');

  // Keep state synced with URL changes
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category') || 'All';
    const s = params.get('search') || '';
    setSelectedCategory(cat);
    setSearchTerm(s);
  }, [location.search]);

  // Update URL helper
  const updateUrl = (cat, search) => {
    const params = new URLSearchParams();
    if (cat && cat !== 'All') params.set('category', cat);
    if (search && search.trim()) params.set('search', search.trim());
    navigate({ search: params.toString() ? `?${params.toString()}` : '' });
  };

  const handleCategoryChange = (categoryName) => {
    setSelectedCategory(categoryName);
    updateUrl(categoryName, searchTerm);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    updateUrl(selectedCategory, value);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortBy('featured');
    navigate('/products');
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      // Category filter
      const matchesCategory = 
        selectedCategory === 'All' || 
        item.category.toLowerCase() === selectedCategory.toLowerCase();

      // Search filter (name, sku, description, category, specs)
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch = 
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.sku.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.shortDescription.toLowerCase().includes(term) ||
        (item.leadEquiv && item.leadEquiv.toLowerCase().includes(term));

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name);
      }
      if (sortBy === 'category') {
        return a.category.localeCompare(b.category);
      }
      // 'featured'
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    });
  }, [searchTerm, selectedCategory, sortBy]);

  const allCategoryNames = ['All', ...CATEGORIES.map(c => c.name)];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header & Breadcrumb */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted mb-2 font-medium">
          <span className="text-dark font-semibold">PNWX Catalogue</span>
          <span>/</span>
          <span className="text-secondary font-semibold">Products</span>
          {selectedCategory !== 'All' && (
            <>
              <span>/</span>
              <span className="text-primary font-bold">{selectedCategory}</span>
            </>
          )}
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-primary tracking-tight">
              Radiology & X-Ray Equipment Catalogue
            </h1>
            <p className="text-sm text-muted mt-1 max-w-2xl">
              Browse medical-grade radiation protection apparel, diagnostic X-ray grids, quality assurance phantoms, and positioning accessories.
            </p>
          </div>

          <div className="text-xs bg-surface-alt border border-surface-border px-3.5 py-2 rounded-xl text-muted font-medium shrink-0">
            Official Online Catalogue • <strong className="text-dark">Quote-Based Procurement</strong>
          </div>
        </div>
      </div>

      {/* Filter and Search Controls Bar */}
      <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-subtle space-y-4">
        
        {/* Top row: Search input & Sorting */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search products by name, SKU, or specification (e.g. Lead Apron, Gloves, Grid)..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full text-sm bg-surface-alt border border-surface-border rounded-xl pl-10 pr-10 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-dark p-0.5 rounded-full"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-muted shrink-0 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Sort:</span>
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full text-sm bg-surface-alt border border-surface-border rounded-xl px-3 py-2.5 text-dark font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary"
            >
              <option value="featured">Featured / Most Popular</option>
              <option value="name-asc">Product Name (A to Z)</option>
              <option value="name-desc">Product Name (Z to A)</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="pt-2 border-t border-surface-border/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-secondary" />
              <span>Filter by Category</span>
            </span>

            {(selectedCategory !== 'All' || searchTerm) && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs text-secondary hover:text-secondary-dark font-semibold inline-flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset All Filters</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {allCategoryNames.map((catName) => {
              const isSelected = selectedCategory.toLowerCase() === catName.toLowerCase();
              return (
                <button
                  key={catName}
                  type="button"
                  onClick={() => handleCategoryChange(catName)}
                  className={`text-xs px-3.5 py-1.5 rounded-lg font-semibold transition-all duration-150 flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-secondary text-white shadow-xs font-bold'
                      : 'bg-surface-alt text-dark hover:bg-slate-200/80 border border-surface-border/60'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                  <span>{catName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-muted">
        <div>
          Showing <span className="font-bold text-dark">{filteredProducts.length}</span> {filteredProducts.length === 1 ? 'product' : 'products'}
          {selectedCategory !== 'All' && <span> in <strong className="text-secondary">{selectedCategory}</strong></span>}
          {searchTerm && <span> matching "<strong className="text-dark">{searchTerm}</strong>"</span>}
        </div>
      </div>

      {/* Product Grid (3 or 4 columns on desktop) */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onOpenProductDetail}
              onRequestQuote={onOpenQuoteModal}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-surface-border rounded-2xl p-12 text-center max-w-lg mx-auto shadow-subtle space-y-4">
          <div className="w-16 h-16 bg-surface-alt rounded-full flex items-center justify-center mx-auto text-slate-400">
            <PackageSearch className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-primary">No Matching Products Found</h3>
          <p className="text-sm text-muted">
            We couldn't find any products matching your current search or category criteria. Try broadening your terms or clear the filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 bg-secondary hover:bg-secondary-dark text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters & View All</span>
          </button>
        </div>
      )}

      {/* Bottom Procurement Assurance */}
      <div className="bg-surface-alt rounded-2xl p-6 border border-surface-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white rounded-xl shadow-2xs border border-surface-border text-secondary">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="font-bold text-primary text-sm">Need Custom Lead Sizes or Institutional Quotes?</p>
            <p className="text-muted">We provide volume discounts and specialized architectural lead glass dimension cutting.</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenQuoteModal()}
          className="bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-2.5 rounded-lg transition-colors shrink-0 shadow-xs"
        >
          Request Custom RFQ
        </button>
      </div>

    </div>
  );
}
