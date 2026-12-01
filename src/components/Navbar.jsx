import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Phone, 
  Printer, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  ShieldCheck, 
  FileText, 
  ChevronRight,
  Search
} from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function Navbar({ onOpenQuoteModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'About & Contact', path: '/about-contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-surface-border shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-primary text-white text-xs py-2 px-4 border-b border-primary-light">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-1.5 gap-x-6">
          <div className="flex items-center gap-x-5 flex-wrap">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              <span>{COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} USA</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-accent" />
              <span className="hidden md:inline">Mon–Fri:</span> 8:00 AM – 5:00 PM PST
            </span>
            <span className="hidden lg:inline-flex text-accent font-medium bg-primary-dark/60 px-2 py-0.5 rounded text-[11px]">
              Serving Radiology Facilities Nationwide Since 1997
            </span>
          </div>

          <div className="flex items-center gap-x-4 ml-auto text-xs font-medium">
            <a 
              href={`tel:${COMPANY_INFO.contact.phone.replace(/-/g, '')}`} 
              className="inline-flex items-center gap-1 hover:text-accent transition-colors"
              title="Direct Phone"
            >
              <Phone className="w-3.5 h-3.5 text-accent" />
              <span>{COMPANY_INFO.contact.phone}</span>
            </a>
            <span className="text-slate-500">|</span>
            <a 
              href={`tel:${COMPANY_INFO.contact.tollFree.replace(/-/g, '')}`} 
              className="inline-flex items-center gap-1 hover:text-accent transition-colors text-white font-semibold"
              title="Toll-Free USA"
            >
              <span className="text-accent text-[11px] font-bold">Toll-Free:</span>
              <span>{COMPANY_INFO.contact.tollFree}</span>
            </a>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300" title="Fax Line">
              <Printer className="w-3.5 h-3.5 text-slate-400" />
              <span>Fax: {COMPANY_INFO.contact.fax}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-secondary/50 rounded-lg p-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-subtle group-hover:shadow-card transition-shadow">
              {/* Stylized Radiology / X-Ray Emblem */}
              <div className="relative flex items-center justify-center">
                <ShieldCheck className="w-7 h-7 text-white" />
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full border-2 border-white flex items-center justify-center">
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-extrabold text-2xl tracking-tight text-primary font-sans">PNWX</span>
                <span className="hidden sm:inline-block text-xs font-semibold px-1.5 py-0.5 rounded bg-surface-alt text-secondary border border-surface-border">
                  EST. 1997
                </span>
              </div>
              <p className="text-xs font-medium text-muted tracking-wide -mt-0.5">
                Pacific Northwest X-Ray Inc.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                  isActive(link.path)
                    ? 'text-secondary bg-surface-alt font-bold shadow-xs'
                    : 'text-dark hover:text-secondary hover:bg-surface-alt/60'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Action CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-primary px-3 py-2 rounded-lg hover:bg-surface-alt transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Browse Catalog</span>
            </Link>

            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-dark text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-subtle hover:shadow-card transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-secondary/50 active:scale-[0.98]"
            >
              <FileText className="w-4 h-4" />
              <span>Request a Quote</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-2">
            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="text-xs bg-secondary text-white font-semibold px-3 py-1.5 rounded-lg"
            >
              Quote
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-dark hover:bg-surface-alt focus:outline-none focus:ring-2 focus:ring-secondary"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-surface-border bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg animate-in slide-in-from-top-2 duration-150">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium ${
                  isActive(link.path)
                    ? 'text-secondary bg-surface-alt font-bold'
                    : 'text-dark hover:bg-surface-alt'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-surface-border">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-dark text-white px-4 py-3 rounded-lg text-sm font-semibold shadow-sm"
            >
              <FileText className="w-4 h-4" />
              <span>Request Institutional Quote</span>
            </button>
          </div>

          <div className="bg-surface-alt p-3 rounded-lg text-xs space-y-1 text-muted">
            <p className="font-semibold text-dark">Direct Support Line:</p>
            <p>Toll-Free: <a href="tel:8008279729" className="text-secondary font-medium">800-827-9729</a></p>
            <p>Office: <a href="tel:5036673000" className="text-secondary font-medium">503-667-3000</a></p>
            <p>Email: <a href="mailto:sales@pnwx.com" className="text-secondary font-medium">sales@pnwx.com</a></p>
          </div>
        </div>
      )}
    </header>
  );
}
