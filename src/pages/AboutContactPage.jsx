import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Printer, 
  Mail, 
  Clock, 
  CheckCircle2, 
  Send, 
  ShieldCheck, 
  Award, 
  Users, 
  FileText, 
  HelpCircle,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function AboutContactPage({ onOpenQuoteModal }) {
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject line is required';
    if (!formData.message.trim()) {
      errs.message = 'Message content is required';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Please provide at least 10 characters describing your inquiry';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const generatedTicket = `PNWX-MSG-${Math.floor(10000 + Math.random() * 90000)}`;
      setTicketId(generatedTicket);
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      organization: '',
      subject: '',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* Page Title & Intro Banner */}
      <section className="bg-gradient-to-b from-surface-alt to-white border-b border-surface-border/60 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider mb-2">
              <Building2 className="w-4 h-4" />
              <span>Company Information & Direct Support</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              About & Contact PNWX
            </h1>
            <p className="text-base text-muted mt-2 leading-relaxed">
              Serving the medical imaging, dental, veterinary, and nondestructive testing sectors since 1997 with high-integrity radiation protection and radiology supplies.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1: ABOUT PACIFIC NORTHWEST X-RAY INC. */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Story (8 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold text-accent uppercase tracking-wider">
                Our History & Purpose
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mt-1">
                Pacific Northwest X-Ray Inc.
              </h2>
            </div>

            <p className="text-sm text-dark/90 leading-relaxed">
              Established in 1997 and headquartered in <strong>Gresham, Oregon</strong>, Pacific Northwest X-Ray Inc. (PNWX) was founded to provide healthcare facilities, private radiology practices, dental clinics, and research laboratories with immediate, direct access to essential radiographic supplies and diagnostic equipment.
            </p>

            <p className="text-sm text-dark/90 leading-relaxed">
              From personal protective apparel like <strong>revolution frontal lead aprons</strong> and <strong>surgical radiation-reducing gloves</strong> to architectural <strong>high-density lead glass</strong>, <strong>line-pair resolution test phantoms</strong>, and <strong>high-efficiency X-ray grids</strong>, PNWX is a specialized distribution partner for top manufacturers across the medical imaging spectrum.
            </p>

            {/* Catalogue Policy Note */}
            <div className="bg-surface-alt rounded-xl p-5 border border-surface-border space-y-2">
              <h3 className="font-bold text-primary text-sm flex items-center gap-2">
                <FileText className="w-4 h-4 text-secondary" />
                <span>Our Digital Catalog Policy</span>
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Rather than distributing static printed catalogs that quickly become obsolete, <strong>our website serves as our live, continuous catalog</strong>. This enables us to maintain up-to-the-minute technical specifications, new regulatory compliant product lines, and direct institutional pricing without catalog printing markups.
              </p>
            </div>
          </div>

          {/* Highlights & Values Card (5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-surface-border p-6 sm:p-8 shadow-card space-y-6">
            <h3 className="font-bold text-lg text-primary border-b border-surface-border/60 pb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-secondary" />
              <span>Company Highlights</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-blue-50 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-dark text-sm">Founded in 1997</h4>
                  <p className="text-muted mt-0.5">Over 28 years of consistent, dependable service to North American medical facilities.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-teal-50 text-accent flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-dark text-sm">Radiation Safety Specialists</h4>
                  <p className="text-muted mt-0.5">Focusing on certified lead equivalency (0.35mm, 0.5mm, 2.0mm Pb) meeting NCRP compliance.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-dark text-sm">Multi-Sector Support</h4>
                  <p className="text-muted mt-0.5">Human medicine, veterinary radiology, dental orthopantomography, and industrial radiography.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-dark text-sm">Direct Human Specialist Access</h4>
                  <p className="text-muted mt-0.5">Speak with a knowledgeable technical sales representative directly by phone or fax.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="w-full bg-secondary hover:bg-secondary-dark text-white font-bold py-3 px-4 rounded-xl text-xs shadow-subtle transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Request Institutional Pricing</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CONTACT INFORMATION & INTERACTIVE FORM */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        <div className="border-t border-surface-border pt-12">
          
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">
              Get in Touch
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mt-1">
              Contact Pacific Northwest X-Ray Inc.
            </h2>
            <p className="text-sm text-muted mt-1">
              Have questions regarding product compatibility, lead shielding requirements, custom freight, or purchase orders? Reach out via our verified contact channels below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Column: Published Business Contact Information (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-surface-border p-6 shadow-subtle space-y-6">
                <h3 className="font-bold text-base text-primary border-b border-surface-border pb-3">
                  Published Business Contact Details
                </h3>

                <div className="space-y-5 text-sm">
                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-surface-alt text-primary shrink-0">
                      <MapPin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted">Mailing Address</h4>
                      <p className="font-bold text-dark mt-0.5">{COMPANY_INFO.name}</p>
                      <p className="text-dark/80">{COMPANY_INFO.address.line1}</p>
                      <p className="text-dark/80">{COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip} USA</p>
                    </div>
                  </div>

                  {/* Direct Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-surface-alt text-primary shrink-0">
                      <Phone className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted">Direct Phone</h4>
                      <a 
                        href={`tel:${COMPANY_INFO.contact.phone.replace(/-/g, '')}`} 
                        className="font-bold text-primary hover:text-secondary text-base transition-colors block mt-0.5"
                      >
                        {COMPANY_INFO.contact.phone}
                      </a>
                      <p className="text-xs text-muted">Standard local & international line</p>
                    </div>
                  </div>

                  {/* Toll-Free USA */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-secondary/10 text-secondary shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-secondary">Toll-Free (USA)</h4>
                      <a 
                        href={`tel:${COMPANY_INFO.contact.tollFree.replace(/-/g, '')}`} 
                        className="font-extrabold text-secondary hover:text-secondary-dark text-lg transition-colors block mt-0.5"
                      >
                        {COMPANY_INFO.contact.tollFree}
                      </a>
                      <p className="text-xs text-muted">Free consultation for US healthcare facilities</p>
                    </div>
                  </div>

                  {/* Facsimile */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-surface-alt text-primary shrink-0">
                      <Printer className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted">Facsimile (Fax)</h4>
                      <p className="font-bold text-dark mt-0.5 text-base">{COMPANY_INFO.contact.fax}</p>
                      <p className="text-xs text-muted">Dedicated 24/7 purchase order fax receiver</p>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-surface-alt text-primary shrink-0">
                      <Clock className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted">Business Hours</h4>
                      <p className="font-bold text-dark mt-0.5">{COMPANY_INFO.contact.hours}</p>
                      <p className="text-xs text-muted">Pacific Standard Time</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Regional Support Graphic */}
              <div className="bg-primary text-white p-5 rounded-2xl border border-primary-light text-xs space-y-2">
                <div className="flex items-center gap-2 text-accent font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Pacific Northwest Logistics</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Based in the scenic Columbia River Gorge corridor of Gresham, Oregon, PNWX coordinates direct freight dispatch to all 50 states, Canada, and international clinical partners.
                </p>
              </div>
            </div>

            {/* Right Column: Contact Form with Frontend Validation (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-surface-border p-6 sm:p-8 shadow-card">
              
              {submitted ? (
                <div className="py-8 text-center space-y-5 animate-in fade-in duration-200">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary">Inquiry Received Successfully</h3>
                  <p className="text-sm text-muted max-w-md mx-auto">
                    Thank you for contacting Pacific Northwest X-Ray Inc., <strong className="text-dark">{formData.name}</strong>. Your inquiry has been routed to our clinical equipment desk.
                  </p>

                  <div className="bg-surface-alt border border-secondary/30 rounded-xl py-3 px-6 inline-block font-mono font-bold text-secondary text-sm">
                    Inquiry Reference: {ticketId}
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-left max-w-md mx-auto space-y-1.5 text-slate-700">
                    <p><span className="font-semibold text-dark">Subject:</span> {formData.subject}</p>
                    <p><span className="font-semibold text-dark">Confirmation dispatched to:</span> {formData.email}</p>
                    <p className="pt-1 text-slate-500">A PNWX representative will contact you during regular business hours (Mon-Fri 8am-5pm PST).</p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="bg-secondary hover:bg-secondary-dark text-white font-semibold text-sm px-6 py-2.5 rounded-lg transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="text-xl font-bold text-primary mb-1">
                    Send an Inquiry or Technical Question
                  </h3>
                  <p className="text-xs text-muted mb-6">
                    Fill out the form below for fast email response from our radiology specialists.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-dark mb-1">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Dr. Alex Rivera"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full text-sm bg-surface-alt border rounded-lg px-3.5 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 ${
                            errors.name ? 'border-rose-400 ring-1 ring-rose-200' : 'border-surface-border'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-rose-600 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-dark mb-1">
                          Email Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          placeholder="arivera@clinic.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full text-sm bg-surface-alt border rounded-lg px-3.5 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 ${
                            errors.email ? 'border-rose-400 ring-1 ring-rose-200' : 'border-surface-border'
                          }`}
                        />
                        {errors.email && (
                          <p className="text-rose-600 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Organization / Clinic (Optional) */}
                    <div>
                      <label className="block text-xs font-semibold text-dark mb-1">
                        Facility / Hospital / Practice (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Northwest Radiology Center"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        className="w-full text-sm bg-surface-alt border border-surface-border rounded-lg px-3.5 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-xs font-semibold text-dark mb-1">
                        Subject <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Lead Glass Sizing & Lead Equivalency Consultation"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className={`w-full text-sm bg-surface-alt border rounded-lg px-3.5 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 ${
                          errors.subject ? 'border-rose-400 ring-1 ring-rose-200' : 'border-surface-border'
                        }`}
                      />
                      {errors.subject && (
                        <p className="text-rose-600 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-semibold text-dark mb-1">
                        Message Details <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Please describe your requirements, product models of interest, room dimensions, or questions..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`w-full text-sm bg-surface-alt border rounded-lg px-3.5 py-2.5 text-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/40 ${
                          errors.message ? 'border-rose-400 ring-1 ring-rose-200' : 'border-surface-border'
                        }`}
                      ></textarea>
                      {errors.message && (
                        <p className="text-rose-600 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2 flex items-center justify-between">
                      <p className="text-xs text-muted">
                        All fields marked with <span className="text-rose-500">*</span> are required.
                      </p>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-dark text-white font-semibold text-sm px-7 py-3 rounded-xl shadow-subtle hover:shadow-card transition-all active:scale-[0.98]"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Message</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
