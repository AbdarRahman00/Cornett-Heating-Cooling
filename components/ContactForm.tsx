'use client';

import React, { useState } from 'react';
import { User, Phone, Mail, CheckCircle2, AlertCircle, Wrench, Send } from 'lucide-react';
import { servicesData } from '@/lib/data/services';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceNeeded: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim() || !formData.serviceNeeded) {
      setError('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API request
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        serviceNeeded: '',
        message: ''
      });
    } catch (err) {
      setError('Something went wrong. Please try calling us instead.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-lg max-w-lg w-full font-sans">
      {isSuccess ? (
        <div className="text-center py-10 space-y-4">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-[#22C55E] border border-emerald-100">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-black text-brand-navy font-heading">
            Request Received!
          </h3>
          <p className="text-xs text-brand-charcoal/80 max-w-xs mx-auto leading-relaxed">
            Thank you for contacting Cornett Heating &amp; Cooling. Our service coordinators will review your details and contact you shortly!
          </p>
          <div className="pt-5 mt-5 border-t border-slate-100 text-xs">
            <span className="font-semibold text-brand-navy">Urgent Emergency?</span>{' '}
            <a href="tel:4108017771" className="text-brand-orange font-extrabold hover:underline">
              Call dispatch directly: (410) 801-7771
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <h3 className="text-lg font-black text-brand-navy font-heading mb-1 leading-tight">
              Request a Free Estimate
            </h3>
            <p className="text-[11px] text-brand-charcoal/60">
              Fill out this quick form and we will reach out during business hours.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-3 flex gap-2 text-xs text-red-700">
              <AlertCircle className="w-4.5 h-4.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Name Input */}
          <div>
            <label htmlFor="name" className="block text-[10px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-charcoal/40">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="block w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors text-brand-navy placeholder:text-brand-charcoal/40"
              />
            </div>
          </div>

          {/* Phone Input */}
          <div>
            <label htmlFor="phone" className="block text-[10px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-charcoal/40">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="(410) 801-7771"
                className="block w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors text-brand-navy placeholder:text-brand-charcoal/40"
              />
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-[10px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-charcoal/40">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="block w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors text-brand-navy placeholder:text-brand-charcoal/40"
              />
            </div>
          </div>

          {/* Dynamic Service Selection */}
          <div>
            <label htmlFor="serviceNeeded" className="block text-[10px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
              Service Category <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-charcoal/40">
                <Wrench className="w-4 h-4" />
              </div>
              <select
                id="serviceNeeded"
                name="serviceNeeded"
                required
                value={formData.serviceNeeded}
                onChange={handleChange}
                className="block w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors text-brand-navy/90"
              >
                <option value="">Choose an HVAC Service</option>
                {servicesData.map((service) => (
                  <option key={service.slug} value={service.name}>
                    {service.name}
                  </option>
                ))}
                <option value="Commercial HVAC Service">Commercial HVAC Service</option>
                <option value="Preventative Maintenance Check">Preventative Maintenance Check</option>
              </select>
            </div>
          </div>

          {/* Details Message Box */}
          <div>
            <label htmlFor="message" className="block text-[10px] font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
              How can we help? (Optional)
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              placeholder="Tell us about your heating or cooling system issues..."
              className="block w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors text-brand-navy placeholder:text-brand-charcoal/40 resize-none font-sans"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-extrabold rounded-lg shadow-md hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all text-xs cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <span className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                <span>Submitting Estimate Request...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Estimate Request</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
