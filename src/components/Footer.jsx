import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Printer, 
  MapPin, 
  Mail, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  Info,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO, CATEGORIES } from '../data/products';

export default function Footer({ onOpenQuoteModal }) {
  return (
    <footer className="bg-primary text-white pt-16 pb-10 border-t border-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-primary-light/60">
          
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-white">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white font-sans">PNWX</span>
                <p className="text-[11px] text-slate-300">Pacific Northwest X-Ray Inc.</p>
              </div>
            </div>
            
            <p className="text-sm text-slate-300 leading-relaxed">
              Serving hospitals, diagnostic imaging centers, dental clinics, and veterinary practices nationwide with reliable X-ray equipment, radiation shielding apparel, and radiology accessories.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary-dark/80 border border-slate-700 text-xs text-slate-300">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                <span>Established 1997 • Gresham, Oregon</span>
              </div>
            </div>
          </div>

          {/* Column 2: Product Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent mb-4">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link 
                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-300 hover:text-accent"
                  >
                    <ArrowRight className="w-3 h-3 text-secondary" />
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links & Catalogue Notice */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent mb-4">
              Quick Links & Policy
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300 mb-6">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home Page</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Full Product Catalogue</Link>
              </li>
              <li>
                <Link to="/about-contact" className="hover:text-white transition-colors">About Pacific Northwest X-Ray</Link>
              </li>
              <li>
                <Link to="/about-contact#contact" className="hover:text-white transition-colors">Contact Specialists</Link>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => onOpenQuoteModal()}
                  className="hover:text-accent text-left transition-colors font-medium text-slate-200"
                >
                  Request Institutional RFQ
                </button>
              </li>
            </ul>

            {/* Original Website Catalogue Notice */}
            <div className="bg-primary-dark/80 rounded-lg p-3.5 border border-primary-light/50 text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-accent">
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>Notice on Printed Catalogues</span>
              </div>
              <p className="text-[12px] text-slate-300 leading-snug">
                This website is our official live catalog. In order to provide current specs and competitive manufacturer quotes, no printed catalog is issued.
              </p>
            </div>
          </div>

          {/* Column 4: Official Contact Information */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent mb-4">
              Official Headquarters
            </h3>
            <div className="space-y-3.5 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
                <div>
                  <p className="text-white font-medium">Pacific Northwest X-Ray Inc.</p>
                  <p>{COMPANY_INFO.address.line1}</p>
                  <p>{COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip} USA</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Direct Office</p>
                  <a href={`tel:${COMPANY_INFO.contact.phone.replace(/-/g, '')}`} className="text-white hover:text-accent font-medium">
                    {COMPANY_INFO.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Toll-Free (USA)</p>
                  <a href={`tel:${COMPANY_INFO.contact.tollFree.replace(/-/g, '')}`} className="text-accent hover:underline font-bold">
                    {COMPANY_INFO.contact.tollFree}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Printer className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Facsimile</p>
                  <span className="text-white font-medium">{COMPANY_INFO.contact.fax}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Operating Hours</p>
                  <span className="text-slate-300">{COMPANY_INFO.contact.hours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center md:text-left">
            {COMPANY_INFO.copyright}
          </p>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="flex items-center gap-1.5 text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
              <span>Diagnostic Medical Equipment & Shielding</span>
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span>Hospital POs & GSA Accepted</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
