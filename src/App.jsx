import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutContactPage from './pages/AboutContactPage';
import QuoteModal from './components/QuoteModal';
import ProductDetailModal from './components/ProductDetailModal';
import { ExternalLink, Check, Sparkles, X } from 'lucide-react';

// Scroll to top upon navigating to a new route
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedQuoteProduct, setSelectedQuoteProduct] = useState(null);

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedDetailProduct, setSelectedDetailProduct] = useState(null);

  const [showRedesignBanner, setShowRedesignBanner] = useState(true);

  const handleOpenQuoteModal = (product = null) => {
    setSelectedQuoteProduct(product);
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setSelectedQuoteProduct(null);
  };

  const handleOpenProductDetail = (product) => {
    setSelectedDetailProduct(product);
    setIsDetailModalOpen(true);
  };

  const handleCloseProductDetail = () => {
    setIsDetailModalOpen(false);
    setSelectedDetailProduct(null);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-dark font-sans selection:bg-secondary/20 selection:text-secondary">
        
        {/* Navigation Bar */}
        <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Main Content Area: Only 3 Pages */}
        <main className="flex-1">
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  onOpenQuoteModal={handleOpenQuoteModal} 
                  onOpenProductDetail={handleOpenProductDetail} 
                />
              } 
            />
            <Route 
              path="/products" 
              element={
                <ProductsPage 
                  onOpenQuoteModal={handleOpenQuoteModal} 
                  onOpenProductDetail={handleOpenProductDetail} 
                />
              } 
            />
            <Route 
              path="/about-contact" 
              element={
                <AboutContactPage 
                  onOpenQuoteModal={handleOpenQuoteModal} 
                />
              } 
            />
            {/* Catch-all redirect to Home */}
            <Route 
              path="*" 
              element={
                <HomePage 
                  onOpenQuoteModal={handleOpenQuoteModal} 
                  onOpenProductDetail={handleOpenProductDetail} 
                />
              } 
            />
          </Routes>
        </main>

        {/* Professional Footer */}
        <Footer onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Modals */}
        <QuoteModal
          isOpen={isQuoteModalOpen}
          onClose={handleCloseQuoteModal}
          initialProduct={selectedQuoteProduct}
        />

        <ProductDetailModal
          product={selectedDetailProduct}
          isOpen={isDetailModalOpen}
          onClose={handleCloseProductDetail}
          onRequestQuote={handleOpenQuoteModal}
        />

        {/* Floating Redesign Review Pill */}
        {showRedesignBanner && (
          <aside 
            aria-label="Redesign Notice"
            className="fixed bottom-4 right-4 z-30 max-w-sm bg-primary text-white p-3.5 rounded-xl shadow-xl border border-primary-light text-xs flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300"
          >
            <div className="w-6 h-6 rounded-lg bg-secondary/80 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-100">PNWX Modern UI/UX Redesign</p>
              <p className="text-slate-300 text-[11px] mt-0.5 leading-snug">
                Modernized from the 1997 web catalog into a medical design system while retaining authentic PNWX identity, categories, & contact info.
              </p>
              <div className="mt-2 flex items-center gap-3">
                <a 
                  href="https://www2.pnwx.com/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-accent hover:underline inline-flex items-center gap-1 font-semibold text-[11px]"
                >
                  <span>View Original 1997 Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowRedesignBanner(false)}
              className="text-slate-400 hover:text-white p-0.5"
              aria-label="Dismiss notice"
            >
              <X className="w-4 h-4" />
            </button>
          </aside>
        )}

      </div>
    </BrowserRouter>
  );
}
